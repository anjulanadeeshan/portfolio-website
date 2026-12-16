import { Code, ExternalLink } from "lucide-react";
import { site } from "@/content/site";
import { AvailabilityBadge } from "../AvailabilityBadge";
import { ContactForm } from "../ContactForm";
import { Section } from "../Section";

export function Contact() {
  return (
    <Section id="contact" label="contact" title="Get in touch" alt>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-muted">
          <AvailabilityBadge />
          <p>Have a role, internship or project in mind? Send a message.</p>
          <p>
            <a className="font-semibold break-all text-accent" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>{site.location}</p>
          <p className="flex flex-wrap gap-3">
            <a href={`https://github.com/${site.github}`} className="btn btn-outline">
              <Code size={16} aria-hidden /> GitHub
            </a>
            {site.linkedin && (
              <a href={site.linkedin} className="btn btn-outline">
                <ExternalLink size={16} aria-hidden /> LinkedIn
              </a>
            )}
          </p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
