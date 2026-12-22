import { Code, ExternalLink, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  const image = project.images[0];
  const { live, repo, caseStudy } = project.links;

  return (
    <article className="card group flex flex-col overflow-hidden transition hover:border-line-strong">
      <div className="relative aspect-video overflow-hidden border-b border-line bg-bg">
        {image ? (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 768px) 540px, 100vw"
            className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
          />
        ) : (
          <p aria-hidden className="grid h-full place-items-center font-mono text-muted">{project.title}</p>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="text-muted">{project.summary}</p>
        <p className="border-l-2 border-accent pl-3 text-sm font-medium">{project.highlight}</p>
        <ul aria-label="Stack" className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <li key={s} className="rounded-sm border border-line-strong px-2 py-0.5 font-mono text-xs">{s}</li>
          ))}
        </ul>
        <p className="mt-auto flex gap-5 pt-2 text-sm font-semibold text-accent">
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
