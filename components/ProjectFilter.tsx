"use client";

import { useState } from "react";
import { projects } from "@/content/projects";
import { ProjectCard } from "./ProjectCard";
import { RowReveal } from "./RowReveal";

const filters = ["All", "React", "Next.js", "Laravel", "Node.js"];

export function ProjectFilter() {
  const [active, setActive] = useState("All");
  const shown = projects.filter((p) => active === "All" || p.stack.includes(active));
  return (
    <>
      <div role="group" aria-label="Filter by stack" className="enter mb-8 flex flex-wrap gap-2" style={{ "--i": 1 } as React.CSSProperties}>
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => setActive(f)}
            className={`btn ${active === f ? "btn-primary" : "btn-outline"}`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {shown.map((p, i) => <RowReveal key={p.slug}><div data-row className="h-full"><ProjectCard project={p} eager={i < 2} /></div></RowReveal>)}
      </div>
    </>
  );
}
