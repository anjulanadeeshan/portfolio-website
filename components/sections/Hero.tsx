import { Code, Mail } from "lucide-react";
import Link from "next/link";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";
import { AsciiPortrait } from "../AsciiPortrait";
import { DownloadCvButton } from "../DownloadCvButton";
import { SheetReferences } from "../SheetReferences";
import { StackConstellation } from "../StackConstellation";

// Four tools from one project on each side of the portrait.
const group = (slug: string, tools: string[]) => tools.filter((t) => getProject(slug)!.stack.includes(t));
const left = group("salon-vindy", ["Next.js", "React", "TypeScript", "Tailwind CSS"]);
const right = group("loomora", ["Node.js", "Express", "MongoDB", "Docker"]);

const socialLink = "inline-flex min-h-11 items-center gap-1 hover:text-fg";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="blueprint relative pb-6">
      <SheetReferences labels={["A1", "A8", "F1", "F8"]} />

      <h1 id="hero-title" className="enter px-5 pt-8 text-center text-[2.5rem] leading-[1.05] font-light sm:text-5xl lg:pt-4 lg:text-[3.5rem]">
        Hi, I&apos;m {site.name}
      </h1>

      <div className="relative mx-auto max-w-[80rem] px-5 max-lg:mt-6 lg:px-0">
        <StackConstellation left={left} right={right} />
        <div className="relative mx-auto w-[var(--portrait)] max-w-full">
          <AsciiPortrait label={`Portrait of ${site.name} drawn with text characters`} />
          <p className="annotation max-lg:hidden lg:right-[80%] lg:flex-row-reverse">
            <span aria-hidden className="annotation-line" />
            {site.location}
          </p>
          <p className="annotation lg:left-[80%]">
            <span aria-hidden className="annotation-line max-lg:hidden" />
            {site.badge}
          </p>
        </div>
      </div>

      <div className="hero-copy relative mx-auto flex w-fit max-w-full flex-col items-center px-5 text-center">
        <p className="font-mono text-sm tracking-wide text-accent">{site.role}</p>
        <p className="mt-1.5 max-w-xl text-lg text-muted lg:max-w-none lg:text-base">{site.tagline}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3 lg:mt-2 [&>a]:min-h-11">
          <Link href="/#projects" className="btn btn-primary">View projects</Link>
          <DownloadCvButton placement="hero" variant="outline" />
        </div>
        <p className="mt-1 flex flex-wrap justify-center gap-x-5 text-sm text-muted">
          <a className={socialLink} href={`https://github.com/${site.github}`}>
            <Code size={16} aria-hidden /> GitHub
          </a>
          {site.linkedin && <a className={socialLink} href={site.linkedin}>LinkedIn</a>}
          <a className={socialLink} href={`mailto:${site.email}`}>
            <Mail size={16} aria-hidden /> Email
          </a>
        </p>
      </div>
    </section>
  );
}
