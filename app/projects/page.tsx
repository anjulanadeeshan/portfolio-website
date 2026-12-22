import type { Metadata } from "next";
import { LineReveal } from "@/components/LineReveal";
import { ProjectFilter } from "@/components/ProjectFilter";
import { earlierWork } from "@/content/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Web applications built with React, Next.js, Node.js and Laravel.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="shell py-14">
      <h1 className="enter mb-8 text-4xl font-light sm:text-5xl">Projects</h1>
      <ProjectFilter />
      <LineReveal><h2 data-word className="mt-14 mb-4 text-xl font-normal">Earlier work</h2></LineReveal>
      <ul className="space-y-2">
        {earlierWork.map((p) => (
          <li key={p.repo}><a href={p.repo} className="text-accent">{p.title}</a></li>
        ))}
      </ul>
    </div>
  );
}
