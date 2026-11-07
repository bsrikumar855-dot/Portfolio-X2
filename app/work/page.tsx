import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { Gallery, MoreBuilds, Toolbox } from "@/components/Gallery";
import { jsonLd, workList } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Selected Work",
  alternates: { canonical: "/work" },
  openGraph: { title: "Selected Work | Shreekumar B", url: "/work", images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Shreekumar B: Full-System Builder & AI Engineer" }] },
  description:
    "Five projects by Shreekumar B: AI interview readiness, compliance, post-deploy verification, an autonomous engineering skill and AI exam grading.",
};

export default function WorkPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(workList) }} />
      <main id="main" className="projects">
        <header className="section projects__head">
          <h1 className="projects__h">Projects</h1>
          <p className="projects__line">Five in depth, each with its own write-up. Then the lab and the tools behind them.</p>
        </header>
        <Gallery />
        <MoreBuilds />
        <Toolbox />
      </main>
      <Contact />
    </>
  );
}
