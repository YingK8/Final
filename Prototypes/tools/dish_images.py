"""Find photos for each Tokyo dish on Openverse, keep the ones that look alike, average them.

For each dish: fetch up to 100 CC-licensed results, seed a set with one image, then
greedily add the image nearest the set's mean (normalised L2 on 32x32 pixels) while it
is closer than --tau. Writes assets/dishes/<id>.jpg (medoid photo, shown in the app),
<id>-mean.jpg (pixel mean, for slides) and photos.js (credits, read by the app).

    python3 tools/dish_images.py --selftest
    python3 tools/dish_images.py --only tongue,heart --tau 1.0 --seed heart=3
"""
import argparse
import io
import json
import os
import time
import re
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import requests
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / 'tools' / 'cache'
OUT = ROOT / 'assets' / 'dishes'
API = 'https://api.openverse.org/v1'
HEADERS = {'User-Agent': 'MenuMate-prototype/0.1 (class project)'}
MAX_RESULTS = 100

# Queries: hand-written in QUERIES (Openverse ANDs every word, so they stay short), else the
# dish names from the page plus ' food'. Each dish tries its queries in order.
QUERIES = {
    # Tokyo izakaya
    'tongue': ['beef tongue yakiniku'], 'heart': ['chicken heart yakitori'],
    'liver': ['liver yakitori', 'chicken liver yakitori'],
    'gullet': ['chicken gullet', 'yakitori nodo chicken neck skewer', 'chicken neck yakitori'],
    'trachea': ['chicken trachea', 'nankotsu'], 'temple': ['beef temple', 'beef cheek'],
    'spleen': ['pork spleen', 'spleen food'], 'largeintestine': ['horumon'],
    'rectum': ['teppo yakitori', 'grilled pork intestine skewer', 'pork intestine skewer', 'grilled intestine', 'pork intestine'], 'honeycomb': ['honeycomb tripe'],
    'booktripe': ['omasum'], 'smallintestine': ['marucho', 'grilled small intestine', 'motsu'],
    'brain': ['pork brain dish', 'pig brain', 'fried brains', 'brain food'], 'organ': ['motsuyaki'],
    'livercaul': ['caul fat liver', 'caul fat wrapped liver'], 'penis': ['grilled offal skewer'],
    'testicles': ['grilled testicles', 'lamb fries'], 'birthcanal': ['grilled offal skewer japan'],
    'uterus': ['kobukuro', 'pork uterus', 'offal skewer', 'grilled offal'], 'choiceuterus': ['kobukuro', 'pork uterus', 'offal skewer', 'grilled offal'],
    'neck': ['chicken neck yakitori', 'seseri chicken neck yakitori'], 'shoulder': ['grilled beef skewer'],
    'bacon': ['bacon wrapped skewer', 'bacon skewer grilled'],
    'breast': ['chicken breast yakitori', 'chicken breast skewer', 'yakitori chicken'], 'set': ['yakitori'],
    # Night cart
    'chaoximian': ['chinese fried noodles', 'chow mein'], 'chaolataio': ['laghman', 'hand pulled noodles'],
    'chaobing': ['chao bing', 'fried shredded pancake', 'chinese fried flatbread'],
    'chaohefen': ['chow fun', 'beef chow fun'],
    'chaomifen': ['fried rice vermicelli', 'singapore noodles', 'fried vermicelli'],
    'chaomashi': ['mashi noodles', 'cat ear noodles', 'maoerduo'], 'chaomifan': ['chinese fried rice', 'fried rice'],
    'mala': ['mala noodles', 'mixian', 'rice noodle soup'],
    'suancai': ['suancai noodles', 'pickled cabbage noodles', 'mixian'],
    'sanxian': ['sanxian noodles', 'mixian', 'rice noodle soup'],
    'potato': ['yangyu caca', 'shredded potato chinese', 'potato chilli'],
    # Lunch (Cantonese)
    'lunch-siumai': ['chicken siu mai', 'shumai'], 'lunch-chickenfeet': ['salt baked chicken feet', 'chicken feet dim sum'],
    'lunch-giantclam': ['garlic steamed clam', 'steamed geoduck', 'garlic vermicelli scallop'],
    'lunch-friedoyster': ['deep fried oysters', 'fried oyster'],
    'lunch-waterspinach': ['water spinach fermented tofu', 'stir fried water spinach', 'ong choy'],
    'lunch-yamleaves': ['sweet potato leaves', 'stir fried sweet potato leaves'],
    'lunch-porkfillet': ['salt and pepper pork', 'salt pepper pork chop'],
    'lunch-basilclams': ['black bean clams', 'clams black bean sauce'],
    'lunch-wineclams': ['clams wine broth', 'steamed clams'],
    'lunch-crabtofu': ['seafood tofu clay pot', 'tofu clay pot'],
    'lunch-grouperbelly': ['soy sauce fish', 'steamed fish soy sauce'],
    'lunch-porknoodles': ['soy sauce chow mein', 'hong kong chow mein'],
    'lunch-wagyuudon': ['beef yaki udon', 'stir fried udon beef'],
    'lunch-wagyulomein': ['ginger scallion lo mein', 'ginger scallion noodles'],
    'lunch-clamchowfun': ['chow fun', 'dry fried ho fun'],
    'lunch-groupercongee': ['fish congee', 'fish porridge'],
    'lunch-frogcongee': ['frog congee', 'frog porridge'],
}

