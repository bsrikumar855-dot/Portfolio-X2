# Shreekumar B — Portfolio

AI engineer and full-system builder, Coimbatore, India. Live at <https://shreekumarb.vercel.app>.

Built with Next.js 16 (App Router, static generation), React 19, Tailwind CSS 4, shadcn/ui and Magic UI-style components, `motion` for animation and Lenis for smooth scrolling. It started from the open-source [Magic UI portfolio template](https://github.com/magicuidesign/portfolio) and is filled with my own content, a black-and-white theme and SEO setup.

- **Home** (`/`): hero, about, four featured projects, two skills, wins timeline, GitHub activity, stack, experience, education, certifications, contact.
- **About** (`/about.html`): who I am, what I build, selected projects, experience, education, links.
- **Project pages** (`/projects/<slug>.html`): a case study for every project (17 pages; four are featured on the home page) (UNBLUFF, PRYSM and DriftCheck include launch videos).
- **Résumé**: `public/assets/Shreekumar-B-Resume.pdf`.

## Run locally

Needs Node 20+ and pnpm.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm build    # production build, also type-checks
pnpm start    # serve the production build
```

## Edit content

| What | Where |
| --- | --- |
| Name, bio, nav, wins, experience, education, stack, certifications, social links, and the FAQ answers the chat draws on | `src/data/site.ts` |
| Project list, summaries, case-study text, links | `src/data/projects.json` (types and helpers in `src/data/projects.ts`) |
| Page sections | `src/components/sections/` |
| Colours (light and dark) | `src/app/globals.css` (`:root` and `.dark`) |
| Fonts (Mona Sans, Playfair Display) | `src/fonts/`, wired in `src/app/layout.tsx` |
| Images, video, résumé, project art | `public/assets/` |
| Blog posts | `content/blog/<slug>.md` (see below) |
| SEO: JSON-LD, sitemap, robots, `llms.txt`, RSS | `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/llms.txt/route.ts`, `src/app/rss.xml/route.ts` |

The sitemap, `llms.txt`, the RSS feed, the chat's knowledge and the JSON-LD are generated from the same data files, so they cannot drift from the pages.

### Writing a blog post

Add a Markdown file to `content/blog/`. The file name becomes the URL (`my-post.md` is `/blog/my-post`) and must be lowercase words joined by hyphens.

```md
---
title: Post title
description: One or two sentences, used on the card, in search results and when shared.
date: 2026-12-19
tags: [AI agents, Guardrails]
---

Body in Markdown (GitHub flavoured: tables, task lists, fenced code). Use `##` and `###` for sections:
the post title is already the page heading.
```

Optional frontmatter: `updated: 2026-12-20` (shows "Updated …" and sets the modified date) and `draft: true` (visible in `pnpm dev`, left out of production builds). Put each on its own line, with no trailing comments.

Posts are read at build time. A post with a missing title, description or valid date fails the build and names the file. The blog index, each post, the sitemap, `llms.txt` and `/rss.xml` pick it up automatically. Raw HTML in a post is ignored on purpose.

## URLs and SEO

Public URLs from the previous static site are preserved. `next.config.mjs` rewrites `/about.html` and `/projects/<slug>.html` to the App Router routes, and every page declares the `.html` URL as its canonical. Older legacy URLs (`/work`, `/work/*`, `/experiments`, `/contact`) are permanently redirected (308, which Google treats like a 301). Security headers and asset caching are set in the same file.

Motion respects `prefers-reduced-motion`: smooth scrolling, blur-fades and the rotating role text are switched off.

## Recruiter chatbot

The chat button in the dock opens an assistant that answers recruiters' questions in the first person, as Shreekumar (it says it is an AI version of him if asked), powered by the Gemini API (free tier).

- **Fenced to this site.** It is given only content built from the site's own data (`src/lib/chat/knowledge.ts`), so it cannot say anything the site does not. Anything not about Shreekumar and his work gets a fixed refusal, and it says "I don't have that" instead of guessing. It never gives out an email address or phone number.
- **Guardrails** (`src/lib/chat/guard.ts`, `prompt.ts`, `src/app/api/chat/route.ts`): the endpoint only accepts calls from this site, its Vercel previews and localhost; request size, turn count and message length are capped; obvious prompt-injection attempts never reach the model; the system prompt treats visitor text and earlier turns as untrusted; the model's safety filters are on; output is capped; a canary token cuts the reply if the prompt ever leaks; chat content is never logged.
- **Rate limits** (`src/lib/chat/rate-limit.ts`): 5 messages a minute, 25 an hour and 50 a day per visitor, plus a global daily cap (`CHAT_DAILY_CAP`, default 400) that protects the free quota. Counters are in memory per server instance unless `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` are set (a free Upstash Redis), which makes them shared and durable.
- **Setup:** add `GEMINI_API_KEY` (see `.env.example`) locally in `.env.local` and on Vercel under Environment Variables, then redeploy. Without it the button shows a polite "not available" message.
- **Privacy:** on the free tier Google may use prompts to improve its products, so the chat window tells visitors not to share anything sensitive.

## Tooling

Scripts in `tools/` (Python 3, run from the repo root).

| Script | Purpose | Command |
| --- | --- | --- |
| `make_og_image.py` | Draws `public/assets/img/og.png` (1200x630) in the site's font. Needs `pip install pillow fonttools brotli`. | `python tools/make_og_image.py` |
| `indexnow.py` | Submits every URL in the live sitemap to IndexNow (Bing and others), using the `<key>.txt` file in `public/`. | `python tools/indexnow.py` (add `--dry-run` to preview) |

`tools/aeo_prompts.md` is not a script. It is the list of test prompts and a results log for checking whether answer engines name the site.

## Deploy

Vercel, framework preset **Next.js** (also set in `vercel.json`). Push a branch to get a preview deployment; check it before merging to `main`.

## Post-deploy checklist

1. Check production: `/about.html`, `/llms.txt`, `/robots.txt`, `/sitemap.xml`, the IndexNow key file and one project page return 200, and `/work/prysm` redirects to `/projects/prysm.html`.
2. Run `python tools/indexnow.py`.
3. In Search Console, resubmit `sitemap.xml` and use **URL Inspection → Request indexing** for each new or changed URL.
4. Check share previews for the home URL and one project URL (LinkedIn Post Inspector, Rich Results Test).
5. Re-run the prompts in `tools/aeo_prompts.md` and log the results.

## Credits and licences

- Starting point: the [Magic UI portfolio template](https://github.com/magicuidesign/portfolio) by Dillion Verma, MIT licence (see `LICENSE-portfolio-template`). Components in `src/components/magicui/` follow [Magic UI](https://magicui.design).
- Click sound: `mx-master-3` from [`button-sounds`](https://github.com/joshwcomeau/button-sounds) by Josh W. Comeau, MIT licence. The one MP3 is self-hosted in `public/sounds/btn/`. Visitors can switch it off in the footer.
- Fonts: **Mona Sans** and **Playfair Display**, both SIL Open Font License 1.1 (see `src/fonts/LICENSES.md`).
- Libraries: Next.js, React, Tailwind CSS, Radix UI, `motion`, [Lenis](https://github.com/darkroomengineering/lenis) (MIT).
- Photos, signature and project text: © Shreekumar B.
