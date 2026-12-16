import { site } from "@/content/site";

type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
  pushed_at: string;
};

const headers: HeadersInit = process.env.GITHUB_TOKEN
  ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : {};
const cache = { next: { revalidate: 86400 } };

// The contribution total is only in the GraphQL API, which needs a token.
async function getContributions(): Promise<number | null> {
  if (!process.env.GITHUB_TOKEN) return null;
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers,
    body: JSON.stringify({
      query: `{ user(login: "${site.github}") { contributionsCollection { contributionCalendar { totalContributions } } } }`,
    }),
    ...cache,
  });
  if (!res.ok) return null;
  const json = await res.json();
  return json.data?.user?.contributionsCollection.contributionCalendar.totalContributions ?? null;
}

export async function getGitHubActivity() {
  try {
    const res = await fetch(
      `https://api.github.com/users/${site.github}/repos?per_page=100&sort=pushed`,
      { headers, ...cache },
    );
    if (!res.ok) return null;
    const repos = ((await res.json()) as Repo[]).filter((r) => !r.fork && r.name !== site.github);
    const counts = new Map<string, number>();
    for (const r of repos) {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    return {
      repoCount: repos.length,
      contributions: await getContributions(),
      languages: [...counts].sort((a, b) => b[1] - a[1]).slice(0, 5),
      latest: repos.slice(0, 3),
    };
  } catch {
    return null; // The page still builds if GitHub is unreachable.
  }
}
