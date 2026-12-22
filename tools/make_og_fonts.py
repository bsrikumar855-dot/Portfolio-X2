"""Builds the static TTF weights used by the social-image generator (src/app/og/[kind]/[slug]/route.tsx).

The image renderer (satori) reads TTF/OTF/WOFF but not WOFF2 or variable fonts, so this cuts two static weights
out of the site's Mona Sans variable font.  Run from the repo root:  python tools/make_og_fonts.py
Needs: pip install fonttools brotli
"""
from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

SRC = Path("src/fonts/MonaSans-Variable.woff2")
OUT = Path("src/fonts/og")
OUT.mkdir(parents=True, exist_ok=True)

for name, weight in (("Regular", 400), ("Bold", 700)):
    font = instancer.instantiateVariableFont(TTFont(SRC), {"wght": weight})
    font.flavor = None
    target = OUT / f"MonaSans-{name}.ttf"
    font.save(target)
    print(f"{target}: {target.stat().st_size // 1024} KB")