# Photos checked by eye: dish -> (query, candidate index). The pick is the photo shown and
# seeds the set for the -mean.jpg. Find indexes on a candidate grid of tools/cache/<dish>/.
PICKS = {
    'chaoximian': ('chinese fried noodles', 19),
    'chaolataio': ('laghman', 16),
    'chaobing': ('chao bing', 0),
    'chaohefen': ('chow fun', 1),
    'chaomifen': ('fried rice vermicelli', 3),
    'chaomashi': ('cat ear noodles', 15),
    'chaomifan': ('chinese fried rice', 16),
    'mala': ('mala noodles', 9),
    'suancai': ('mixian', 3),
    'sanxian': ('rice noodle soup', 2),
    'potato': ('shredded potato chinese', 8),
    'tongue': ('beef tongue yakiniku', 27),
    'heart': ('chicken heart yakitori', 9),
    'liver': ('liver yakitori', 0),
    'gullet': ('chicken neck yakitori', 8),
    'trachea': ('nankotsu', 14),
    'temple': ('beef cheek', 30),
    'spleen': ('spleen food', 5),
    'largeintestine': ('horumon', 29),
    'rectum': ('grilled intestine', 14),
    'honeycomb': ('honeycomb tripe', 18),
    'booktripe': ('omasum', 14),
    'smallintestine': ('motsu', 12),
    'brain': ('pig brain', 0),
    'organ': ('motsuyaki', 10),
    'livercaul': ('caul fat liver', 0),
    'penis': ('grilled offal skewer', 26),
    'testicles': ('lamb fries', 5),
    'birthcanal': ('grilled offal skewer japan', 21),
    'uterus': ('pork uterus', 3),
    'choiceuterus': ('kobukuro', 6),
    'neck': ('chicken neck yakitori', 6),
    'shoulder': ('grilled beef skewer', 29),
    'bacon': ('bacon wrapped skewer', 5),
    'breast': ('yakitori chicken', 27),
    'set': ('yakitori', 23),
    'lunch-siumai': ('shumai', 18),
    'lunch-chickenfeet': ('chicken feet dim sum', 6),
    'lunch-giantclam': ('garlic vermicelli scallop', 0),
    'lunch-friedoyster': ('fried oyster', 2),
    'lunch-waterspinach': ('stir fried water spinach', 13),
    'lunch-yamleaves': ('sweet potato leaves', 19),
    'lunch-porkfillet': ('salt and pepper pork', 0),
    'lunch-basilclams': ('black bean clams', 2),
    'lunch-wineclams': ('clams wine broth', 11),
    'lunch-crabtofu': ('seafood tofu clay pot', 3),
    'lunch-grouperbelly': ('steamed fish soy sauce', 35),
    'lunch-porknoodles': ('hong kong chow mein', 8),
    'lunch-wagyuudon': ('beef yaki udon', 9),
    'lunch-wagyulomein': ('ginger scallion noodles', 24),
    'lunch-clamchowfun': ('chow fun', 13),
    'lunch-groupercongee': ('fish congee', 7),
    'lunch-frogcongee': ('frog porridge', 8),
}

