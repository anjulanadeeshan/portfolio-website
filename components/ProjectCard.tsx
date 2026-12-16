import { Code, ExternalLink, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectCard({ project, feature = false }: { project: Project; feature?: boolean }) {
  const image = project.images[0];
  const { live, repo, caseStudy } = project.links;
  return (
    <article
      className={`card group flex flex-col overflow-hidden transition hover:border-accent hover:shadow-xl hover:shadow-black/20 motion-safe:hover:-translate-y-1 ${feature ? "lg:grid lg:grid-cols-[1.6fr_1fr]" : ""}`}
    >
      <div
        className={`relative aspect-video overflow-hidden border-line bg-bg ${feature ? "border-b lg:aspect-auto lg:min-h-96 lg:border-r lg:border-b-0" : "border-b"}`}
      >
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={feature ? "(min-width: 1024px) 660px, 100vw" : "(min-width: 768px) 540px, 100vw"}
            className={`object-cover transition-transform duration-500 motion-safe:group-hover:scale-105 ${feature ? "object-left-top" : "object-top"}`}
          />
        ) : (
          <p aria-hidden className="grid h-full place-items-center font-mono text-muted">
            {project.title}
          </p>
        )}
      </div>
      <div className={`flex flex-1 flex-col gap-3 p-5 ${feature ? "lg:justify-center lg:p-8" : ""}`}>
        {feature && <p className="font-mono text-xs text-cyan">Featured</p>}
        <h3 className={`font-semibold ${feature ? "text-3xl" : "text-xl"}`}>{project.title}</h3>
        <p className="text-muted">{project.summary}</p>
        <p className="border-l-2 border-accent pl-3 text-sm font-medium">{project.highlight}</p>
        <ul aria-label="Stack" className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-xs">
              {s}
            </li>
          ))}
        </ul>
        <p className={`flex gap-5 pt-2 text-sm font-semibold text-accent ${feature ? "" : "mt-auto"}`}>
          {live && (
            <a href={live} className="inline-flex items-center gap-1 hover:underline">
              <ExternalLink size={14} aria-hidden /> Live
            </a>
          )}
          {repo && (
            <a href={repo} className="inline-flex items-center gap-1 hover:underline">
              <Code size={14} aria-hidden /> Code
            </a>
          )}
          {caseStudy && (
            <Link href={`/projects/${project.slug}`} className="inline-flex items-center gap-1 hover:underline">
              <FileText size={14} aria-hidden /> Case study
            </Link>
          )}
        </p>
      </div>
    </article>
  );
}
