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

## Tooling

Scripts in `tools/` (Python 3, run from the repo root). The pages they write are committed, so run them locally and commit the result.

| Script | Purpose | Command | Re-run when |
| --- | --- | --- | --- |
| `build_projects.py` | Writes `projects/*.html` (meta, JSON-LD, related links, About link) and the project-card links in `index.html` from the data at the top of the file. | `python tools/build_projects.py` | You add, rename or edit a project, or change the project-page head or footer. |
| `build_faq.py` | Writes the FAQ section and `FAQPage` JSON-LD into `index.html` and `about.html` from one list, so they always match. | `python tools/build_faq.py` | You edit the FAQ list. If the project count changes, also update "16 projects" in that list and in `about.html`. |
| `build_llms.py` | Writes `llms.txt` from each page's title and description. | `python tools/build_llms.py` | After `build_projects.py`, or whenever page descriptions change. |
| `build_sitemap.py` | Writes `sitemap.xml` (home, `about.html`, every project) with `<lastmod>` set to today. | `python tools/build_sitemap.py` | You add or remove a page. A new top-level page must also be added to `top_level` in the script. |
| `make_og_image.py` | Draws `assets/img/og.png` (1200x630) in the site's own font. Needs `pip install pillow fonttools brotli`. | `python tools/make_og_image.py` | The name or role text changes. |
| `indexnow.py` | Submits every sitemap URL to IndexNow (Bing and others). Uses the `<key>.txt` file in the site root. | `python tools/indexnow.py` (add `--dry-run` to preview) | After each deploy that adds or changes pages. |

After adding a project: `build_projects.py`, then `build_llms.py`, then `build_sitemap.py`, commit, deploy, then the post-deploy checklist below.

`tools/aeo_prompts.md` is not a script. It is the list of test prompts and a results log for checking whether answer engines name the site.

## SEO

Legacy URLs from an older build (`/work`, `/work/*`, `/experiments`, `/contact`) are permanently redirected in `vercel.json` (Vercel serves them as 308, which Google treats like a 301). The generators that keep the SEO files in sync are listed under Tooling above.

### SEO checklist (after each deploy)

1. In Google Search Console, use **URL Inspection → Request indexing** for `https://shreekumarb.vercel.app/` and for each project URL listed in `sitemap.xml`.
2. Under **Sitemaps**, resubmit `sitemap.xml` and confirm it reads as "Success" with all URLs discovered.
3. Under **Pages**, open the "Not found (404)" and "Discovered – currently not indexed" reports and click **Validate fix** for the old URLs (`/contact`, `/experiments`, `/work`, `/work/driftcheck`, `/work/grademind`, `/work/minchal`, `/work/prysm`). They now redirect with a 301.
4. Check share previews: paste the home URL and one project URL into the LinkedIn Post Inspector and a Rich Results Test to confirm the image and structured data.

## Post-deploy checklist

1. Check production: `about.html`, `llms.txt`, `robots.txt`, `sitemap.xml`, the IndexNow key file and one project page return 200, and `/work/prysm` redirects to `/projects/prysm.html`.
2. Run `python tools/indexnow.py`.
3. In Search Console, resubmit `sitemap.xml` and use **URL Inspection → Request indexing** for each new or changed URL.
4. Re-run the prompts in `tools/aeo_prompts.md` and log the results.

## Deploy

It is plain static files, so any static host works. `vercel.json` tells Vercel to serve the repository root as-is (no framework, no build).

The previous Next.js version of this portfolio is preserved in this repository's history on the `main` branch.

## Credits and licences

- Layout and motion are inspired by the website of a Formula 1 driver. This project is not affiliated with it and contains none of its photography, logos or fonts.
- Fonts: **Mona Sans** and **Playfair Display**, both SIL Open Font License 1.1 (see `assets/fonts/LICENSES.md`).
- Scripts: [GSAP](https://gsap.com) and ScrollTrigger (GreenSock standard licence), [Lenis](https://github.com/darkroomengineering/lenis) (MIT).
- Photos, signature and project text: © Shreekumar B.
