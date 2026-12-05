"""Grid of every scraped candidate for one dish, showing which ones went into its average.

Green outline = member of the set; label = file number and normalised L2 distance to the
final set centre (the same centre dish_images.grow() compares against; join if < tau).

    python3 candidate_grid.py penis            # writes ../images/<dish>_all_candidates.jpg
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

PROTO = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(PROTO / 'tools'))
import dish_images as D  # noqa: E402

dish = sys.argv[1]
tau = float(sys.argv[2]) if len(sys.argv) > 2 else 1.0
info = json.loads((PROTO / 'assets/dishes/photos.js').read_text().split('=', 1)[1].rstrip().rstrip(';'))[dish]
folder = D.folder(dish, info['query'])
results = json.loads((folder / 'meta.json').read_text())['results']
paths = [folder / f'{i:03d}.jpg' for i in range(len(results))]
ok = [i for i, p in enumerate(paths) if p.exists()]
feats = np.stack([D.feature(paths[i]) for i in ok])
seed = min(range(min(10, len(ok))), key=lambda i: np.linalg.norm(feats - feats[i], axis=1).mean())
members = D.grow(feats, seed, tau)
c = feats[members].mean(axis=0)
c /= np.linalg.norm(c) or 1
medoid = min(members, key=lambda m: np.linalg.norm(feats[m] - c))

W, COLS = 150, 8
sheet = Image.new('RGB', (COLS * W, -(-len(ok) // COLS) * (W + 18) + 30), 'white')
draw = ImageDraw.Draw(sheet)
draw.text((6, 8), f"{dish}: query '{info['query']}', {len(ok)} images. Green = in the average "
          f"({len(members)}). d = distance to set centre, joins if < {tau}", fill='black')
for pos, i in enumerate(ok):
    x, y = (pos % COLS) * W, 30 + (pos // COLS) * (W + 18)
    sheet.paste(D.square(Image.open(paths[i]).convert('RGB'), W - 8), (x + 4, y + 4))
    if pos in members:
        draw.rectangle([x + 1, y + 1, x + W - 2, y + W - 2], outline=(0, 170, 0), width=4)
    tag = ' SEED' if pos == seed else ' SHOWN' if pos == medoid else ''
    draw.text((x + 4, y + W - 2), f'{i:03d}  d={np.linalg.norm(feats[pos] - c):.2f}{tag}', fill='black')
out = PROTO / 'tools/session-2026-11-30/images' / f'{dish}_all_candidates.jpg'
sheet.save(out)
print(out)
