# Plan: real photos for the 25 Tokyo dishes (Openverse → grow set → average)

## Context
The Tokyo izakaya sample in `Prototypes/menumatic-task-1-menu.html` currently shows hand-drawn SVG skewers (`dishArt()` ~line 1118). The user wants each dish represented by photos from the web: search up to 1000 images per dish, start the set from one image, grow the set by normalised-L2 distance, then average.

Decisions made with the user:
- **Source: Openverse** (free, CC-licensed). The Google Custom Search API is closed to new customers and caps out at 100 results per query, so it can't be used here.
- **Output: both** the pixel-mean image and the medoid photo (the real image closest to the mean). The app shows the medoid; the mean is saved for slides and the report.
- **Features: raw pixels**, using numpy and Pillow (both already installed). No torch.

Known ceiling: anonymous Openverse allows 20 results per page and about 20 pages deep. Niche cuts (trachea, birth canal) will return far fewer than 1000. The script takes whatever exists, up to 1000. Optional `OPENVERSE_CLIENT_ID/SECRET` env vars allow larger pages if the user registers.

## New file: `Prototypes/tools/dish_images.py` (single script, stdlib + requests + numpy + Pillow)
1. **Queries**: a small `DISHES = {id: "search terms"}` dict for the 25 Tokyo ids (e.g. `heart: "yakitori chicken heart hatsu"`). The terms are tuned for search, so they live here instead of being parsed from the HTML.
2. **Fetch**: page `https://api.openverse.org/v1/images/?q=…&page_size=20&page=N` until 1000 results or none left. Cache metadata in `tools/cache/<id>/meta.json` and download each result's `thumbnail` to `tools/cache/<id>/NNN.jpg` (8 threads, 10 s timeout, skip failures). Re-runs reuse the cache.
3. **Feature**: centre-crop to a square, resize to 32×32 RGB, flatten, subtract the mean, then divide by the L2 norm.
4. **Grow** (`grow(feats, seed, tau)`): start with `S = {seed}`, where the seed is the top result by default and `--seed id=N` overrides it. Repeat: c = normalised mean of S; add the non-member with the smallest ‖x − c‖ if it is below `tau` (default 1.0, i.e. cosine ≥ 0.5); stop when nothing qualifies. `# ponytail: O(n²) greedy, fine at n≤1000`.
5. **Average**:
   - `assets/dishes/<id>-mean.jpg`: pixel mean of the members at 256×256.
   - `assets/dishes/<id>.jpg`: the medoid (the member nearest c), saved from its original at 512 px.
   - Skip the dish (the SVG stays) if fewer than 3 members.
6. **Credits**: write `assets/dishes/photos.js` → `window.DISH_PHOTOS = {id: {src, title, creator, license, license_url, landing_url, members, candidates}}`. It's a script rather than JSON so it also loads over `file://`.
7. **Check**: `--selftest` asserts that `grow()` keeps a cluster of near-identical vectors and rejects a far outlier.
8. CLI: `python3 tools/dish_images.py [--only tongue,heart] [--tau 1.0] [--seed heart=3] [--selftest]`.

## Edit: `Prototypes/menumatic-task-1-menu.html`
- Add `<script src="assets/dishes/photos.js"></script>` before the main script. If the file is missing, use `window.DISH_PHOTOS || {}`.
- Add a `dishPicture(dish)` helper that returns an `<img src alt="" loading="lazy">` from `DISH_PHOTOS[dish.id]`, falling back to `dishArt(dish)`, then to the character. Use it in `renderMenu` (thumb, ~line 1221) and `renderDish` (hero, ~line 1257).
- CC attribution line under the hero, built with `esc()`: "Photo: *title* by *creator*, *license* (link)". It is hidden when the dish shows the SVG.
- CSS: `.thumb img, .sheet-hero img {width:100%;height:100%;object-fit:cover}`.
- `applyPalette` and `dishArt` stay as they are; the SVG remains the fallback.

## Verification
1. `python3 tools/dish_images.py --selftest`.
2. `--only tongue,heart`: check the printed counts (candidates/members) and look at both `-mean.jpg` and the medoid. Tune `--tau` and the queries if the set drifts off-topic.
3. Full run; list dishes that were skipped.
4. Serve `Prototypes/` (`python3 -m http.server 8765`), open the Tokyo sample, and check that thumbnails, the hero and the attribution line render, and that skipped dishes still show the SVG.
