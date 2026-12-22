import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { LineReveal } from "../LineReveal";
import { ProjectCarousel } from "../ProjectCarousel";
import { SectionTitle } from "../SectionTitle";
import { SheetReferences } from "../SheetReferences";

// Sheet 3 of the blueprint: one project at a time in the centre, the others one step away.
export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="blueprint blueprint-tall relative isolate">
      <SheetReferences labels={["N1", "N8", "T1", "T8"]} />
      <div className="py-14 sm:py-20">
        <LineReveal>
          <ProjectCarousel
            projects={featuredProjects}
            heading={<SectionTitle id="projects-title" label="Work" title="Featured projects" />}
          />
        </LineReveal>
        <p className="mt-8 text-center">
          <Link href="/projects" className="btn btn-outline min-h-11 bg-surface">All projects</Link>
        </p>
      </div>
    </section>
  );
}
