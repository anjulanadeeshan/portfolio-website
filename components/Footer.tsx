import { ArrowUp, ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { GitHubLogo, GmailLogo, LinkedInLogo } from "./BrandLogos";
import { RowReveal } from "./RowReveal";

const profiles = [
  { name: "GitHub", Logo: GitHubLogo, handle: `@${site.github}`, href: `https://github.com/${site.github}` },
  ...(site.linkedin ? [{ name: "LinkedIn", Logo: LinkedInLogo, handle: site.linkedin.replace(/^.*linkedin\.com\//, ""), href: site.linkedin }] : []),
  { name: "Gmail", Logo: GmailLogo, handle: site.email, href: `mailto:${site.email}` },
];

const facts = [
  { label: "Name", value: site.name },
  { label: "Role", value: site.role },
  { label: "Location", value: site.location },
  { label: "Status", value: site.availability, dot: true },
];

// The title block of the drawing: a table whose rules are the gaps between its cells. The profiles come first and largest.
export function Footer() {
  return (
    <footer className="blueprint relative isolate border-t border-line text-sm">
      <RowReveal className="shell py-10 sm:py-14">
        <div data-row className="grid gap-px border border-(--wire) bg-(--wire) *:bg-bg">
          <ul className="grid gap-px bg-(--wire)! *:bg-bg lg:grid-flow-col lg:auto-cols-fr">
            {profiles.map(({ name, Logo, handle, href }) => (
              <li key={name}>
                <a href={href} className="group flex h-full items-center gap-4 px-4 py-6 -outline-offset-2 hover:bg-surface sm:px-6 lg:py-10">
                  <Logo className="size-10 shrink-0 lg:size-12" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3 font-heading text-3xl font-light tracking-tight lg:text-4xl">
                      {name}
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={1.25}
                        className="size-8 shrink-0 text-accent transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-focus-visible:translate-x-1 group-focus-visible:-translate-y-1"
                      />
                    </span>
                    <span className="mt-2 block font-mono text-xs wrap-anywhere text-muted">{handle}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <dl className="grid grid-cols-2 gap-px bg-(--wire)! *:bg-bg lg:grid-cols-[1fr_1fr_1fr_1.3fr]">
            {facts.map(({ label, value, dot }) => (
              <div key={label} className="p-4 sm:px-6">
                <dt className="font-mono text-xs text-muted">{label}</dt>
                <dd className="mt-1.5">
                  {dot && <span aria-hidden className="trace-dot mr-2 mb-px inline-block size-2 rounded-full bg-[var(--trace-green)]" />}
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <div className="flex items-center justify-between gap-4 pl-4 font-mono text-xs text-muted sm:pl-6">
            <p>© {new Date().getFullYear()} {site.name}</p>
            <a href="#top" className="group inline-flex min-h-11 shrink-0 items-center gap-2 px-4 text-fg -outline-offset-2 hover:text-accent sm:px-6">
              Back to top
              <ArrowUp size={16} aria-hidden className="transition-transform group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </RowReveal>
    </footer>
  );
}