DISH_RE = re.compile(r"""id: (['"])([\w-]+)\1, section: \1\w+\1,\s*native: \1([^'"]+)\1, roman: \1[^'"]*\1, en: (['"])(.*?)\4""")
DISHES = {m[1]: QUERIES.get(m[1]) or [m[4] + ' food', m[2] + ' food']
          for m in DISH_RE.findall((ROOT / 'menumatic-task-1-menu.html').read_text())}


def auth_headers():
    cid, secret = os.environ.get('OPENVERSE_CLIENT_ID'), os.environ.get('OPENVERSE_CLIENT_SECRET')
    if not cid:
        return dict(HEADERS), 20
    tok = requests.post(API + '/auth_tokens/token/', headers=HEADERS, timeout=10, data={
        'grant_type': 'client_credentials', 'client_id': cid, 'client_secret': secret}).json()
    return {**HEADERS, 'Authorization': 'Bearer ' + tok['access_token']}, 100


def folder(dish_id, query):
    """One cache folder per query, so changing a query never throws earlier downloads away."""
    return CACHE / dish_id / re.sub(r'\W+', '-', query).strip('-')


def search(folder, query):
    meta_path = folder / 'meta.json'
    if meta_path.exists():
        return json.loads(meta_path.read_text())['results']
    headers, size = auth_headers()
    results, page = [], 1
    while len(results) < MAX_RESULTS:
        r = requests.get(API + '/images/', headers=headers, timeout=15,
                         params={'q': query, 'page_size': size, 'page': page})
        if r.status_code != 200:
            if page == 1:  # rate limit or outage: don't cache an empty search
                r.raise_for_status()
            break  # past the last page or the depth limit
        batch = r.json().get('results', [])
        results += batch
        if len(batch) < size:
            break
        page += 1
    results = results[:MAX_RESULTS]
    meta_path.parent.mkdir(parents=True, exist_ok=True)
    meta_path.write_text(json.dumps({'query': query, 'results': results}))
    return results


def download(folder, results):
    def get(i_item):
        i, item = i_item
        path = folder / f'{i:03d}.jpg'
        if not path.exists():
            try:
                r = requests.get(item['thumbnail'], headers=HEADERS, timeout=10)
                r.raise_for_status()
                Image.open(io.BytesIO(r.content)).convert('RGB').save(path, quality=90)
            except Exception:
                return None
        return path
    with ThreadPoolExecutor(8) as pool:
        return list(pool.map(get, enumerate(results)))


