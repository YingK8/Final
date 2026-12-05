"""Contact sheet of the chosen photos (and optionally their means) for a quick quality check.

    python3 contact_sheet.py out.jpg            # every photo in assets/dishes/photos.js
    python3 contact_sheet.py out.jpg --mean     # second row per dish: the pixel-mean image
"""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw

PROTO = Path(__file__).resolve().parents[3]
W, COLS = 110, 9


def tile(path):
    im = Image.open(PROTO / path).convert('RGB')
    s = min(im.size)
    box = ((im.width - s) // 2, (im.height - s) // 2, (im.width + s) // 2, (im.height + s) // 2)
    return im.crop(box).resize((W - 4, W - 4))


out, with_mean = sys.argv[1], '--mean' in sys.argv
photos = json.loads((PROTO / 'assets/dishes/photos.js').read_text().split('=', 1)[1].rstrip().rstrip(';'))
row_h = W * (2 if with_mean else 1) + 14
sheet = Image.new('RGB', (COLS * W, -(-len(photos) // COLS) * row_h), 'white')
draw = ImageDraw.Draw(sheet)
for k, (dish, info) in enumerate(photos.items()):
    x, y = (k % COLS) * W, (k // COLS) * row_h
    sheet.paste(tile(info['src']), (x + 2, y + 2))
    if with_mean:
        sheet.paste(tile(info['mean']), (x + 2, y + W + 2))
    draw.text((x + 3, y + row_h - 13), dish[:16], fill='black')
sheet.save(out)
print('wrote', out)
