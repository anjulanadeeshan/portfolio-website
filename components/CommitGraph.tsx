import { experience, type Branch } from "@/content/experience";
import { CommitHistory } from "./CommitHistory";
import { NodeBox } from "./NodeBox";

const NODE_Y = 30; // px from the top of a row to its node
const laneX = (lane: number) => 8 + lane * 32;

// The oldest branch is the main line on the left; the others follow in the order they started.
const lanes = [...new Set(experience.map(({ branch }) => branch).reverse())];
const last = experience.length - 1;

const line: Record<Branch, string> = {
  Leadership: "border-accent",
  Projects: "border-(--wire-strong)",
  Education: "border-dashed border-muted",
};

// The pieces of every branch that cross one row. Small screens keep only the main line.
function Lines({ row }: { row: number }) {
  return lanes.map((branch, lane) => {
    const left = laneX(lane);
    if (lane === 0) {
      return (
        <span key={branch} className={`absolute border-l ${line[branch]}`} style={{ left, top: 0, bottom: row === last ? `calc(100% - ${NODE_Y}px)` : 0 }} />
      );
    }
    const rows = experience.flatMap((entry, i) => (entry.branch === branch ? [i] : []));
    const newest = rows[0];
    const oldest = rows[rows.length - 1];
    if (row < newest || row > oldest) return null;
    return (
      <span key={branch} className="max-md:hidden">
        {row > newest && <span className={`absolute top-0 border-l ${line[branch]}`} style={{ left, height: NODE_Y }} />}
        {row < oldest && <span className={`absolute bottom-0 border-l ${line[branch]}`} style={{ left, top: NODE_Y }} />}
        {row === oldest && (
          // Where the branch left the main line.
          <span
            className={`absolute bottom-2 rounded-br-lg border-r border-b ${line[branch]}`}
            style={{ left: laneX(0), width: left - laneX(0) + 1, top: NODE_Y }}
          />
        )}
      </span>
    );
  });
}

export function CommitGraph() {
  return (
    <>
      <ul aria-label="Branches" className="mt-6 mb-8 hidden flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted md:flex">
        {[...lanes].reverse().map((branch) => (
          <li key={branch} className="flex items-center gap-2">
            <span aria-hidden className={`w-7 border-t ${line[branch]}`} />
            {branch}
          </li>
        ))}
      </ul>
      <CommitHistory>
        {experience.map(({ title, place, period, description, branch, current }, row) => {
          const lane = lanes.indexOf(branch);
          return (
            <li key={title + place} className="grid grid-cols-[1.75rem_1fr] md:grid-cols-[9.5rem_6rem_1fr]">
              <p className="hidden pt-5.5 font-mono text-xs text-muted md:block">{period}</p>
              <div aria-hidden className="commit-lanes relative" style={{ "--x": `${laneX(lane)}px`, "--age": last - row } as React.CSSProperties}>
                <Lines row={row} />
                <span className="commit-stem" style={{ top: NODE_Y }} />
                <span className={`commit-node ${current ? "is-current" : ""}`} style={{ top: NODE_Y }} />
              </div>
              <div className="pb-5">
                <NodeBox strong={current} className="card-hover p-4 sm:px-5">
                  <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-muted">
                    <span>{branch}</span>
                    <span className="md:hidden">{period}</span>
                    {current && <span className="text-green">Current</span>}
                  </p>
                  <h3 className="mt-1.5 text-lg font-medium">{title}</h3>
                  <p className="text-sm font-medium">{place}</p>
                  <p className="mt-1.5 text-sm text-muted">{description}</p>
                </NodeBox>
              </div>
            </li>
          );
        })}
      </CommitHistory>
    </>
  );
}
