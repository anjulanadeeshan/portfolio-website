import { Code, Mail, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";
import { AvailabilityBadge } from "../AvailabilityBadge";
import { Hero3D } from "../Hero3D";
import { DownloadCvButton } from "../DownloadCvButton";

// Back and front layers of the mockup, using each project's first screenshot.
const layers = [
  { slug: "syncflow", position: "w-[88%]" },
  { slug: "loomora", position: "relative -mt-[22%] ml-auto w-[68%]" },
];

export function Hero() {
  return (
    <div className="hero-grid relative isolate">
      <Hero3D />
      <section className="shell relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr]">
        <div className="min-w-0 space-y-5">
          <ul className="flex flex-wrap gap-2 text-xs font-semibold">
            <li>
              <AvailabilityBadge />
            </li>
            <li className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5">
              <Users size={14} aria-hidden className="text-accent" />
              {site.badge}
            </li>
          </ul>
          <h1 className="text-5xl leading-[1.05] font-bold tracking-tight lg:text-[4.25rem]">Hi, I&apos;m {site.name}</h1>
          <p className="font-heading text-2xl font-semibold text-accent">{site.role}</p>
          <p className="max-w-xl text-lg text-muted">{site.tagline}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/#projects" className="btn btn-primary">View projects</Link>
            <DownloadCvButton placement="hero" variant="outline" />
          </div>
          <p className="flex flex-wrap gap-5 text-sm text-muted">
            <a className="inline-flex items-center gap-1 hover:text-fg" href={`https://github.com/${site.github}`}>
              <Code size={16} aria-hidden /> GitHub
            </a>
            {site.linkedin && <a className="hover:text-fg" href={site.linkedin}>LinkedIn</a>}
            <a className="inline-flex items-center gap-1 hover:text-fg" href={`mailto:${site.email}`}>
              <Mail size={16} aria-hidden /> Email
            </a>
          </p>
        </div>
        <div className="mx-auto w-full max-w-xl">
          {layers.map(({ slug, position }, index) => {
            const project = getProject(slug);
            const image = project?.images[0];
            if (!project || !image) return null;
            return (
              <Link
                key={slug}
                href={`/projects/${slug}`}
                className={`block overflow-hidden rounded-xl border border-line bg-surface shadow-2xl shadow-black/25 transition-transform motion-safe:hover:-translate-y-1 ${position}`}
              >
                <span className="flex items-center gap-1.5 border-b border-line px-3 py-2">
                  <span aria-hidden className="size-2 rounded-full bg-line" />
                  <span aria-hidden className="size-2 rounded-full bg-line" />
                  <span aria-hidden className="size-2 rounded-full bg-line" />
                  <span className="ml-2 font-mono text-xs text-muted">{project.title}</span>
                </span>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 480px, 90vw"
                  // The back screenshot is the largest thing on a phone screen, so it goes first.
                  loading="eager"
                  fetchPriority={index === 0 ? "high" : "low"}
                  className="h-auto w-full"
                />
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
