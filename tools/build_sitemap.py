#!/usr/bin/env python3
"""Regenerates sitemap.xml from the files on disk, so it cannot drift from the site.

Run from anywhere:  python tools/build_sitemap.py [YYYY-MM-DD]
Lists the home page, about.html and every projects/*.html, each with <lastmod> (today unless a date is given).
"""
import datetime, glob, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://shreekumarb.vercel.app'

lastmod = sys.argv[1] if len(sys.argv) > 1 else datetime.date.today().isoformat()
datetime.date.fromisoformat(lastmod)  # fail loudly on a malformed date

pages = sorted(os.path.basename(p) for p in glob.glob(os.path.join(ROOT, 'projects', '*.html')))
top_level = ['about.html']  # standalone pages in the site root, listed after the home page
assert all(os.path.isfile(os.path.join(ROOT, n)) for n in top_level), 'top-level page missing'
urls = [SITE + '/'] + [f'{SITE}/{n}' for n in top_level] + [f'{SITE}/projects/{name}' for name in pages]

lines = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
lines += [f'  <url><loc>{u}</loc><lastmod>{lastmod}</lastmod></url>' for u in urls]
lines += ['</urlset>', '']

with open(os.path.join(ROOT, 'sitemap.xml'), 'w', encoding='utf-8', newline=chr(10)) as f:
    f.write(chr(10).join(lines))
print(f'wrote sitemap.xml: {len(urls)} URLs, lastmod {lastmod}')
