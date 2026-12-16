import Link from "next/link";
import { featuredProjects } from "@/content/projects";
import { ProjectCard } from "../ProjectCard";
import { Reveal } from "../Reveal";
import { Section } from "../Section";

export function Projects() {
  const [lead, ...rest] = featuredProjects;
  return (
    <Section id="projects" label="work" title="Featured projects">
      <Reveal>
        <ProjectCard project={lead} overlay feature />
      </Reveal>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {rest.map((p) => (
          <Reveal key={p.slug} className="grid">
            <ProjectCard project={p} overlay />
          </Reveal>
        ))}
      </div>
      <p className="mt-6">
        <Link href="/projects" className="btn btn-outline">All projects</Link>
      </p>
    </Section>
  );
}
