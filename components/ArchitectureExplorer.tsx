"use client";

import { ArrowDown } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getProject } from "@/content/projects";
import { projectDiagrams, stackDiagram, technologies } from "@/content/stack";
import { draw, HEIGHT, left, NODE_WIDTH, top, type DrawnLink } from "@/lib/connections";
import { motion } from "@/lib/motion";
import { usePlayOnce } from "@/lib/usePlayOnce";
import { ArchitectureConnections } from "./ArchitectureConnections";
import { PartDetails, ProjectDetails, StackIntro, TechnologyDetails } from "./TechnologyDetails";
import { TechnologyNode } from "./TechnologyNode";

const tab = "min-h-11 cursor-pointer border-b-2 text-sm";
const tabState = (on: boolean) => (on ? "border-accent text-fg" : "border-transparent text-muted hover:text-fg");
const legend = [
  ["request", "Request"],
  ["foundation", "Built with"],
  ["deploy", "Hosting"],
  ["tool", "Tooling"],
];

const buildTime = () => motion.slow * 2 + motion.base; // nodes, then lines, then their ends

// One request through the whole stack, from the user interface to the database. The nodes on the way cover the line.
const JOURNEY = ["HTML-React", "React-Express", "Express-MongoDB"];
const journey = (links: DrawnLink[]) => JOURNEY.map((id) => links.find((link) => link.id === id)?.d ?? "").join("").replace(/(?!^)M/g, "L");

