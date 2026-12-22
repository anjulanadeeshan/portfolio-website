"use client";

import { ChevronLeft, ChevronRight, Code, ExternalLink, FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import type { Project } from "@/content/projects";

const FRAME = 16 / 10;

// Shortest signed distance from the centre, so the row has no start or end: -3 to 2 for six projects.
const distance = (i: number, index: number, count: number) => {
  const half = Math.floor(count / 2);
  return ((((i - index + half) % count) + count) % count) - half;
};

function Screenshot({ image }: { image: Project["images"][number] }) {
  // Close to the frame's shape: fill it. Otherwise show the whole picture on a plain background.
  const fills = Math.abs(image.width / image.height - FRAME) < 0.1;
  return (
    <div className="relative aspect-16/10 border-b border-line bg-bg-alt">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        draggable={false}
        sizes="(min-width: 1024px) 640px, 85vw"
        className={fills ? "object-cover object-top" : "object-contain"}
      />
    </div>
  );
}

function Details({ project }: { project: Project }) {
  const { live, repo, caseStudy } = project.links;
  return (
    <>
      <p className="text-lg leading-snug text-pretty">{project.summary}</p>
      <div className="mt-4 border-l-2 border-accent pl-3">
        <p className="font-mono text-xs text-muted">My role: {project.role}</p>
        <p className="mt-1 text-sm">{project.highlight}</p>
      </div>
      <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((name) => <li key={name} className="chip text-muted">{name}</li>)}
      </ul>
      <p className="mt-5 flex flex-wrap gap-2 [&>a]:min-h-11">
        {live && <a href={live} className="btn btn-primary"><ExternalLink size={16} aria-hidden /> Live</a>}
        {repo && <a href={repo} className="btn btn-outline"><Code size={16} aria-hidden /> Code</a>}
        {caseStudy && <Link href={`/projects/${project.slug}`} className="btn btn-outline"><FileText size={16} aria-hidden /> Case study</Link>}
      </p>
    </>
  );
}

