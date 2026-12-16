import { site } from "@/content/site";
import { ContactForm } from "../ContactForm";
import { Section } from "../Section";

export function Contact() {
  return (
    <Section id="contact" label="contact" title="Get in touch" alt>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4 text-muted">
          <p>Have a role, internship or project in mind? Send a message.</p>
          <p>
            <a className="font-semibold break-all text-accent" href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>{site.location}</p>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}
