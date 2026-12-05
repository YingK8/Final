# Session 2026-11-30: photo palette, dish art, dish photo scrape

Working files from building the photo-based UI palette and the dish pictures for
`menumatic-task-1-menu.html`. The live code is in the page and `tools/dish_images.py`;
this folder is for reference.

## images/
- `sheet.svg`, `sheet.svg.png`: all 25 hand-drawn SVG skewer illustrations (first draft).
- `sheet2.svg`, `sheet2.svg.png`: re-check of the pale cuts after darkening them.
- `heart_cands.jpg`, `tongue_cands.jpg`: first 32 Openverse candidates for heart and tongue.
- `medoids.jpg`: chosen photo (top) and pixel mean (bottom) for 12 dishes, before every
  dish was scraped.
- `all_medoids.jpg`: the chosen photo for all 53 dishes (hand-picked, see `PICKS`).
- `all_medoids_with_means.jpg`: same, with each dish's pixel-mean image underneath.

## scripts/
- `palette_preview.py`: Python version of the page's photo → 3-colour palette pick.
- `contact_sheet.py`: rebuilds a sheet like `all_medoids.jpg` from `assets/dishes/photos.js`.
- `pal.js`: palette and contrast functions pulled from the page, used to check contrast in Node.
- `art.js`: Node script that rendered `sheet.svg` from the SVG dish art.
- `main.js`: copy of the page's main script, used for `node --check`.

## Elsewhere
- `../dish_images.py`: the Openverse scrape → set growth → medoid/mean pipeline.
- `../cache/<dish>/<query>/`: every downloaded thumbnail and its search metadata.
- `../../assets/dishes/`: `<dish>.jpg` (chosen photo), `<dish>-mean.jpg`, `photos.js` (credits).
- `../reference/dish-art.js`: the SVG illustration code removed from the page.
- `plan-dish-photos.md`: the approved plan for the scrape.

## Last full run
228 s total: search 64 s, download 150 s, set growth 10 s, averaging 3 s (36 dishes).
That run picked about 13 off-topic photos (e.g. uterus → airplane). Since 2026-12-04 every dish's photo,
including the 17 lunch dishes, is chosen by eye from a candidate grid and pinned in `PICKS` in
`dish_images.py`. `all_medoids.jpg` shows the current 53.