def square(img, size):
    w, h = img.size
    s = min(w, h)
    return img.crop(((w - s) // 2, (h - s) // 2, (w + s) // 2, (h + s) // 2)).resize((size, size))


def feature(path):
    x = np.asarray(square(Image.open(path).convert('RGB'), 32), dtype=np.float32).ravel()
    x -= x.mean()
    return x / (np.linalg.norm(x) or 1)


def grow(feats, seed, tau):
    """Greedy set growth from `seed`; returns member indices in the order they joined."""
    members, rest = [seed], set(range(len(feats))) - {seed}
    while rest:  # ponytail: O(n²) greedy, fine at n≤1000
        c = feats[members].mean(axis=0)
        c /= np.linalg.norm(c) or 1
        best = min(rest, key=lambda i: np.linalg.norm(feats[i] - c))
        if np.linalg.norm(feats[best] - c) >= tau:
            break
        members.append(best)
        rest.remove(best)
    return members


def process(dish_id, queries, tau, seed):
    pick = PICKS.get(dish_id)
    if pick:
        queries, seed = [pick[0]], pick[1]
    t = {'search': 0.0, 'download': 0.0}
    for query in queries:  # first query that yields at least one image
        clock = time.perf_counter()
        where = folder(dish_id, query)
        results = search(where, query)
        t['search'] += time.perf_counter() - clock
        clock = time.perf_counter()
        paths = download(where, results)
        t['download'] += time.perf_counter() - clock
        ok = [i for i, p in enumerate(paths) if p]
        if ok:
            break
    else:
        return None, query, 0, 0, t
    clock = time.perf_counter()
    feats = np.stack([feature(paths[i]) for i in ok])
    if seed in ok:
        seed_pos = ok.index(seed)
    else:  # default: the most typical of the top 10, so an off-topic first hit can't derail the set
        seed_pos = min(range(min(10, len(ok))), key=lambda i: np.linalg.norm(feats - feats[i], axis=1).mean())
    members = grow(feats, seed_pos, tau)
    t['grow'] = time.perf_counter() - clock

    clock = time.perf_counter()
    c = feats[members].mean(axis=0)
    medoid = seed if pick else ok[min(members, key=lambda m: np.linalg.norm(feats[m] - c))]
    mean = np.mean([np.asarray(square(Image.open(paths[ok[m]]).convert('RGB'), 256), dtype=np.float32)
                    for m in members], axis=0)
    OUT.mkdir(parents=True, exist_ok=True)
    Image.fromarray(mean.astype(np.uint8)).save(OUT / f'{dish_id}-mean.jpg', quality=90)
    photo = Image.open(paths[medoid]).convert('RGB')
    photo.thumbnail((512, 512))
    photo.save(OUT / f'{dish_id}.jpg', quality=88)

    t['average'] = time.perf_counter() - clock

    item = results[medoid]
    return {
        'src': f'assets/dishes/{dish_id}.jpg', 'mean': f'assets/dishes/{dish_id}-mean.jpg',
        'title': item.get('title') or 'Untitled', 'creator': item.get('creator') or 'Unknown',
        'license': f"CC {(item.get('license') or '').upper()} {item.get('license_version') or ''}".strip(),
        'license_url': item.get('license_url') or '', 'landing_url': item.get('foreign_landing_url') or '',
        'members': len(members), 'candidates': len(results), 'query': query,
    }, query, len(results), len(members), t


def selftest():
    rng = np.random.default_rng(0)
    base = rng.normal(size=3072)
    cluster = [base + rng.normal(scale=0.2, size=3072) for _ in range(5)]
    outlier = [rng.normal(size=3072)]
    feats = np.stack([v / np.linalg.norm(v) for v in cluster + outlier])
    members = grow(feats, 0, 1.0)
    assert sorted(members) == [0, 1, 2, 3, 4], members
    print('selftest ok')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--only', help='comma-separated dish ids')
    ap.add_argument('--tau', type=float, default=1.0, help='max normalised L2 distance to join the set')
    ap.add_argument('--seed', action='append', default=[], help='id=N: start the set from result N (default: most typical of the top 10)')
    ap.add_argument('--selftest', action='store_true')
    args = ap.parse_args()
    if args.selftest:
        return selftest()

    seeds = {k: int(v) for k, v in (s.split('=') for s in args.seed)}
    ids = args.only.split(',') if args.only else list(DISHES)
    js = OUT / 'photos.js'
    photos = json.loads(js.read_text().split('=', 1)[1].rstrip().rstrip(';')) if js.exists() else {}
    photos = {k: v for k, v in photos.items() if k in DISHES}
    totals, run_start = {}, time.perf_counter()
    print(f'{"dish":15} {"query":30} {"cand":>4} {"kept":>4}  search  download  grow  average  (s)')
    for dish_id in ids:
        info, query, n, kept, t = process(dish_id, DISHES[dish_id], args.tau, seeds.get(dish_id))
        for k, v in t.items():
            totals[k] = totals.get(k, 0) + v
        print(f'{dish_id:15} {query[:30]:30} {n:4} {kept:4}  ' +
              '  '.join(f'{t.get(k, 0):6.2f}' for k in ('search', 'download', 'grow', 'average')) +
              ('' if info else '  NO IMAGES'))
        if info:
            photos[dish_id] = info
        else:
            photos.pop(dish_id, None)
    print(f'total {time.perf_counter() - run_start:.1f}s  ' +
          '  '.join(f'{k} {v:.1f}s' for k, v in totals.items()))
    OUT.mkdir(parents=True, exist_ok=True)
    js.write_text('window.DISH_PHOTOS = ' + json.dumps(photos, indent=1, ensure_ascii=False) + ';\n')


if __name__ == '__main__':
    main()
