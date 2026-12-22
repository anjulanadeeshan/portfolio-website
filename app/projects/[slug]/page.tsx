import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LineReveal } from "@/components/LineReveal";
import { getProject, projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => p.links.caseStudy).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function CaseStudy({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { default: Body } = await import(`@/content/case-studies/${slug}.mdx`);
  const { live, repo } = project.links;

  return (
    <article className="shell py-14">
      <Link href="/projects" className="text-sm text-accent">← All projects</Link>
      <h1 className="enter mt-4 text-4xl font-light sm:text-5xl">{project.title}</h1>
      <div className="enter" style={{ "--i": 1 } as React.CSSProperties}>
      <p className="mt-3 text-lg text-muted">{project.summary}</p>
      <p className="mt-3 font-mono text-sm text-muted">
        {project.role} · {project.stack.join(", ")}
      </p>
      <p className="mt-5 flex gap-3">
        {live && <a href={live} className="btn btn-primary">Live site</a>}
        {repo && <a href={repo} className="btn btn-outline">Code</a>}
      </p>
      </div>
      <div className="max-w-3xl">
        <Body />
      </div>
      {project.images.length > 0 && (
        <>
          <LineReveal><h2 data-word className="mt-10 mb-4 text-2xl font-normal">Screenshots</h2></LineReveal>
          <div className="flex flex-wrap items-start gap-5">
            {project.images.map((img) => (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1100px) 1060px, 100vw"
                className={`card h-auto ${img.height > img.width ? "w-64" : "w-full"}`}
              />
            ))}
          </div>
        </>
      )}
    </article>
  );
}