export function ArchitectureExplorer() {
  const root = useRef<HTMLDivElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0); // of the drawing, 0 while it is not shown
  const [project, setProject] = useState<string | null>(null); // null shows the whole stack
  const [layer, setLayer] = useState<string | null>(null); // small screens can show one layer at a time
  const [preview, setPreview] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [travelled, setTravelled] = useState(false);
  usePlayOnce(root, buildTime);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setWidth(window.matchMedia("(min-width: 64rem)").matches ? entry.contentRect.width : 0);
    });
    observer.observe(board.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const projectDiagram = projectDiagrams.find(({ slug }) => slug === project);
  const diagram = projectDiagram ?? stackDiagram;
  const links = useMemo(() => (width ? draw(diagram, width) : []), [diagram, width]);

  const focus = preview ?? selected;
  // Lines that touch the technology in focus, or the group it belongs to, and everything at their ends.
  const { lines, names } = useMemo(() => {
    if (!focus) return { lines: null, names: null };
    const group = diagram.groups.find(({ nodes }) => nodes.some(({ name }) => name === focus));
    const touching = diagram.connections.filter(
      ([from, to]) => from === focus || to === focus || (from === group?.title && (project || technologies[to].related.includes(focus))),
    );
    // Follow the requests from there both ways, so the whole path from the interface to the database lights up.
    const follow = (name: string, end: 0 | 1) => {
      for (const link of diagram.connections) {
        if (link[2] !== "request" || link[end] !== name) continue;
        if (!touching.includes(link)) touching.push(link);
        follow(link[end === 0 ? 1 : 0], end);
      }
    };
    follow(focus, 0);
    follow(focus, 1);
    if (project && group) follow(group.title, 0);
    const names = new Set([focus, ...(project ? [] : technologies[focus].related)]);
    for (const [from, to, kind] of touching) {
      names.add(to);
      const whole = diagram.groups.find(({ title }) => title === from);
      if (!whole) names.add(from);
      // In the whole stack only the related technologies light up, since not all of a layer runs there.
      else if (project && whole !== group && (to === focus || kind === "request")) whole.nodes.forEach(({ name }) => names.add(name));
    }
    return { lines: new Set(touching.map(([from, to]) => `${from}-${to}`)), names };
  }, [diagram, focus, project]);

  const show = (slug: string | null) => {
    setProject(slug);
    setTravelled(true);
    setSelected(null);
    setPreview(null);
  };
  const toggle = (name: string) => setSelected(selected === name ? null : name);
  const clear = () => setSelected(null);

  const selectedNode = selected ? diagram.groups.flatMap(({ nodes }) => nodes).find(({ name }) => name === selected) : undefined;
  const technology = !project && selected && <TechnologyDetails key={selected} name={selected} onSelect={setSelected} onClear={clear} />;

  return (
    <div ref={root} className="architecture">
      <div role="group" aria-label="Explore by" className="flex gap-6 border-b border-line-strong">
        <button type="button" aria-pressed={!project} onClick={() => show(null)} className={`${tab} -mb-px`.concat(" ", tabState(!project))}>
          Technology stack
        </button>
        <button
          type="button"
          aria-pressed={!!project}
          onClick={() => project ?? show(projectDiagrams[0].slug)}
          className={`${tab} -mb-px`.concat(" ", tabState(!!project))}
        >
          Project architecture
        </button>
      </div>

      <div className="mt-3 flex min-h-11 flex-wrap items-center gap-x-5">
        {project ? (
          <div role="group" aria-label="Project" className="flex flex-wrap gap-x-5">
            {projectDiagrams.map(({ slug }) => (
              <button
                key={slug}
                type="button"
                aria-pressed={slug === project}
                onClick={() => show(slug)}
                className={`min-h-11 cursor-pointer text-sm ${slug === project ? "text-accent" : "text-muted hover:text-fg"}`}
              >
                {getProject(slug)!.title}
              </button>
            ))}
          </div>
        ) : (
          <>
            <ul aria-hidden className="hidden flex-wrap gap-x-6 font-mono text-xs text-muted lg:flex">
              {legend.map(([kind, name]) => (
                <li key={kind} className="flex items-center gap-2">
                  <svg width={28} height={8} className={`arch-link is-${kind}`}>
                    <path d="M0 4H28" className="arch-line" />
                  </svg>
                  {name}
                </li>
              ))}
            </ul>
            <div role="group" aria-label="Layer" className="flex flex-wrap gap-x-5 lg:hidden">
              {[null, ...stackDiagram.groups.map(({ title }) => title)].map((title) => (
                <button
                  key={title}
                  type="button"
                  aria-pressed={layer === title}
                  onClick={() => setLayer(title)}
                  className={`min-h-11 cursor-pointer text-sm ${layer === title ? "text-accent" : "text-muted"}`}
                >
                  {title ? title.slice(3).split(" and ")[0] : "All layers"}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_16.5rem] xl:grid-cols-[1fr_18rem]">
        <div ref={board} className="relative min-w-0 lg:h-(--height)" style={{ "--height": `${HEIGHT}px`, "--node": `${NODE_WIDTH}%` } as React.CSSProperties}>
          {width > 0 && (
            <svg key={project ?? "stack"} aria-hidden width={width} height={HEIGHT} className="absolute inset-0 overflow-visible">
              <ArchitectureConnections links={links} lit={lines} idleDots={!!project} />
              {!travelled && !lines && (
                <g className="arch-dots is-journey" onAnimationEnd={() => setTravelled(true)}>
                  <path d={journey(links)} pathLength={1} strokeWidth={9} strokeOpacity={0.25} />
                  <path d={journey(links)} pathLength={1} strokeWidth={4} />
                </g>
              )}
            </svg>
          )}
          {/* One flat list, so a technology keeps its element and glides to its place in the next diagram. */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:block">
            {diagram.groups.flatMap((group, i) => {
              const hidden = !project && layer && layer !== group.title ? "max-lg:hidden" : "";
              return [
                <h3
                  key={`title-${group.title}`}
                  className={`arch-title col-span-full flex items-center gap-2 text-xs not-first:mt-4 lg:absolute lg:m-0! lg:bg-bg lg:pr-1.5 lg:whitespace-nowrap ${hidden}`}
                  style={{ left: `${left(group.column)}%`, top: top(Math.min(...group.nodes.map(({ row }) => row))) - 25 }}
                >
                  {project && i > 0 && <ArrowDown size={14} aria-hidden className="text-accent lg:hidden" />}
                  <span className="font-mono tracking-normal text-muted">{group.title}</span>
                </h3>,
                ...group.nodes.map((node) => (
                  <div
                    key={node.name}
                    className={`arch-place lg:absolute lg:w-(--node) ${hidden}`}
                    style={{ left: `${left(node.column ?? group.column)}%`, top: top(node.row), animationDelay: `calc(var(--motion-stagger) * ${(node.column ?? group.column) * 2})` }}
                  >
                    <TechnologyNode
                      node={node}
                      main={!project}
                      selected={selected === node.name}
                      state={!names ? "" : names.has(node.name) ? "lit" : "dim"}
                      onPointerEnter={(e) => e.pointerType !== "touch" && setPreview(node.name)}
                      onPointerLeave={() => setPreview(null)}
                      onFocus={(e) => e.currentTarget.matches(":focus-visible") && setPreview(node.name)}
                      onBlur={() => setPreview(null)}
                      onClick={() => toggle(node.name)}
                    />
                  </div>
                )),
                // On small screens the explanation opens right below the layer.
                selectedNode && !hidden && group.nodes.some(({ name }) => name === selected) && (
                  <div key="details" className="col-span-full border-b border-line-strong py-4 lg:hidden">
                    {technology || <PartDetails node={selectedNode} />}
                  </div>
                ),
              ];
            })}
          </div>
        </div>

        <aside
          aria-label="Details"
          aria-live="polite"
          className={`min-w-0 lg:border-l lg:border-line-strong lg:pl-6 ${project ? "max-lg:order-first" : "max-lg:hidden"}`}
        >
          {projectDiagram ? (
            <ProjectDetails key={project} diagram={projectDiagram}>
              {selectedNode && (
                <div className="mt-2 max-lg:hidden">
                  <PartDetails key={selected} node={selectedNode} />
                </div>
              )}
            </ProjectDetails>
          ) : (
            technology || <StackIntro />
          )}
        </aside>
      </div>
    </div>
  );
}
