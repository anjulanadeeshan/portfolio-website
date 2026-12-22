import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";

const facts = [
  { label: "Name", value: site.name, className: "col-span-2 lg:col-span-1 font-heading text-xl font-light" },
  { label: "Role", value: site.role },
  { label: "Location", value: site.location },
  { label: "Status", value: site.availability, className: "col-span-2 lg:col-span-1", dot: true },
];

// The title block of the drawing: a table whose rules are the gaps between its cells.
export function Footer() {
  const link = "inline-flex min-h-6 items-center hover:text-accent";
  return (
    <footer className="blueprint relative isolate border-t border-line text-sm">
      <div className="shell py-10 sm:py-14">
        <div className="grid gap-px border border-(--wire) bg-(--wire) *:bg-bg">
          <dl className="grid grid-cols-2 gap-px bg-(--wire)! *:bg-bg lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
            {facts.map(({ label, value, className = "", dot }) => (
              <div key={label} className={`p-4 ${className}`}>
                <dt className="font-mono text-xs font-medium tracking-normal text-muted">{label}</dt>
                <dd className="mt-1.5 flex items-center gap-2">
                  {dot && <span aria-hidden className="size-2 shrink-0 rounded-full bg-[var(--trace-green)]" />}
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <a href="#top" className="group flex min-h-11 items-center justify-between px-4 font-mono text-xs -outline-offset-2 hover:text-accent">
            Back to top
            <ArrowUp size={16} aria-hidden className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5" />
          </a>
          <div className="flex flex-wrap justify-between gap-x-6 gap-y-2 px-4 py-3 font-mono text-xs text-muted">
            <p className="inline-flex min-h-6 items-center">© {new Date().getFullYear()} {site.name}</p>
            <p className="flex gap-5">
              <a className={link} href={`https://github.com/${site.github}`}>GitHub</a>
              {site.linkedin && <a className={link} href={site.linkedin}>LinkedIn</a>}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