// One project in the centre with its neighbours behind it. Every card and text block is in the page at once and
// stacked in the same place, so the height never changes between projects.
export function ProjectCarousel({ projects, heading }: { projects: Project[]; heading: React.ReactNode }) {
  const count = projects.length;
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; y: number; step: number; time: number } | null>(null);
  const dragged = useRef(false);
  const refocus = useRef(false);
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState<number | null>(null); // while dragging: how far, in cards

  const go = (to: number) => {
    // The control in use may disappear with its card, so keep keyboard focus on the new centre card.
    refocus.current = !!document.activeElement?.closest("[data-slide], [data-details]") && !!root.current?.contains(document.activeElement);
    setIndex(((to % count) + count) % count);
  };

  useEffect(() => {
    if (refocus.current) root.current?.querySelector<HTMLElement>("[data-slide='0']")?.focus({ preventScroll: true });
    refocus.current = false;
  }, [index]);

  // Arrow keys work while the carousel is in the middle of the screen, unless they are needed for typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const by = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
      const box = stage.current?.getBoundingClientRect();
      if (!by || !box || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if ((e.target as Element).closest?.("input, textarea, select, [contenteditable]")) return;
      const middle = window.innerHeight / 2;
      const inside = root.current?.contains(document.activeElement);
      if (inside || (box.top < middle && box.bottom > middle)) go(index + by);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    dragged.current = false;
    if (!e.isPrimary || e.button !== 0) return;
    const card = e.currentTarget.firstElementChild as HTMLElement;
    const step = (card.offsetWidth * parseFloat(getComputedStyle(card).getPropertyValue("--step"))) / 100;
    press.current = { x: e.clientX, y: e.clientY, step, time: e.timeStamp };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!press.current) return;
    const dx = e.clientX - press.current.x;
    if (!dragged.current) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - press.current.y)) return;
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    setDrag(Math.max(-1, Math.min(1, dx / press.current.step)));
  };
  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (press.current && dragged.current) {
      const dx = e.clientX - press.current.x;
      const flick = e.timeStamp - press.current.time < 250 && Math.abs(dx) > 30;
      if (flick || Math.abs(dx) > press.current.step * 0.2) go(index - Math.sign(dx));
    }
    press.current = null;
    setDrag(null);
  };
  const onPointerCancel = () => {
    press.current = null;
    setDrag(null);
  };

  return (
    <div ref={root} role="group" aria-roledescription="carousel" aria-label="Featured projects" className="carousel">
      <div className="shell mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 sm:mb-8">
        <div>{heading}</div>
        <div className="flex items-center gap-1 sm:gap-2">
          <button type="button" aria-label="Previous project" onClick={() => go(index - 1)} className="btn btn-outline size-11 bg-surface p-0!">
            <ChevronLeft size={20} aria-hidden />
          </button>
          <ul className="flex">
            {projects.map((project, i) => (
              <li key={project.slug}>
                <button
                  type="button"
                  aria-label={`Show ${project.title}, ${i + 1} of ${count}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className="group grid h-11 w-7 place-items-center"
                >
                  <span className="size-2 rounded-full bg-muted/50 transition-colors group-hover:bg-muted group-aria-[current=true]:bg-accent" />
                </button>
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="w-10 text-center font-mono text-xs text-muted">
            <span className="sr-only">{projects[index].title}, </span>
            {index + 1} / {count}
          </p>
          <button type="button" aria-label="Next project" onClick={() => go(index + 1)} className="btn btn-outline size-11 bg-surface p-0!">
            <ChevronRight size={20} aria-hidden />
          </button>
        </div>
      </div>

      <div data-card>
      <div
        ref={stage}
        className={`grid touch-pan-y justify-center overflow-x-clip select-none ${drag === null ? "cursor-grab" : "cursor-grabbing"}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerCancel}
        onClickCapture={(e) => dragged.current && (e.preventDefault(), e.stopPropagation())}
      >
        {projects.map((project, i) => {
          const place = distance(i, index, count);
          const at = place + (drag ?? 0);
          const near = Math.min(Math.abs(at), 1);
          return (
            <div
              key={project.slug}
              data-slide={place}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              tabIndex={-1}
              inert={Math.abs(place) > 1}
              className="carousel-slide rounded-xl bg-bg"
              style={{
                transform: `translateX(calc(${at} * var(--step))) scale(${1 - 0.18 * near})`,
                opacity: Math.max(0, Math.min(1, 2 - Math.abs(at))),
                zIndex: 10 - Math.round(Math.abs(at) * 2),
                transitionDuration: drag === null ? undefined : "0s",
              }}
            >
              <div
                className={`carousel-card card overflow-hidden ${place === 0 ? "is-active" : ""}`}
                style={{ opacity: 1 - 0.55 * near, transitionDuration: drag === null ? undefined : "0s" }}
              >
                <Screenshot image={project.images[0]} />
                {/* On the right, the centre card covers the start of the name, so it moves over by the covered part. */}
                <h3
                  id={`project-${project.slug}`}
                  className="carousel-name px-5 py-4 text-xl leading-tight font-normal sm:text-2xl"
                  style={{ "--right": Math.max(0, Math.min(1, at)), transitionDuration: drag === null ? undefined : "0s" } as React.CSSProperties}
                >
                  {project.title}
                </h3>
              </div>
              {Math.abs(place) === 1 && (
                <button type="button" aria-label={`Show ${project.title}`} onClick={() => go(i)} className="absolute inset-0 cursor-pointer rounded-xl" />
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid justify-center">
        {projects.map((project, i) => (
          <article
            key={project.slug}
            data-details
            aria-labelledby={`project-${project.slug}`}
            inert={i !== index}
            className={`carousel-details ${i === index ? "is-active" : ""}`}
          >
            <Details project={project} />
          </article>
        ))}
      </div>
      </div>
    </div>
  );
}
