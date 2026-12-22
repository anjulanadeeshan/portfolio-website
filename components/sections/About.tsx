import { GraduationCap, MapPin, TrendingUp, type LucideIcon } from "lucide-react";
import { about, site } from "@/content/site";
import { LineReveal, Words } from "../LineReveal";
import { SheetReferences } from "../SheetReferences";
import { StackGraph } from "../StackGraph";

function BentoCard({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div data-card className={`card bento-card flex p-6 ${className}`}>{children}</div>;
}

function FactCard({ icon: Icon, title, note }: { icon: LucideIcon; title: string; note: string }) {
  return (
    <BentoCard className="flex-col justify-between gap-5">
      <Icon size={24} strokeWidth={1.5} className="text-accent" aria-hidden />
      <div>
        <p className="font-heading text-2xl leading-tight tracking-tight">{title}</p>
        <p className="mt-1.5 font-mono text-xs text-muted">{note}</p>
      </div>
    </BentoCard>
  );
}

// Sheet 2 of the blueprint: a bento grid about me, then the stack as a graph.
export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="blueprint blueprint-tall relative isolate border-y border-line">
      <SheetReferences labels={["G1", "G8", "M1", "M8"]} />
      <div className="shell py-14 sm:py-20">
        <LineReveal>
          <p className="font-mono text-sm tracking-wide text-accent">About</p>
          <h2 id="about-title" className="mt-3 mb-8 text-3xl font-light sm:mb-10 sm:text-5xl"><Words>About me and my stack</Words></h2>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <BentoCard className="items-center sm:col-span-2 lg:row-span-2 lg:p-10">
              <p className="font-heading text-xl leading-snug font-light tracking-tight sm:text-[1.75rem]"><Words>{about.intro}</Words></p>
            </BentoCard>
            <FactCard icon={GraduationCap} title={about.university} note={about.degree} />
            <FactCard icon={MapPin} title={site.location} note={about.locationNote} />
            <BentoCard className="items-center gap-4">
              <span aria-hidden className="trace-dot size-2.5 shrink-0 rounded-full bg-[var(--trace-green)]" />
              <p className="text-lg leading-snug">{site.availability}</p>
            </BentoCard>
            <BentoCard className="items-center gap-4 lg:col-span-2">
              <TrendingUp size={24} strokeWidth={1.5} className="shrink-0 text-accent" aria-hidden />
              <div>
                <p className="font-mono text-xs text-muted">Growing</p>
                <p className="mt-1 text-lg leading-snug">{about.growing}</p>
              </div>
            </BentoCard>
          </div>
        </LineReveal>

        <div id="stack" className="mt-14 sm:mt-16">
          <StackGraph />
        </div>
      </div>
    </section>
  );
}
