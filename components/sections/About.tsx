import { GraduationCap, MapPin, Users } from "lucide-react";
import Image from "next/image";
import { about, site } from "@/content/site";
import { mainTools, skills } from "@/content/skills";
import { Reveal } from "../Reveal";
import { Section } from "../Section";
import { TechIcon } from "../TechIcon";

const tile = "card h-full p-5";

export function About() {
  return (
    <Section id="about" label="about" title="About me and my stack" alt>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {site.photo && (
          <Reveal className="lg:row-span-2">
            <div className="card relative h-full min-h-96 overflow-hidden">
              <Image src={site.photo} alt={site.name} fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top" />
            </div>
          </Reveal>
        )}
        <Reveal className="lg:col-span-3">
          <div className={`${tile} space-y-3 text-muted sm:p-7`}>
            {about.map((p) => <p key={p}>{p}</p>)}
          </div>
        </Reveal>
        <Reveal>
          <div className={tile}>
            <MapPin aria-hidden className="mb-3 text-accent" />
            <p className="font-heading font-semibold">{site.location}</p>
            <p className="text-sm text-muted">Location</p>
          </div>
        </Reveal>
        <Reveal>
          <div className={tile}>
            <Users aria-hidden className="mb-3 text-accent" />
            <p className="font-heading font-semibold">{site.badge}</p>
            <p className="text-sm text-muted">University of Jaffna</p>
          </div>
        </Reveal>
        <Reveal className="sm:col-span-2 lg:col-span-1">
          <div className={tile}>
            <GraduationCap aria-hidden className="mb-3 text-accent" />
            <p className="font-heading font-semibold">Computer Science</p>
            <p className="text-sm text-muted">Undergraduate</p>
          </div>
        </Reveal>

        <div id="stack" className="grid gap-4 sm:col-span-2 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-4">
          <Reveal className="sm:col-span-2 lg:col-span-4">
            <div className={tile}>
              <h3 className="mb-4 font-semibold">Main stack</h3>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {mainTools.map((t) => (
                  <li key={t} className="flex flex-col items-center gap-2 rounded-xl border border-accent bg-accent/10 py-4 font-heading font-semibold">
                    <TechIcon name={t} size={32} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          {skills.map(({ group, items }) => (
            <Reveal key={group}>
              <div className={tile}>
                <h3 className="mb-3 font-semibold">{group}</h3>
                <ul className="flex flex-wrap gap-2">
                  {items.map((s) => (
                    <li key={s} className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1 text-sm">
                      <TechIcon name={s} size={14} />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
