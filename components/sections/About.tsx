import { AboutIntro } from "../AboutIntro";
import { ArchitectureExplorer } from "../ArchitectureExplorer";
import { LineReveal, Words } from "../LineReveal";
import { SheetReferences } from "../SheetReferences";
import { TechIcon } from "../TechIcon";

// Logos the skills strip above has not drawn yet. The diagram repeats them from here.
const extraIcons = ["HTML", "CSS", "Cloudinary", "Nginx", "Brevo", "WhatsApp"];

// Sheet 2 of the blueprint: who I am, and how the technologies I use fit together.
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="blueprint blueprint-tall relative isolate border-y border-line">
      <SheetReferences labels={["G1", "G8", "M1", "M8"]} />
      <div aria-hidden className="absolute size-0 overflow-hidden">
        {extraIcons.map((name) => <TechIcon key={name} name={name} withId />)}
      </div>
      <div className="shell py-14 sm:py-20">
        <AboutIntro />

        <div id="stack" role="region" aria-labelledby="stack-title" className="mt-20 sm:mt-28">
          <LineReveal>
            <p className="font-mono text-sm tracking-wide text-accent">Tech stack</p>
            <h2 id="stack-title" className="mt-3 text-3xl font-light sm:text-5xl"><Words>How I build.</Words></h2>
            <p className="mt-4 mb-8 max-w-[60ch] text-lg text-muted"><Words>The technologies I use to build, connect and deploy web applications.</Words></p>
          </LineReveal>
          <ArchitectureExplorer />
        </div>
      </div>
    </section>
  );
}
