import { Code, ExternalLink, Mail, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { AvailabilityBadge } from "../AvailabilityBadge";
import { ContactForm } from "../ContactForm";
import { Section } from "../Section";

export function Contact() {
  const methods = [
    { label: "Email", value: site.email, href: `mailto:${site.email}`, Icon: Mail, wide: true },
    { label: "GitHub", value: site.github, href: `https://github.com/${site.github}`, Icon: Code },
    ...(site.linkedin ? [{ label: "LinkedIn", value: "Connect with me", href: site.linkedin, Icon: ExternalLink }] : []),
    { label: "Location", value: site.location, href: null, Icon: MapPin, wide: true },
  ];

  return (
    <Section id="contact" label="contact" title="Get in touch" alt>
      <div className="grid gap-8 md:grid-cols-2">
        {/* The column stretches to the form's height, and the tiles share the leftover space. */}
        <div className="flex flex-col items-start gap-4 text-muted">
          <AvailabilityBadge />
          <p className="text-lg">Have a role, internship or project in mind? Send a message.</p>
          <ul className="grid w-full flex-1 grid-cols-2 gap-3 md:auto-rows-fr">
            {methods.map(({ label, value, href, Icon, wide }) => {
              const content = (
                <>
                  <span className="grid size-10 shrink-0 place-items-center rounded-md border border-line-strong text-muted">
                    <Icon size={18} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-xs">{label}</span>
                    <span className="block text-sm font-semibold break-words text-fg">{value}</span>
                  </span>
                </>
              );
              const tile = "card flex h-full flex-wrap content-center items-center gap-3 p-4";
              return (
                <li key={label} className={wide ? "col-span-2" : ""}>
                  {href ? (
                    <a href={href} className={`${tile} transition hover:border-accent`}>{content}</a>
                  ) : (
                    <div className={tile}>{content}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
