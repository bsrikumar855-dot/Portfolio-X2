#!/usr/bin/env python3
"""Generates projects/<slug>.html (case-study pages) and the project links in index.html.

Run from the site root:  python3 tools/build_projects.py
All content below comes from the author's own repositories and READMEs.
"""
import html, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GH = 'https://github.com/bsrikumar855-dot'
EMAIL = 'bsrikumar855@gmail.com'
LINKEDIN = 'https://linkedin.com/in/shreekumar-b-103922381'
RESUME = 'assets/Shreekumar-B-Resume.pdf'
SITE = 'https://shreekumarb.vercel.app'
OG_IMAGE = SITE + '/assets/img/og.png'   # built by tools/make_og_image.py
AUTHOR = {'@type': 'Person', 'name': 'Shreekumar B', 'url': SITE + '/'}

E = html.escape

# ----------------------------------------------------------------------------- content
PROJECTS = [
    dict(slug='unbluff', title='UNBLUFF', cat='AI / Education', role='Builder', status='Working build · live Gemini grading',
         video='unbluff', principle='Your resume says you’re ready. Let’s prove it.',
         summary='A mock placement interviewer that checks every claim on a resume against a target role and shows what the student can defend.',
         tech=['Gemini API', 'TypeScript', 'React', 'Express', 'Firestore', 'Cloud Run'],
         metrics=[('1,168', 'Backend tests'), ('3', 'Interrogation levels per claim')], links=[],
         sections=[
             ('Context', dict(p=['A student needs to know what to prepare, where they stand, what to improve and how to prepare. A resume full of claims says nothing about which of them the student can actually defend in an interview.',
                                 'UNBLUFF turns the resume into a list of verifiable claims for a chosen role, then interrogates each one.'])),
             ('Approach', dict(p=['Every claim is probed on three levels: what you built, how it works, and why, including when not to use it. One follow-up is allowed per level when an answer is too vague. Each claim ends Defended, Shaky, Bluff or Honest gap.',
                                  'The LLM only returns per-criterion booleans plus quotes. A criterion counts only if its quote is a verbatim substring of the student’s answer. Everything else is plain, unit-tested code, so the same answers always get the same score.'])),
             ('System', dict(p=['The model grades against criteria and quotes evidence. Code decides pass or fail, verdicts, readiness and priorities.'],
                             diagram=('The model quotes, the code decides', [
                                 ('Resume to claims', 'Claims mapped to the role’s weighted skills; unclaimed required skills become blind spots', ''),
                                 ('Three-level interrogation', 'What, how and why, with one follow-up per level', 'llm'),
                                 ('Evidence guard', 'A criterion counts only if its quote is verbatim in the answer', 'core'),
                                 ('Deterministic scoring', 'Verdicts, proficiency, readiness, coverage and priorities', 'core'),
                                 ('Fix tasks and retest', 'A targeted task per weak claim, then a delayed fresh-scenario retest', '')]))),
             ('Build', dict(b=['Report with readiness (0 to 100), role coverage, a resume heatmap and per-skill states, each backed by verbatim quotes',
                               'Top three priorities ranked by weight times one minus proficiency, with a root cause per weak claim and honest resume rewrites',
                               'Root-cause diagnosis from a per-skill prerequisite list, kept only if it matches the list exactly, at no extra LLM call',
                               'A 7-day plan, a 4-week roadmap preview and a delayed, interleaved retest that unlocks after two other claims',
                               'Gemini through the official Google Gen AI SDK with structured output and a fallback model; Firestore, Cloud Run and Secret Manager implemented for deployment',
                               'Strict request schemas, rate limits, prompt-injection defence and an accessible interface'])),
             ('Challenges', dict(b=['Keeping the model from deciding the score. A fooled model still cannot pass a criterion, because the evidence guard checks the quote against the real answer.',
                                    'Proving improvement rather than memorisation. The retest is a new scenario, never a repeat, and records how many other claims came between.',
                                    'Keeping cost down: report output is cached per claim, calls are limited to two at a time, and a quota cooldown keeps the free tier usable.'])),
             ('Result', dict(p=['A working build with live Gemini grading. The deterministic core has 100% line coverage, with 1,168 backend tests and 382 frontend tests passing at the latest run. Cloud deployment is implemented but not yet deployed.'])),
             ('Learnings', dict(p=['Let the model gather evidence and let code make the judgement. That is what makes a score repeatable and defensible.'])),
         ]),
    dict(slug='prysm', title='PRYSM', cat='AI / Compliance', role='Team Lead', team='Team Ragnarok', status='Current build',
         video='prysm', principle='Deterministic core, LLM language layer.',
         summary='A continuous AI compliance operating system: an LLM gateway with a tamper-evident evidence trail.',
         tech=['Fastify', 'Next.js', 'FastAPI', 'Postgres / RLS', 'BullMQ'],
         metrics=[('11', 'Architecture decision records'), ('5', 'Services in the M0 monorepo')], links=[('GitHub', GH + '/PRYSM')],
         sections=[
             ('Context', dict(p=['PRYSM is a multi-tenant compliance platform, built by Team Ragnarok. It turns AI regulations into versioned controls and enforces them inline through an LLM gateway.',
                                 'It began as a GST, ROC and statutory audit-intelligence platform: FastAPI, React, Groq with LLaMA 3.3, an 18-point deterministic compliance rule engine, ChromaDB and ReportLab. The current version is the operating system that grew from it.'])),
             ('Approach', dict(p=['Compliance cannot rest on a model’s say-so, so the design rules are written down in 11 ADRs. LLM findings never close a control: a human has to confirm. Every obligation must cite exact source text, and code checks the citation. Tenant isolation is enforced twice, with Postgres RLS and in the application layer.'])),
             ('System', dict(diagram=('How a control is enforced', [
                 ('Versioned controls', 'AI regulations turned into controls, each citing exact source text', 'core'),
                 ('LLM gateway', 'Enforces controls inline on language-model calls', 'llm'),
                 ('Human confirmation', 'An LLM finding never closes a control on its own', 'core'),
                 ('Hash-chained evidence trail', 'Tamper-evident and verifiable offline', 'core')]))),
             ('Build', dict(b=['M0 monorepo: pnpm and Turbo with uv, five services, Drizzle and SQL migrations, Valkey, OpenTelemetry',
                               'CI gates for wording rules and TODO tracking', 'LLM gateway and hash-chained evidence trail', '11 ADRs recording the design rules',
                               'First version: 18-point deterministic compliance rule engine on FastAPI, React, Groq/LLaMA 3.3, ChromaDB and ReportLab'])),
             ('Challenges', dict(b=['Multi-tenant isolation that does not rest on one layer: Postgres RLS plus app-layer checks.',
                                    'Keeping LLM findings advisory. They never close a control without human confirmation.',
                                    'Making obligations checkable: each one must cite exact source text, and code verifies the citation.',
                                    'An evidence trail that can be verified offline, which is why it is hash-chained.'])),
             ('Result', dict(p=['The M0 foundation is built: a five-service monorepo with migrations, Valkey, OpenTelemetry and CI gates, governed by 11 ADRs. The platform itself is still being architected.'])),
             ('Learnings', dict(p=['Trust is an architecture decision. Deciding where the model may speak, and where it may not, comes first.'])),
         ]),
    dict(slug='driftcheck', title='DriftCheck', cat='Developer Tools / CLI', role='Creator', status='Published on npm', video='driftcheck',
         summary='An open-source CLI that verifies a live deployment actually works, catching failures a green build hides.',
         tech=['TypeScript', 'Node.js', 'npm', 'GitHub Actions'], metrics=[('91', 'Tests passing')],
         links=[('npm', 'https://www.npmjs.com/package/@shreekumar007/driftcheck'), ('GitHub', GH + '/DriftCheck')],
         sections=[
             ('Context', dict(p=['A green build does not mean a working deployment. DriftCheck is an open-source CLI for post-deploy verification: it checks that the live deployment actually works.'])),
             ('Approach', dict(p=['Test the thing users reach, not the thing CI built. DriftCheck runs against the deployed site and is itself tested against a deliberately broken one.'])),
             ('System', dict(diagram=('What a green build can hide', [('Green build', 'CI passes', ''), ('Live deployment', 'Can still be broken', ''),
                                                                      ('DriftCheck', 'Verifies the live deployment actually works', 'core')]))),
             ('Build', dict(b=['Published to npm as @shreekumar007/driftcheck', 'TypeScript and Node.js CLI', 'CI on GitHub Actions',
                               'A deliberately broken Vercel fixture used as a negative test', '91 passing tests'])),
             ('Challenges', dict(b=['Proving the tool fails when it should: the broken Vercel fixture exists so the negative case is tested, not assumed.'])),
             ('Result', dict(p=['Published on npm with CI and 91 passing tests.'])),
             ('Learnings', dict(p=['A verifier needs a negative test. Without a known-broken target, a pass means nothing.'])),
         ]),
    dict(slug='buy-or-wait', title='Buy or Wait?', cat='Agent / Claude Code', status='HackerRank Orchestrate · Global rank #51',
         summary='An AI financial-affordability agent built with Claude Code for HackerRank Orchestrate.', tech=['Claude Code', 'AI agent'],
         metrics=[('#51', 'Global rank'), ('70.7', 'Score out of 100')], links=[],
         sections=[('Overview', dict(p=['An AI financial-affordability agent built with Claude Code for HackerRank Orchestrate.'])),
                   ('Result', dict(p=['Global rank #51 with a score of 70.7/100. In an earlier round of the same competition the global rank was #209.']))]),
    dict(slug='aquaverse', title='Aquaverse', cat='Aquaculture / FastAPI', status='Project',
         summary='A predictive analytics backend for fish and shrimp aquaculture in Tamil Nadu.', tech=['FastAPI', 'Forecasting'], metrics=[], links=[],
         sections=[('Overview', dict(p=['A predictive analytics backend for fish and shrimp aquaculture in Tamil Nadu.'])),
                   ('Highlights', dict(b=['Water-quality forecasting', 'Pond digital twins', 'A guardrailed advisory LLM']))]),
    dict(slug='vayu', title='VAYU', cat='ISRO BAH 2026', team='Team Ragnarok', status='Submission (not a win)',
         summary='Team Ragnarok’s submission for ISRO Bharat Antariksh Hackathon 2026, PS-3: surface AQI and HCHO hotspot identification.',
         tech=['ISRO BAH 2026', 'PS-3'], metrics=[], links=[],
         sections=[('Overview', dict(p=['Team Ragnarok’s submission for ISRO Bharat Antariksh Hackathon 2026, problem statement 3: surface AQI and HCHO hotspot identification.'])),
                   ('Result', dict(p=['A submission to the hackathon. It was not a win, and it is listed here as part of the record.']))]),
    dict(slug='prysm-engine', title='PRYSM Engine', cat='Agent Security', status='MVP, not released', team='Team Ragnarok',
         summary='A deterministic runtime policy gate for AI agent tool calls. It sits between an agent and its tools and decides allow or deny from a versioned policy, never from prompt text.',
         tech=['TypeScript', 'Policy engine', 'Hash-chained audit'], metrics=[], links=[('GitHub', GH + '/PRYSM-ENGINE')],
         sections=[('Overview', dict(p=['PRYSM Engine is a deterministic, runtime policy gate for AI agent tool calls. It decides allow or deny from a versioned policy (never from prompt text) and records a privacy-aware, hash-chained audit trail.'])),
                   ('What it does', dict(b=['Enforces policy on tool calls routed through it: unknown tools, unauthorised tools, bad arguments and tainted-session external actions are blocked before the tool runs.',
                                            'In the default fail-closed mode, a call it cannot decide on does not go through.'])),
                   ('What it does not do', dict(b=['It does not detect or stop prompt injection itself. It limits what an injected agent can do.',
                                                   'Provenance and session taint are asserted by the host and not verified by PRYSM.',
                                                   'The audit chain is tamper-evident, not tamper-proof.'])),
                   ('Status', dict(p=['MVP, not released. Milestones M0 to M5 are complete; M6, the final review and delivery report, is in progress. Measured results, with their limits, are documented in the repository.']))]),
    dict(slug='auto-builder', title='AUTO-BUILDER', cat='Claude Code', status='Open source',
         summary='An autonomous engineering system for Claude Code: from idea to verified software.', tech=['Claude Code', 'Agent workflows'],
         metrics=[], links=[('Website', 'https://bsrikumar855-dot.github.io/ClaudeCODE-Autonomous-skills/'), ('GitHub', GH + '/ClaudeCODE-Autonomous-skills')],
         sections=[('Overview', dict(p=['AUTO-BUILDER transforms high-level project goals into structured engineering workflows inside Claude Code.'])),
                   ('What it does', dict(b=['Discovers requirements', 'Researches solutions', 'Designs the architecture', 'Coordinates specialist agents', 'Implements features', 'Verifies the result']))]),
    dict(slug='grademind', title='GradeMIND v2', cat='AI Grading', status='Rebuild in progress',
         summary='Examiner-assisted grading of handwritten answer scripts.', tech=['OCR', 'Docker Compose', 'FastAPI'],
         metrics=[], links=[('GitHub (v2)', GH + '/GradeMIND-Reloded'), ('GitHub (v1)', GH + '/GradeMIND')],
         sections=[('Overview', dict(p=['GradeMIND v2 is a rebuild of GradeMIND focused on examiner-assisted grading of handwritten answer scripts. It runs as a local stack with an OCR service and an end-to-end smoke check.'])),
                   ('GradeMIND v1', dict(p=['AI-assisted grading for handwritten exam answer sheets. Upload a scanned answer sheet; GradeMIND OCRs it, evaluates it against an answer key (or autonomously, with no answer key at all) and produces a per-question score breakdown with concept coverage, feedback and a downloadable report.'],
                                         b=['Backend: FastAPI, SQLAlchemy and PostgreSQL, with JWT authentication']))]),
    dict(slug='beforecook', title='BeforeCOOK', cat='AI Agent', status='HackerRank Orchestrate · October 2026',
         summary='A deletion-audit agent: for every deletion request, it decides what was asked, finds the subject’s records and reports whether deletion is complete.',
         tech=['Python', 'AI agent'], metrics=[], links=[('GitHub', GH + '/BeforeCOOK')],
         sections=[('Overview', dict(p=['Ghost Data Still Exists: for every request in a dataset of deletion requests, the agent decides whether deletion was requested, reconstructs the subject’s current and historical identifiers, attributes records to the subject and rebuilds each record’s state at the audit date from the evidence.'])),
                   ('Output', dict(p=['It applies the deletion rules and writes COMPLETE, INCOMPLETE or NOT_APPLICABLE for each request, together with an ordered plan of steps.'])),
                   ('Documentation', dict(p=['The design, decisions and rejected alternatives are written up in the repository, along with measured results and a usage report.']))]),
    dict(slug='secure-support-rag', title='Secure Support RAG', cat='RAG', status='Project',
         summary='A security-hardened customer support RAG system built for a fictional electronics retailer.', tech=['Python', 'FastAPI', 'ChromaDB'],
         metrics=[], links=[('GitHub', GH + '/Rag-Chatbot')],
         sections=[('Overview', dict(p=['An enterprise-style, security-hardened customer support RAG system for “Acme Electronics Customer Support”. It evolved from a traditional RAG chatbot into a production-style support system.'])),
                   ('Highlights', dict(b=['Metadata-aware vector database query authorisation before the LLM is called', 'Non-bypassable input, retrieval and output guardrails']))]),
    dict(slug='drishta', title='Drishta', cat='Education AI', status='Project',
         summary='An explainable, signal-based early-warning system for student mentors.', tech=['Python'], metrics=[], links=[('GitHub', GH + '/Student-AI-Mentor')],
         sections=[('Overview', dict(p=['Drishta continuously tracks academic and engagement signals for every student in a cohort, converts them into a transparent risk score, forecasts where each student is headed and turns risk into action for the mentor.']))]),
    dict(slug='ahal-ai', title='AHAL AI', cat='Dev Tools', status='Project',
         summary='An AI-powered developer intelligence system: turn any codebase into structured, queryable knowledge.', tech=['LLM analysis', 'Developer tools'],
         metrics=[], links=[('GitHub', GH + '/AHAL-AI')],
         sections=[('Overview', dict(p=['AHAL AI converts any codebase (a pasted snippet, a zipped project or a live GitHub repository) into structured, queryable knowledge using multi-pass LLM analysis.'])),
                   ('What it extracts', dict(b=['Architecture', 'Execution flows', 'Dependencies', 'Risks', 'Answers to natural-language questions about the code']))]),
    dict(slug='vidiyal', title='Vidiyal', cat='Hackathon Winner', status='Winner · Crowdera UI/UX Hackathon',
         summary='A cinematic nonprofit donation and crisis-response platform, designed and built within hours for a UI/UX hackathon.',
         tech=['Next.js', 'TypeScript'], metrics=[], links=[('GitHub', GH + '/Vidiyal-UI-UX')],
         sections=[('Overview', dict(p=['Vidiyal (“A new dawn for every life”) is a cinematic nonprofit donation platform. It combines premium UI/UX, cinematic storytelling, immersive animation and an India-centred visual identity to connect people with real human stories.'])),
                   ('Result', dict(p=['Winner of the Crowdera UI/UX Hackathon.']))]),
    dict(slug='frame-in-goa', title='Frame In Goa', cat='Web App', status='Built for HH Goa 2026 shortlisting task',
         summary='Upload a photo and get a branded Hacker House Goa 2026 graphic back in a couple of seconds. No signup, no cropping step.',
         tech=['TypeScript', 'Web app'], metrics=[], links=[('Live', 'https://hacker-house-goa-phi.vercel.app'), ('GitHub', GH + '/HackerHouse-GOA-')],
         sections=[('Overview', dict(p=['A frame and ID generator for Hacker House Goa 2026, built for the shortlisting task.'])),
                   ('Formats', dict(b=['PFP frame, 1080 × 1080: a circular frame that survives X’s avatar crop, with branding inside the circle',
                                       'Builder ID, 1200 × 630: an event-pass layout with photo, name, stack and role, a generated builder class and a pass number']))]),
    dict(slug='crowdera-ngo', title='CrowderaNGO', cat='Web Template', status='Built for Crowdera Hackathon 2026',
         summary='Reusable, responsive website templates for registered non-profit organisations.', tech=['TypeScript', 'Templates'], metrics=[],
         links=[('Live demo', 'https://crowderango.netlify.app/'), ('GitHub', GH + '/NGO_Template_Crowdera-')],
         sections=[('Overview', dict(p=['Instead of one NGO website, CrowderaNGO delivers a reusable template architecture: a component-driven system that lets organisations across sectors launch professional websites quickly through configurable content.']))]),
]
ORDER = [p['slug'] for p in PROJECTS]

