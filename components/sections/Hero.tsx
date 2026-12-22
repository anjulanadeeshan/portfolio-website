import { Code, Mail, Users } from "lucide-react";
import Link from "next/link";
import { site } from "@/content/site";
import { AsciiPortrait } from "../AsciiPortrait";
import { AvailabilityBadge } from "../AvailabilityBadge";
import { HeroTrace } from "../HeroTrace";
import { DownloadCvButton } from "../DownloadCvButton";

export function Hero() {
  return (
    <div className="hero-grid relative isolate">
      <HeroTrace />
      <section className="shell relative grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr]">
        <div className="min-w-0 space-y-5">
          <ul className="flex flex-wrap gap-2">
            <li>
              <AvailabilityBadge />
            </li>
            <li className="chip">
              <Users size={14} aria-hidden className="text-muted" />
              {site.badge}
            </li>
          </ul>
          <h1 className="text-5xl leading-[1.04] font-light lg:text-[4.5rem]">Hi, I&apos;m {site.name}</h1>
          <p className="font-mono text-sm tracking-wide text-accent">{site.role}</p>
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
        <AsciiPortrait label={`Portrait of ${site.name} drawn with text characters`} className="mx-auto w-full max-w-sm lg:max-w-lg" />
      </section>
    </div>
  );
}
