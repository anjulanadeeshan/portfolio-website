import type { DrawnLink } from "@/lib/connections";

type Props = { links: DrawnLink[]; lit: Set<string> | null; idleDots: boolean };

// The lines of the diagram. Moving dots appear on highlighted lines, and slowly on a project's requests.
export function ArchitectureConnections({ links, lit, idleDots }: Props) {
  return links.map(({ id, kind, d, end, label }, i) => {
    const on = lit?.has(id);
    const dots = on || (!lit && idleDots && kind === "request");
    return (
      <g key={id}>
        <g className={`arch-link is-${kind} ${on ? "is-lit" : lit ? "is-dim" : ""}`}>
          <path d={d} pathLength={kind === "request" || kind === "foundation" ? 1 : undefined} className="arch-line" />
          <path d={end} className="arch-end" />
          {label && <text x={label.x} y={label.y} textAnchor="middle" className="arch-text">{label.text}</text>}
        </g>
        {dots && (
          <g
            key={on ? "lit" : "idle"}
            className={`arch-dots ${on ? "is-lit" : ""}`}
            style={on ? undefined : { animationDelay: `calc(var(--motion-flow) * ${(i % 4) / 5})` }}
          >
            <path d={d} pathLength={1} strokeWidth={9} strokeOpacity={0.25} />
            <path d={d} pathLength={1} strokeWidth={4} />
          </g>
        )}
      </g>
    );
  });
}
