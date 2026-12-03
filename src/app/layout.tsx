import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import "./globals.css";
import { Aurora } from "@/components/aurora";
import { ButtonSounds, SoundToggle } from "@/components/button-sounds";
import { ChatMount } from "@/components/chat/chat-mount";
import { PerfGuard } from "@/components/perf-guard";
import { ThemeFx } from "@/components/theme-fx";
import Navbar from "@/components/navbar";
import { ScrollProgress } from "@/components/scroll-progress";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { DATA, OG_IMAGE, RESUME, SITE_URL, SOCIAL } from "@/data/site";

const mona = localFont({
  src: "../fonts/MonaSans-Variable.woff2",
  variable: "--font-mona",
  weight: "200 900",
  display: "swap",
});
const playfair = localFont({
  src: "../fonts/PlayfairDisplay-Variable.woff2",
  variable: "--font-playfair",
  weight: "400 900",
  display: "swap",
});

const TITLE = "Shreekumar B — AI Engineer & Full-System Builder, Coimbatore";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DATA.description,
  alternates: { canonical: "/" },
  icons: { icon: "/assets/img/favicon.svg" },
  openGraph: {
    title: TITLE,
    description: DATA.description,
    url: SITE_URL + "/",
    siteName: DATA.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DATA.description, images: [OG_IMAGE] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("relative min-h-screen overflow-x-clip font-sans", mona.variable, playfair.variable)}>
        <noscript>
          <style>{`[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
          <TooltipProvider delayDuration={0}>
            <PerfGuard />
            <SmoothScroll />
            <ButtonSounds />
            <ScrollProgress />
            <Aurora />
            <div className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-40 pt-16 sm:pt-24">{children}</div>
            <footer className="relative z-10 mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-border px-6 pb-28 pt-8 text-sm text-muted-foreground">
              <p>
                © 2026 <strong className="font-semibold text-foreground">Shreekumar B.</strong> Coimbatore, India.
              </p>
              <nav aria-label="Footer" className="flex flex-wrap gap-5">
                <Link href="/about.html" className="hover:text-brand">About</Link>
                <Link href="/#projects" className="hover:text-brand">Projects</Link>
                <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="hover:text-brand">GitHub</a>
                <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-brand">LinkedIn</a>
                <a href={RESUME} target="_blank" rel="noopener noreferrer" className="hover:text-brand">Résumé</a>
                <SoundToggle />
              </nav>
            </footer>
            <Navbar />
            <ChatMount />
            <ThemeFx />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
