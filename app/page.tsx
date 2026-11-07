import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Marquee } from "@/components/Marquee";
import { Opening } from "@/components/Opening";
import { SelectedWork } from "@/components/SelectedWork";
import { Signals } from "@/components/Signals";
import { jsonLd, profilePage } from "@/lib/seo";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(profilePage) }} />
      <Opening />
      <Marquee />
      <SelectedWork />
      <Signals />
      <About />
      <Contact />
    </main>
  );
}
