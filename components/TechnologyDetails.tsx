import { ArrowUpRight, X } from "lucide-react";
import Link from "next/link";
import { getProject } from "@/content/projects";
import { projectsUsing, technologies, type DiagramNode, type ProjectDiagram } from "@/content/stack";

const label = "font-mono text-xs text-muted";
const action = "inline-flex min-h-11 items-center gap-1 font-medium text-accent hover:underline";

const CaseStudy = ({ slug, title }: { slug: string; title?: string }) => (
  <Link href={`/projects/${slug}`} className={action}>
    View {title ? `${title} ` : ""}case study <ArrowUpRight size={16} aria-hidden />
  </Link>
);

type TechnologyProps = { name: string; onSelect: (name: string) => void; onClear: () => void };

export function TechnologyDetails({ name, onSelect, onClear }: TechnologyProps) {
  const { category, use, related } = technologies[name];
  const used = projectsUsing(name);
  return (
    <div className="arch-details">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={label}>{category}</p>
          <h3 className="mt-1 text-2xl font-light">{name}</h3>
        </div>
        <button type="button" onClick={onClear} aria-label="Clear selection" className="-mt-2 -mr-2 grid size-11 cursor-pointer place-items-center rounded-md text-muted hover:text-fg">
          <X size={18} aria-hidden />
        </button>
      </div>
      <p className="mt-3 text-sm leading-relaxed">{use}</p>

      <p className={`mt-4 ${label}`}>Works with</p>
      <p className="mt-1 flex flex-wrap gap-x-4 text-sm">
        {related.map((other) => (
          <button key={other} type="button" onClick={() => onSelect(other)} className="min-h-7 cursor-pointer underline decoration-line-strong underline-offset-4 hover:text-accent">{other}</button>
        ))}
      </p>

      <p className={`mt-4 ${label}`}>Used in</p>
      {used.length > 0 ? (
        <>
          <ul className="mt-1 text-sm">
            {used.map(({ slug, title }) => (
              <li key={slug}><Link href={`/projects/${slug}`} className="inline-flex min-h-7 items-center underline decoration-line-strong underline-offset-4 hover:text-accent">{title}</Link></li>
            ))}
          </ul>
          {used.length === 1 ? (
            <CaseStudy {...used[0]} />
          ) : (
            <Link href="/projects" className={action}>Explore related projects <ArrowUpRight size={16} aria-hidden /></Link>
          )}
        </>
      ) : (
        <p className="mt-1 text-sm text-muted">Not part of a project shown here yet.</p>
      )}
    </div>
  );
}

export function StackIntro() {
  return (
    <div className="arch-details">
      <p className={label}>How to read this</p>
      <p className="mt-2 text-xl leading-snug font-light">A request travels from left to right, from the interface to the database.</p>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        Below it are the services that host the parts, and the tools I work with. The highlighted names are my main stack.
      </p>
      <p className="mt-4 text-sm leading-relaxed text-muted">Select a technology to see how I use it and where.</p>
    </div>
  );
}

// What a part of a project does. Technologies fall back to how I use them in general.
export function PartDetails({ node }: { node: DiagramNode }) {
  return (
    <div className="arch-details border-l-2 border-accent pl-3 text-sm">
      <p className="font-medium">{node.name}{node.note && <span className="font-normal text-muted"> · {node.note}</span>}</p>
      <p className="mt-1 leading-relaxed text-muted">{node.about ?? technologies[node.name]?.use}</p>
    </div>
  );
}

export function ProjectDetails({ diagram, children }: { diagram: ProjectDiagram; children?: React.ReactNode }) {
  const project = getProject(diagram.slug)!;
  return (
    <div className="arch-details">
      <p className={label}>{project.role}</p>
      <h3 className="mt-1 text-2xl font-light">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed">{diagram.description ?? project.summary}</p>
      <dl className="mt-4 space-y-2.5">
        {diagram.facts.map(([name, value]) => (
          <div key={name}>
            <dt className={label}>{name}</dt>
            <dd className="mt-0.5 text-sm leading-snug">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-2"><CaseStudy slug={diagram.slug} /></div>
      {children}
    </div>
  );
}
