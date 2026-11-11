# Shreekumar B — Portfolio

AI engineer and full-system builder, Coimbatore, India. A static, dependency-free portfolio: hand-written HTML, CSS and JavaScript, no build step.

- **Home** (`index.html`): hero with résumé / email actions, a "proof" section (ranks, wins, how I work, stack, background), 16 projects, résumé, stack, contact.
- **Project pages** (`projects/*.html`): case studies for every project, with real numbers where they exist (UNBLUFF, PRYSM, DriftCheck include launch videos).
- **Résumé**: `assets/Shreekumar-B-Resume.pdf`.

## Run locally

```bash
python3 -m http.server 5757
# open http://127.0.0.1:5757/
```

## Edit content

| What | Where |
| --- | --- |
| Hero, proof cards, background, stack, footer | `index.html` |
| Project list, summaries, case-study text, links | `tools/build_projects.py` (data at the top), then `python3 tools/build_projects.py` regenerates `projects/*.html` and the card links |
| Project card art (illustrations) | `assets/img/ph-proj-N-base.svg` / `-hover.svg` |
| Photos | `assets/img/me-*.jpg`, `portrait.jpg`, `linkedin-photo.jpg` |
| Colours, fonts, spacing tokens | `css/site.css` (`:root`) |
| Motion and behaviour | `js/main.js` |

After changing CSS or JS, bump the `?v=` number on the `<link>` / `<script>` tags so browsers fetch the new file.

## Deploy

It is plain static files, so any static host works. `vercel.json` tells Vercel to serve the repository root as-is (no framework, no build).

The previous Next.js version of this portfolio is preserved in this repository's history on the `main` branch.

## Credits and licences

- Layout and motion are inspired by the website of a Formula 1 driver. This project is not affiliated with it and contains none of its photography, logos or fonts.
- Fonts: **Mona Sans** and **Playfair Display**, both SIL Open Font License 1.1 (see `assets/fonts/LICENSES.md`).
- Scripts: [GSAP](https://gsap.com) and ScrollTrigger (GreenSock standard licence), [Lenis](https://github.com/darkroomengineering/lenis) (MIT).
- Photos, signature and project text: © Shreekumar B.
