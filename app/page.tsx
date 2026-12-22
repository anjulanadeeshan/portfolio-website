import type { Metadata } from "next";
import { HeroStage } from "@/components/HeroStage";
import { SkillsStrip } from "@/components/SkillsStrip";
import { About } from "@/components/sections/About";
import { Certificates } from "@/components/sections/Certificates";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { GitHub } from "@/components/sections/GitHub";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: site.url,
  email: `mailto:${site.email}`,
  sameAs: [`https://github.com/${site.github}`, site.linkedin].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <HeroStage>
        <Hero />
        <SkillsStrip />
      </HeroStage>
      <About />
      <Projects />
      <Experience />
      <Certificates />
      <GitHub />
      <Contact />
    </>
  );
}
