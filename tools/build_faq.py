#!/usr/bin/env python3
"""Writes the FAQ (visible section + FAQPage JSON-LD) into index.html and about.html from one list,
so the markup and the structured data always match.

Run from anywhere:  python tools/build_faq.py
Content rule: every answer restates facts already on the site (index.html, projects/*.html) or the résumé.
Blocks live between <!-- faq:start --> / <!-- faq:end --> and <!-- faq-ld:start --> / <!-- faq-ld:end -->.
"""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
E = html.escape

FAQ = [
    ('Who is Shreekumar B?',
     'Shreekumar B is an AI engineer and full-system builder based in Coimbatore, India. He ships the model, the backend and the interface as one system, and keeps the LLM out of the decisions that have to be right.'),
    ('Where is Shreekumar B based?',
     'Shreekumar B is based in Coimbatore, India. He is studying B.Tech in Artificial Intelligence & Data Science (expected 2029) at Sri Shakthi Institute of Engineering and Technology.'),
    ('What has Shreekumar B built?',
     'Shreekumar B has built 16 projects across AI compliance, developer tooling and interview readiness. Examples are UNBLUFF, a mock placement interviewer, PRYSM, a continuous AI compliance operating system, and DriftCheck, a CLI published on npm.'),
    ('What is DriftCheck?',
     'DriftCheck is an open-source CLI, published on npm as @shreekumar007/driftcheck, that verifies a live deployment actually works. It catches failures that a green build hides, and ships with CI on GitHub Actions and 91 passing tests.'),
    ('What is PRYSM?',
     'PRYSM is a continuous AI compliance operating system: an LLM gateway with a tamper-evident evidence trail. It turns AI regulations into versioned controls and enforces them inline, and an LLM finding never closes a control without human confirmation.'),
    ('What has Shreekumar B won?',
     "Shreekumar B holds global rank #51 in HackerRank Orchestrate (score 70.7/100) and won the Crowdera UI/UX Hackathon with Vidiyal. He was also a finalist at HackXelerate 26', a national-level hackathon, as Team Lead for Minchal."),
]

LD = {'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [
    {'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in FAQ]}
LD_JSON = json.dumps(LD, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')

# Home page: reuses the existing .proof-cols / .proof-col / .proof-k styles
HOME_HTML = ('<!-- faq:start -->\n<div class="proof-faq"><div class="text-eyebrow proof-k">FAQ</div>\n<div class="proof-cols">\n'
             + '\n'.join(f'<div class="proof-col"><h3 class="text-eyebrow proof-k">{E(q)}</h3><p class="text-body-reg-mona">{E(a)}</p></div>' for q, a in FAQ)
             + '\n</div></div>\n<!-- faq:end -->\n')

# About page: reuses the project-page section styles
ABOUT_HTML = ('<!-- faq:start -->\n<section class="pj-sec"><div class="pj-sec-k text-eyebrow">FAQ</div><div class="pj-sec-b">\n'
              + '\n'.join(f'<h3 class="pj-dname">{E(q)}</h3><p>{E(a)}</p>' for q, a in FAQ)
              + '\n</div></section>\n<!-- faq:end -->\n')

LD_HTML = f'<!-- faq-ld:start -->\n<script type="application/ld+json">{LD_JSON}</script>\n<!-- faq-ld:end -->\n'


def put(text, block, start, end, anchor):
    """Replace the marked block if it exists, otherwise insert it just before `anchor`."""
    pat = re.compile(re.escape(start) + r'.*?' + re.escape(end) + r'\n', re.S)
    if pat.search(text):
        return pat.sub(lambda m: block, text, count=1)
    assert text.count(anchor) == 1, f'anchor {anchor!r} found {text.count(anchor)} times'
    return text.replace(anchor, block + anchor, 1)


def update(path, visible, anchor):
    full = os.path.join(ROOT, path)
    t = open(full, encoding='utf-8').read()
    t = put(t, visible, '<!-- faq:start -->', '<!-- faq:end -->', anchor)
    t = put(t, LD_HTML, '<!-- faq-ld:start -->', '<!-- faq-ld:end -->', '</head>')
    open(full, 'w', encoding='utf-8', newline='\n').write(t)
    print('updated', path)


update('index.html', HOME_HTML, '<div class="proof-foot">')
update('about.html', ABOUT_HTML, '</div>\n</main>')
