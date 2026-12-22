import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { getGitHubActivity } from "@/lib/github";
import { BlueprintSection } from "../BlueprintSection";
import { ContributionHeatmap } from "../ContributionHeatmap";
import { CountUp } from "../CountUp";
import { NodeBox } from "../NodeBox";
import { RowReveal } from "../RowReveal";

// Cuts at a word boundary so a description never ends mid-word.
function shorten(text: string, max = 90) {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max)).replace(/[,.;:]+$/, "") + "…";
}

export async function GitHub() {
  const data = await getGitHubActivity();
  if (!data) return null;
  const { contributions, repoCount, languages, latest } = data;
  return (
    <BlueprintSection id="github" label="GitHub" title="What I'm shipping." references={["AA1", "AA8", "AC1", "AC8"]}>
      <div className={`mt-8 grid gap-x-14 gap-y-10 ${contributions ? "lg:grid-cols-[minmax(0,39.75rem)_1fr]" : ""}`}>
        {contributions && <ContributionHeatmap {...contributions} />}
        <div>
          <p className="text-xl font-light"><CountUp value={repoCount} /> public repositories</p>
          <h3 className="mt-5 text-xs tracking-normal text-muted"><span className="font-mono">Top languages, by repository</span></h3>
          <ul className={`mt-2 border-t border-(--wire) text-sm ${contributions ? "" : "sm:grid sm:grid-cols-5"}`}>
            {languages.map(([language, count]) => (
              <li key={language} className="flex justify-between gap-3 border-b border-(--wire) py-1.5 sm:pr-3">
                {language} <span className="font-mono text-xs text-muted">{count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <RowReveal>
      <h3 data-row className="mt-10 text-xs tracking-normal text-muted"><span className="font-mono">Recently updated</span></h3>
      <ul className="mt-3 grid gap-3 md:grid-cols-3">
        {latest.map((r) => (
          <li key={r.name} data-row>
            <NodeBox className="card-hover flex h-full flex-col p-4">
              <a href={r.html_url} className="inline-flex min-h-6 items-center font-mono text-sm wrap-anywhere text-accent hover:underline">{r.name}</a>
              <p className="mt-2 mb-3 text-sm text-muted">{shorten(r.description ?? "No description")}</p>
              <p className="mt-auto font-mono text-xs text-muted">{r.language}</p>
            </NodeBox>
          </li>
        ))}
      </ul>
      <p data-row className="mt-6">
        <a href={`https://github.com/${site.github}`} className="btn btn-outline min-h-11 bg-surface">View GitHub profile <ArrowUpRight size={16} aria-hidden /></a>
      </p>
      </RowReveal>
    </BlueprintSection>
  );
}
