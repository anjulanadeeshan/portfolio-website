import { experience } from "@/content/experience";
import { Reveal } from "../Reveal";
import { Section } from "../Section";

export function Experience() {
  return (
    <Section id="experience" label="path" title="Experience and leadership" alt>
      <ol>
        {experience.map((e) => {
          const current = e.period?.endsWith("present");
          return (
            <li key={e.title + e.place} className="group grid gap-x-8 md:grid-cols-[11rem_1fr]">
              <p className="hidden pt-5 text-right font-mono text-sm text-muted md:block">{e.period}</p>
              <div className="relative border-l border-line pb-5 pl-6 group-last:pb-0">
                <span
                  aria-hidden
                  className={`absolute top-6 -left-[7px] size-3.5 rounded-full border-2 border-accent ${current ? "bg-accent" : "bg-bg-alt"}`}
                />
                <Reveal>
                  <div className="card p-5">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-semibold">{e.title}</h3>
                      {current && (
                        <span className="rounded-full border border-cyan px-2.5 py-0.5 text-xs font-semibold text-cyan">Current</span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-accent">{e.place}</p>
                    <p className="font-mono text-xs text-muted md:hidden">{e.period}</p>
                    <p className="mt-2 text-sm text-muted">{e.description}</p>
                  </div>
                </Reveal>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
