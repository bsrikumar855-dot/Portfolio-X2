#!/usr/bin/env python3
"""Regenerates llms.txt (https://llmstxt.org convention) from the pages on disk.

Run from anywhere:  python tools/build_llms.py
Project names and one-line descriptions are read from each projects/*.html <title> and meta description,
so llms.txt cannot drift from the site. Run it after tools/build_projects.py.
"""
import glob, html, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = 'https://shreekumarb.vercel.app'

SUMMARY = ('Shreekumar B is an AI engineer and full-system builder based in Coimbatore, India, studying B.Tech Artificial '
           'Intelligence & Data Science at Sri Shakthi Institute of Engineering and Technology. He ships the model, the backend '
           'and the interface as one system, and keeps the LLM out of the decisions that have to be right. His work spans AI '
           'compliance, developer tooling and interview readiness.')


def meta(path):
    t = open(path, encoding='utf-8').read()
    title = html.unescape(re.search(r'<title>(.*?)</title>', t, re.S).group(1))
    desc = html.unescape(re.search(r'<meta name="description" content="(.*?)">', t, re.S).group(1))
    return title, desc


lines = ['# Shreekumar B', '', '> ' + SUMMARY, '', '## Main pages', '']
lines.append(f'- [About Shreekumar B]({SITE}/about.html): who he is, what he builds, selected projects, education and links, with an FAQ')
lines.append(f'- [Home]({SITE}/): portfolio overview, 16 projects, wins, stack and an FAQ')
lines += ['', '## Projects', '']
for f in sorted(glob.glob(os.path.join(ROOT, 'projects', '*.html'))):
    title, desc = meta(f)
    name = title.split(' · ')[0]
    lines.append(f'- [{name}]({SITE}/projects/{os.path.basename(f)}): {desc}')
lines += ['', '## Optional', '',
          f'- [Résumé (PDF)]({SITE}/assets/Shreekumar-B-Resume.pdf): résumé',
          '- [GitHub](https://github.com/bsrikumar855-dot): source repositories',
          '- [LinkedIn](https://linkedin.com/in/shreekumar-b-103922381): professional profile',
          '- [DriftCheck on npm](https://www.npmjs.com/package/@shreekumar007/driftcheck): published CLI', '']

with open(os.path.join(ROOT, 'llms.txt'), 'w', encoding='utf-8', newline=chr(10)) as fh:
    fh.write(chr(10).join(lines))
print('wrote llms.txt:', sum(1 for l in lines if l.startswith('- [')), 'links')
