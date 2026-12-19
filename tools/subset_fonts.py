"""Shrinks the two site fonts. Run from the repo root:  python tools/subset_fonts.py

Mona Sans ships with width and weight axes (200-900). The site only uses weights 400-700 at normal width, and
Latin text, so the unused axis range and glyphs are cut. That takes the first font a visitor downloads from ~98 KB to
~35 KB. Playfair Display (italic accents only) gets the same Latin subset. Needs: pip install fonttools brotli

Re-running is safe. To restore the full fonts, check them out of git history (before this change).
"""
import subprocess
import sys
import tempfile
from pathlib import Path

# Basic Latin, Latin-1, Latin Extended-A bits, general punctuation, arrows and a few symbols
UNICODES = (
    "U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,"
    "U+2013-2014,U+2018-201A,U+201C-201E,U+2020-2022,U+2026,U+2030,U+2039-203A,U+20AC,U+2122,"
    "U+2190-2193,U+2212,U+2215"
)

JOBS = {
    "src/fonts/MonaSans-Variable.woff2": ["wdth=100", "wght=400:700"],
    "src/fonts/PlayfairDisplay-Variable.woff2": ["wght=400:700"],
}


def run(*args: str) -> None:
    subprocess.run([sys.executable, "-m", *args], check=True)


for src, limits in JOBS.items():
    path = Path(src)
    before = path.stat().st_size
    with tempfile.TemporaryDirectory() as tmp:
        inst = Path(tmp) / "inst.woff2"
        run("fontTools.varLib.instancer", str(path), *limits, "-o", str(inst))
        run(
            "fontTools.subset", str(inst), f"--unicodes={UNICODES}", "--flavor=woff2",
            "--layout-features=*", "--no-hinting", "--desubroutinize", f"--output-file={path}",
        )
    print(f"{src}: {before // 1024} KB -> {path.stat().st_size // 1024} KB")