# Hand-picked "related projects" shown at the bottom of every page (real internal links).
RELATED = {
    'unbluff': ['grademind', 'drishta', 'prysm'],
    'prysm': ['prysm-engine', 'unbluff', 'driftcheck'],
    'driftcheck': ['prysm-engine', 'auto-builder', 'buy-or-wait'],
    'buy-or-wait': ['beforecook', 'auto-builder', 'unbluff'],
    'aquaverse': ['vayu', 'drishta', 'ahal-ai'],
    'vayu': ['aquaverse', 'prysm', 'ahal-ai'],
    'prysm-engine': ['prysm', 'secure-support-rag', 'driftcheck'],
    'auto-builder': ['driftcheck', 'buy-or-wait', 'beforecook'],
    'grademind': ['unbluff', 'drishta', 'ahal-ai'],
    'beforecook': ['buy-or-wait', 'auto-builder', 'prysm-engine'],
    'secure-support-rag': ['prysm-engine', 'prysm', 'ahal-ai'],
    'drishta': ['unbluff', 'grademind', 'aquaverse'],
    'ahal-ai': ['auto-builder', 'secure-support-rag', 'driftcheck'],
    'vidiyal': ['crowdera-ngo', 'frame-in-goa', 'unbluff'],
    'frame-in-goa': ['vidiyal', 'crowdera-ngo', 'auto-builder'],
    'crowdera-ngo': ['vidiyal', 'frame-in-goa', 'drishta'],
}
assert set(RELATED) == set(ORDER), 'RELATED must cover every project'
assert all(len(v) == 3 and k not in v and set(v) <= set(ORDER) for k, v in RELATED.items()), 'bad RELATED entry'
BY_SLUG = {p['slug']: p for p in PROJECTS}

