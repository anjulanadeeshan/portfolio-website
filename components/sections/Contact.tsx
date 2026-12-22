import { site } from "@/content/site";
import { AvailabilityBadge } from "../AvailabilityBadge";
import { BlueprintSection } from "../BlueprintSection";
import { ContactForm } from "../ContactForm";
import { CopyEmail } from "../CopyEmail";
import { RowReveal } from "../RowReveal";

const methods = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, copy: true },
  { label: "GitHub", value: site.github, href: `https://github.com/${site.github}` },
  ...(site.linkedin ? [{ label: "LinkedIn", value: "Connect with me", href: site.linkedin }] : []),
  { label: "Location", value: site.location },
];

export function Contact() {
  return (
    <BlueprintSection id="contact" label="Contact" title="Send a request." references={["AD1", "AD8", "AF1", "AF8"]}>
      <RowReveal className="mt-8 grid gap-x-20 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <div>
          <p data-row className="max-w-[40ch] text-lg text-muted">Have a role, internship or project in mind? Send a message.</p>
          <p data-row className="mt-5"><AvailabilityBadge /></p>
          <ul className="mt-8 border-t border-(--wire) text-sm">
            {methods.map(({ label, value, href, copy }) => {
              const content = (
                <>
                  <span className="w-15 shrink-0 sm:w-20 font-mono text-xs text-muted">{label}</span>
                  <span className="min-w-0 wrap-anywhere max-sm:tracking-tight">{value}</span>
                </>
              );
              const inner = "flex min-h-12 min-w-0 flex-1 items-center gap-2 sm:gap-4";
              return (
                <li key={label} data-row className="row flex items-center">
                  {href ? <a href={href} className={`${inner} hover:text-accent`}>{content}</a> : <p className={inner}>{content}</p>}
                  {copy && <div className="-mr-3.5"><CopyEmail /></div>}
                </li>
              );
            })}
          </ul>
        </div>
        <div data-row><ContactForm /></div>
      </RowReveal>
    </BlueprintSection>
  );
}
