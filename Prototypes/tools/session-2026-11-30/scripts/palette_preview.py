"""Preview the UI palette picked from a photo (Python copy of extractPalette in the page).

Luma bands low/mid/high; each band's colour is its most common 512-bin colour, votes
weighted by chroma. Prints (colour, share of pixels) sorted by share.

    python3 palette_preview.py ../../assets/sample-night-cart.jpg ../../assets/sample-tokyo-menu.jpg
"""
import sys

from PIL import Image

for f in sys.argv[1:]:
    px = list(Image.open(f).convert('RGB').resize((64, 64)).getdata())
    bands, n = [{} for _ in range(3)], [0, 0, 0]
    for r, g, b in px:
        k = min(2, int((0.2126 * r + 0.7152 * g + 0.0722 * b) / 85))
        n[k] += 1
        s = bands[k].setdefault((r >> 5, g >> 5, b >> 5), [0, 0, 0, 0, 0])
        s[0] += r; s[1] += g; s[2] += b; s[3] += 1
        s[4] += 0.15 + (max(r, g, b) - min(r, g, b)) / 255
    out = []
    for k in range(3):
        if n[k]:
            t = max(bands[k].values(), key=lambda s: s[4])
            out.append(('#%02x%02x%02x' % tuple(round(v / t[3]) for v in t[:3]), round(n[k] / len(px), 2)))
    print(f, sorted(out, key=lambda x: -x[1]))