# ----------------------------------------------------------------------------- page building
HEAD = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>{title} · Shreekumar B</title>
<link rel="canonical" href="https://shreekumarb.vercel.app/projects/{slug}.html">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="{desc}">
<meta property="og:title" content="{title} · Shreekumar B">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="article">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{og_image}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{title} · Shreekumar B">
<meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{og_image}">
<meta name="theme-color" content="#282c20">
<link rel="icon" type="image/svg+xml" href="../assets/img/favicon.svg">
<link rel="preload" href="../assets/fonts/MonaSans-Variable.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="../css/design.css?v=19">
<link rel="stylesheet" href="../css/site.css?v=19">
<link rel="stylesheet" href="../css/project.css?v=19">
<script type="application/ld+json">{jsonld_work}</script>
<script type="application/ld+json">{jsonld_crumbs}</script>
</head>
<body class="is-ready pj-page">
<header class="nav" data-nav-wrap data-nav-theme="light">
  <div class="nav-inner">
    <a title="Home" href="../index.html" class="nav-brand-link w-inline-block"><div class="nav-brand"><span class="nb-a">Shree</span><span class="nb-b">kumar</span></div></a>
    <div class="btn-layout is-nav">
      <a href="../index.html#projects" class="btn-w tertiary is-nav pj-navback w-inline-block"><div class="btn-inner"><div class="btn-inner-text-w is-nav"><div class="btn-text is-nav is-sm">All projects</div></div></div></a>
      <a data-theme="lime" href="../{resume}" target="_blank" rel="noopener" class="btn-w is-nav w-inline-block"><div class="btn-inner"><div class="btn-icon-w"><div class="btn-icon-svg is-large"><svg viewBox="0 0 17 18" fill="none" aria-hidden="true"><path d="M8.5 2.5v9m0 0L5 8m3.5 3.5L12 8M3 15.2h11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></div></div><div class="btn-inner-text-w is-nav"><div class="btn-text is-nav is-sm">Résumé</div></div></div></a>
    </div>
  </div>
