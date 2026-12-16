import { Code, ExternalLink, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

type Props = {
  project: Project;
  overlay?: boolean; // screenshot fills the card, text sits on top
  feature?: boolean; // the wide lead card
};

// Devices with a mouse hide the details until hover or keyboard focus. Touch screens always show them.
const reveal =
  "grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-within:grid-rows-[1fr] [@media(hover:hover)]:group-focus-within:opacity-100";

export function ProjectCard({ project, overlay = false, feature = false }: Props) {
  const image = project.images[0];
  const { live, repo, caseStudy } = project.links;

  const details = (
    <>
      <p className={overlay ? "text-slate-300" : "text-muted"}>{project.summary}</p>
      <p className="border-l-2 border-accent pl-3 text-sm font-medium">{project.highlight}</p>
      <ul aria-label="Stack" className="flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <li key={s} className={`rounded-full border px-2.5 py-0.5 font-mono text-xs ${overlay ? "border-white/25" : "border-line"}`}>
            {s}
          </li>
        ))}
      </ul>
    </>
  );

  const links = (
    <p className={`flex gap-5 pt-2 text-sm font-semibold ${overlay ? "text-indigo-300" : "mt-auto text-accent"}`}>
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
  );

  const picture = image ? (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={feature ? "(min-width: 1024px) 1100px, 100vw" : "(min-width: 768px) 540px, 100vw"}
      className="object-cover object-top transition-transform duration-500 motion-safe:group-hover:scale-105"
    />
  ) : (
    <p aria-hidden className="grid h-full place-items-center font-mono text-muted">
      {project.title}
    </p>
  );

  const card = "card group overflow-hidden transition hover:border-accent hover:shadow-xl hover:shadow-black/20";

  if (overlay) {
    return (
      <article className={`${card} relative flex flex-col justify-end ${feature ? "min-h-[30rem]" : "min-h-[27rem]"}`}>
        <div className="absolute inset-0 bg-bg">{picture}</div>
        <div className="relative flex flex-col bg-linear-to-t from-slate-950/95 from-[calc(100%_-_6rem)] to-transparent p-5 pt-28 text-white sm:p-6 sm:pt-28">
          {feature && <p className="mb-1 font-mono text-xs text-cyan-300">Featured</p>}
          <h3 className={`font-semibold ${feature ? "text-3xl" : "text-xl"}`}>{project.title}</h3>
          <div className={reveal}>
            <div className="overflow-hidden">
              <div className="flex max-w-2xl flex-col gap-3 pt-3">{details}</div>
            </div>
          </div>
          {links}
        </div>
      </article>
    );
  }

  return (
    <article className={`${card} flex flex-col motion-safe:hover:-translate-y-1`}>
      <div className="relative aspect-video overflow-hidden border-b border-line bg-bg">{picture}</div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        {details}
        {links}
      </div>
    </article>
  );
}
