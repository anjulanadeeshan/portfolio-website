import { site } from "@/content/site";
import { getGitHubActivity } from "@/lib/github";
import { Section } from "../Section";

// Cuts at a word boundary so a description never ends mid-word.
function shorten(text: string, max = 90) {
  if (text.length <= max) return text;
  return text.slice(0, text.lastIndexOf(" ", max)).replace(/[,.;:]+$/, "") + "…";
}

export async function GitHub() {
  const data = await getGitHubActivity();
  if (!data) return null;
  return (
    <Section id="github" label="github" title="GitHub activity">
      <p className="font-heading text-lg">
        {data.contributions !== null && `${data.contributions} contributions in the last year · `}
        {data.repoCount} public repositories
      </p>
      <p className="mt-2 text-sm text-muted">
        Most used languages, by repository: {data.languages.map(([l, n]) => `${l} (${n})`).join(", ")}
      </p>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {data.latest.map((r) => (
          <li key={r.name} className="card p-5 transition hover:border-accent motion-safe:hover:-translate-y-1">
            <a href={r.html_url} className="font-semibold text-accent">{r.name}</a>
            <p className="mt-2 text-sm text-muted">{shorten(r.description ?? "No description")}</p>
            <p className="mt-3 font-mono text-xs text-muted">{r.language}</p>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <a href={`https://github.com/${site.github}`} className="btn btn-outline">View GitHub profile</a>
      </p>
    </Section>
  );
}