</header>
'''

def chip(t): return f'<span>{E(t)}</span>'

def render_section(label, s):
    body = ''
    for para in s.get('p', []): body += f'<p>{E(para)}</p>'
    if s.get('b'): body += '<ul>' + ''.join(f'<li>{E(x)}</li>' for x in s['b']) + '</ul>'
    if s.get('diagram'):
        cap, steps = s['diagram']
        body += f'<div class="pj-diagram"><div class="pj-dcap">{E(cap)}</div><ol>'
        for name, note, kind in steps:
            tag = {'llm': '<em class="k-llm">LLM</em>', 'core': '<em class="k-core">Code</em>'}.get(kind, '')
            body += f'<li class="{kind}"><div class="pj-dname">{E(name)}{tag}</div><div class="pj-dnote">{E(note)}</div></li>'
        body += '</ol><div class="pj-legend"><span><i class="k-core"></i>Deterministic code</span><span><i class="k-llm"></i>Language model</span></div></div>'
    return f'<section class="pj-sec"><div class="pj-sec-k text-eyebrow">{E(label)}</div><div class="pj-sec-b">{body}</div></section>'

def jsonld(obj):
    # '</' is escaped so the payload can never close the <script> element
    return json.dumps(obj, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')

def structured_data(p):
    url = f'{SITE}/projects/{p["slug"]}.html'
    has_repo = any('github.com' in href for _, href in p['links'])
    work = {'@context': 'https://schema.org', '@type': 'SoftwareSourceCode' if has_repo else 'CreativeWork',
            'name': p['title'], 'description': p['summary'], 'url': url, 'mainEntityOfPage': url,
            'author': AUTHOR, 'keywords': ', '.join(p['tech'])}
    crumbs = {'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE + '/'},
        {'@type': 'ListItem', 'position': 2, 'name': 'Projects', 'item': SITE + '/#projects'},
        {'@type': 'ListItem', 'position': 3, 'name': p['title'], 'item': url}]}
    return jsonld(work), jsonld(crumbs)

def related_nav(p):
    links = ''.join(f'<a href="{BY_SLUG[s]["slug"]}.html">{E(BY_SLUG[s]["title"])}</a>' for s in RELATED[p['slug']])
    return (f'<nav class="pj-foot" aria-label="Related projects"><div><a href="../index.html#projects">← All projects</a></div>'
            f'<div class="pj-foot-l">{links}</div></nav>\n')

def page(i, p):
    nxt = PROJECTS[(i + 1) % len(PROJECTS)]
    art = f'../assets/img/ph-proj-{i + 1}-hover.svg?v=2'
    meta = ''
    for k, v in (('Role', p.get('role')), ('Team', p.get('team')), ('Status', p['status']), ('Category', p['cat'])):
        if v: meta += f'<div><div class="text-eyebrow">{k}</div><div class="pj-mv">{E(v)}</div></div>'
    links = ''
    for lbl, href in p['links']:
        links += (f'<a data-theme="lime" href="{href}" target="_blank" rel="noopener" class="btn-w w-inline-block"><div class="btn-inner"><div class="btn-inner-text-w"><div class="btn-text">{E(lbl)}</div></div>'
                  '<div class="btn-icon-w"><div class="btn-rive-w"><svg viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M2.2 9.8 9.4 2.6M3.6 2.4h6v6" stroke="currentColor" stroke-width="1.7" stroke-linecap="square"/></svg></div></div></div></a>')
    links += f'<a href="mailto:{EMAIL}?subject=About%20{E(p["title"])}" class="btn-w tertiary w-inline-block"><div class="btn-inner"><div class="btn-inner-text-w"><div class="btn-text">Ask about this</div></div></div></a>'
    if p.get('video'):
        v = p['video']
        media = (f'<div class="pj-media"><video class="pj-video" id="pjv" muted loop playsinline autoplay preload="metadata" poster="../assets/video/{v}.poster-sm.jpg">'
                 f'<source src="../assets/video/{v}.preview.mp4" type="video/mp4"></video>'
                 f'<button type="button" class="pj-play" id="pjplay" data-full="../assets/video/{v}.mp4" data-poster="../assets/video/{v}.jpg">Watch the launch video</button></div>')
    else:
        media = f'<div class="pj-media pj-art"><img src="{art}" alt="{E(p["title"])} illustration"></div>'
    metrics = ''
    if p['metrics']:
        metrics = '<div class="pj-metrics">' + ''.join(f'<div class="pj-metric"><div class="pj-big">{E(v)}</div><div class="text-eyebrow">{E(l)}</div></div>' for v, l in p['metrics']) + '</div>'
    principle = f'<blockquote class="pj-principle">{E(p["principle"])}</blockquote>' if p.get('principle') else ''
    secs = ''.join(render_section(l, s) for l, s in p['sections'])
    nart = f'../assets/img/ph-proj-{(i + 1) % len(PROJECTS) + 1}-base.svg?v=2'
    work_ld, crumbs_ld = structured_data(p)
    out = HEAD.format(slug=p['slug'], title=E(p['title']), desc=E(p['summary']), resume=RESUME,
                      url=f'{SITE}/projects/{p["slug"]}.html', og_image=OG_IMAGE, jsonld_work=work_ld, jsonld_crumbs=crumbs_ld)
    out += f'''<main class="pj-main">
