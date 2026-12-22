import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { PROJECTS, getProject } from "@/data/projects";
import { DATA, SITE_URL } from "@/data/site";
import { getPost, getPosts } from "@/lib/blog";

/**
 * Social preview image (1200x630) for each blog post and project, drawn at build time: /og/blog/<slug> and
 * /og/project/<slug>. Pages point at it from their Open Graph, Twitter and JSON-LD metadata, so a shared link
 * shows its own title instead of one generic picture.
 */
export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () => [
  ...getPosts().map((p) => ({ kind: "blog", slug: p.slug })),
  ...PROJECTS.map((p) => ({ kind: "project", slug: p.slug })),
];

const fonts = Promise.all([
  readFile(join(process.cwd(), "src/fonts/og/MonaSans-Regular.ttf")),
  readFile(join(process.cwd(), "src/fonts/og/MonaSans-Bold.ttf")),
]);

const clip = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1).trimEnd() + "…" : s);

export async function GET(_req: Request, { params }: { params: Promise<{ kind: string; slug: string }> }) {
  const { kind, slug } = await params;

  const item =
    kind === "blog"
      ? (() => {
          const p = getPost(slug);
          return p && { label: "Blog", title: p.title, text: p.description, tags: p.tags };
        })()
      : kind === "project"
        ? (() => {
            const p = getProject(slug);
            return p && { label: p.cat, title: p.title, text: p.summary, tags: p.tech };
          })()
        : null;
  if (!item) return new Response("Not found", { status: 404 });

  const [regular, bold] = await fonts;
  const title = clip(item.title, 100);
  const titleSize = title.length < 40 ? 84 : title.length < 70 ? 68 : 56;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "#fff",
          fontFamily: "Mona Sans",
          backgroundColor: "#000",
          backgroundImage: "radial-gradient(circle at 88% 4%, rgba(255,255,255,0.16), rgba(0,0,0,0) 46%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: "#fff",
                color: "#000",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              SB
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>{DATA.name}</div>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#d4d4d4",
              border: "2px solid rgba(255,255,255,0.35)",
              borderRadius: 999,
              padding: "8px 22px",
            }}
          >
            {clip(item.label, 28)}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div style={{ display: "flex", fontSize: titleSize, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 30, lineHeight: 1.35, color: "#a3a3a3", maxWidth: 1000 }}>{clip(item.text, 125)}</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 12 }}>
            {item.tags.slice(0, 4).map((t) => (
              <div
                key={t}
                style={{ display: "flex", fontSize: 22, color: "#e5e5e5", border: "2px solid rgba(255,255,255,0.3)", borderRadius: 999, padding: "6px 18px" }}
              >
                {clip(t, 22)}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#8a8a8a" }}>{SITE_URL.replace("https://", "")}</div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Mona Sans", data: regular, weight: 400, style: "normal" },
        { name: "Mona Sans", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
