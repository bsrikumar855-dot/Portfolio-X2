import type { Metadata, Viewport } from "next";
import { Fraunces, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Motion } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { PageTransition, type CurtainLabel } from "@/components/PageTransition";
import { SoundFx } from "@/components/SoundFx";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { jsonLd, siteGraph } from "@/lib/seo";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});
const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400", "500"], display: "swap" });

/** Path → curtain label, for the destination name shown while the page changes. */
const curtainLabels: Record<string, CurtainLabel> = {
  "/": { index: "", title: "Home" },
  "/work": { index: "", title: "Projects" },
  ...Object.fromEntries(projects.map((p, i) => [`/work/${p.slug}`, { index: String(i + 1).padStart(2, "0"), title: p.title }])),
};

// 1) Marks that JS is available so reveal styles never hide content without it.
// 2) If we arrived through the page-transition curtain, hold it closed from first paint (never under reduced motion).
const curtainHead = `document.documentElement.classList.add('js');try{var s=sessionStorage.getItem('sk-curtain');if(s){sessionStorage.removeItem('sk-curtain');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var c=JSON.parse(s),r=document.documentElement;r.style.setProperty('--curtain-i',JSON.stringify(c.index?'Project '+c.index:'Shreekumar B'));r.style.setProperty('--curtain-t',JSON.stringify(c.title));r.setAttribute('data-curtain','hold');setTimeout(function(){if(document.documentElement.getAttribute('data-curtain')==='hold')document.documentElement.removeAttribute('data-curtain')},4000)}}}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: "%s | Shreekumar B" },
  description: site.description,
  applicationName: site.name,
  keywords: ["Shreekumar B", "full-system builder", "AI engineer", "product engineer", "FastAPI", "Next.js", "computer vision", "OCR", "LLM", "Coimbatore"],
  creator: site.name,
  category: "technology",
  authors: [{ name: site.name, url: site.url }],
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: site.name, title: site.title, description: site.description, url: site.url, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { email: false, telephone: false },
};

export const viewport: Viewport = { themeColor: "#0a1128", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: curtainHead }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteGraph) }} />
        <Nav />
        <div className="page">{children}</div>
        <PageTransition labels={curtainLabels} />
        <Motion />
        <SoundFx />
      </body>
    </html>
  );
}