<section class="pj-hero">
  <a class="pj-back" href="../index.html#projects">← All projects</a>
  <div class="pj-kicker"><span class="pj-cat">{E(p['cat'])}</span></div>
  <h1 class="pj-title">{E(p['title'])}</h1>
  <p class="pj-summary">{E(p['summary'])}</p>
  <div class="pj-meta">{meta}</div>
  <div class="pj-chips">{''.join(chip(t) for t in p['tech'])}</div>
  <div class="pj-links">{links}</div>
</section>
{media}
{principle}
{metrics}
<div class="pj-body">{secs}</div>
<a class="pj-next" href="{nxt['slug']}.html"><div><div class="text-eyebrow">Next project</div><div class="pj-next-t">{E(nxt['title'])}</div><div class="pj-next-s">{E(nxt['cat'])}</div></div><img src="{nart}" alt="" loading="lazy"></a>
</main>
{related_nav(p)}<footer class="pj-foot"><div>© 2026 <strong>Shreekumar B.</strong> Coimbatore, India.</div>
<div class="pj-foot-l"><a href="../about.html">About</a><a href="mailto:{EMAIL}">Email</a><a href="{LINKEDIN}" target="_blank" rel="noopener">LinkedIn</a><a href="{GH}" target="_blank" rel="noopener">GitHub</a><a href="../{RESUME}" target="_blank" rel="noopener">Résumé</a></div></footer>
<script>
(function(){{var b=document.getElementById('pjplay'),v=document.getElementById('pjv');if(!b||!v)return;
b.addEventListener('click',function(){{v.pause();v.removeAttribute('loop');v.muted=false;v.controls=true;v.poster=b.dataset.poster;v.src=b.dataset.full;v.load();v.play().catch(function(){{}});b.remove();}});}})();
</script>
</body>
</html>
'''
    return out

os.makedirs(os.path.join(ROOT, 'projects'), exist_ok=True)
for i, p in enumerate(PROJECTS):
    open(os.path.join(ROOT, 'projects', p['slug'] + '.html'), 'w', encoding='utf-8', newline=chr(10)).write(page(i, p))
print('wrote', len(PROJECTS), 'project pages')

# ----------------------------------------------------------------------------- wire the home page
idx = os.path.join(ROOT, 'index.html')
h = open(idx, encoding='utf-8').read()
cards = list(re.finditer(r'<a class="helmet-grid-item-w" href="[^"]*"[^>]*>', h))
assert len(cards) == 16, len(cards)
for m, p in zip(reversed(cards), reversed(PROJECTS)):
    tag = m.group(0)
    new = re.sub(r'href="[^"]*"', f'href="projects/{p["slug"]}.html"', tag, count=1)
    new = new.replace(' target="_blank"', '').replace(' rel="noopener"', '')
    h = h[:m.start()] + new + h[m.end():]
open(idx, 'w', encoding='utf-8', newline=chr(10)).write(h)
print('index.html: 16 cards now open the in-site project pages')
