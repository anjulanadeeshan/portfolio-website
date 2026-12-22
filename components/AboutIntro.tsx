import { ArrowUpRight, BookOpen, CalendarCheck, CodeXml, GraduationCap, MapPin, ScrollText } from "lucide-react";
import Link from "next/link";
import { details } from "@/content/site";
import { LineReveal, Words } from "./LineReveal";
import { RowReveal } from "./RowReveal";
import { SectionTitle } from "./SectionTitle";

const icons = [MapPin, GraduationCap, ScrollText, CalendarCheck, CodeXml, BookOpen];

const Strong = ({ children }: { children: string }) => <strong className="font-medium text-fg"><Words>{children}</Words></strong>;

// The biography with the details beside it.
export function AboutIntro() {
  return (
    <LineReveal>
      <SectionTitle id="about-title" label="About" title="Behind the code." />

      <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div className="max-w-[60ch] space-y-5 text-lg leading-relaxed text-muted">
          <p className="sm:text-xl sm:leading-relaxed">
            <Words>{"Hi, I'm Anjula, a"}</Words> <Strong>Computer Science</Strong>{" "}
            <Words>undergraduate at the University of Jaffna, currently based in Gampaha, Sri Lanka.</Words>
          </p>
          <p>
            <Words>I build</Words> <Strong>full-stack web applications</Strong><Words>, from responsive interfaces to secure APIs, database systems and admin dashboards.</Words>
          </p>
          <p>
            <Words>{"I'm currently expanding my knowledge of"}</Words> <Strong>DevOps</Strong><Words>, CI/CD and application deployment.</Words>
          </p>
        </div>

        <RowReveal className="self-start">
        <dl className="border-t border-line-strong">
          {details.map(({ label, value, href }, i) => {
            const Icon = icons[i];
            return (
              <div key={label} data-row className="grid grid-cols-[1.25rem_1fr] items-baseline gap-x-3 border-b border-line-strong py-2.5 sm:grid-cols-[1.25rem_11rem_1fr]">
                <span aria-hidden className="row-span-2 self-center text-muted sm:row-span-1">
                  {Icon ? <Icon size={16} strokeWidth={1.5} /> : <span className="trace-dot ml-1 block size-2 rounded-full bg-[var(--trace-green)]" />}
                </span>
                <dt className="font-mono text-xs text-muted">{label}</dt>
                <dd className="max-sm:col-start-2">
                  {href ? (
                    <Link href={href} className="inline-flex items-center gap-1 underline decoration-line-strong underline-offset-4 hover:text-accent">
                      {value} <ArrowUpRight size={14} aria-hidden />
                    </Link>
                  ) : value}
                </dd>
              </div>
            );
          })}
        </dl>
        </RowReveal>
      </div>
    </LineReveal>
  );
}
