#!/usr/bin/env python3
"""Builds public/assets/img/og.png (1200x630), the social-share image for the whole site.

Run from anywhere:  python tools/make_og_image.py
Needs:              pip install pillow fonttools brotli
Uses the site's own Mona Sans (decoded from the .woff2 in memory) on the #282c20 background.
"""
import io, os
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FONT = os.path.join(ROOT, 'src', 'fonts', 'MonaSans-Variable.woff2')
OUT = os.path.join(ROOT, 'public', 'assets', 'img', 'og.png')

W, H = 1200, 630
BG, LIME, WHITE, MUTED = '#282c20', '#d2ff00', '#f4f4ed', '#b4b8a5'
PAD = 90


def load_ttf_bytes():
    f = TTFont(FONT)
    f.flavor = None  # woff2 -> plain TrueType so FreeType can read it
    buf = io.BytesIO()
    f.save(buf)
    return buf.getvalue()


TTF = load_ttf_bytes()


def font(size, wght, wdth=100):
    ft = ImageFont.truetype(io.BytesIO(TTF), size)
    ft.set_variation_by_axes([wdth, wght])  # fvar order: wdth, wght
    return ft


img = Image.new('RGB', (W, H), BG)
d = ImageDraw.Draw(img)

d.rectangle([PAD, 118, PAD + 72, 124], fill=LIME)
d.text((PAD, 150), 'PORTFOLIO', font=font(26, 700, 100), fill=LIME)
d.text((PAD - 4, 215), 'Shreekumar B', font=font(150, 800, 93), fill=WHITE)
d.text((PAD, 400), 'AI Engineer & Full-System Builder', font=font(50, 500, 100), fill=WHITE)
d.text((PAD, 470), 'Coimbatore, India', font=font(34, 400, 100), fill=MUTED)
d.text((PAD, H - 90), 'shreekumarb.vercel.app', font=font(30, 600, 100), fill=LIME)

os.makedirs(os.path.dirname(OUT), exist_ok=True)
img.save(OUT, optimize=True)
print('wrote', os.path.relpath(OUT, ROOT), img.size)
