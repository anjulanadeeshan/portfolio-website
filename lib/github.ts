import "server-only";
import { site } from "@/content/site";

type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  fork: boolean;
};

export type Day = { date: string; count: number; level: number }; // level 0 to 4
export type Contributions = { total: number; days: Day[] };

const cache = { next: { revalidate: 6 * 60 * 60 } };
const token = process.env.GITHUB_TOKEN;
const levels = ["NONE", "FIRST_QUARTILE", "SECOND_QUARTILE", "THIRD_QUARTILE", "FOURTH_QUARTILE"];

type Calendar = {
  totalContributions: number;
  weeks: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }[];
};

// Contributions per day are only in the GraphQL API, which needs a token. Without one, or if the request
// fails, there is no heatmap.
async function getContributions(): Promise<Contributions | null> {
  if (!token) return null;
  try {
    const res = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        query: `query ($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar {
          totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`,
        variables: { login: site.github },
      }),
      ...cache,
    });
    if (!res.ok) return null;
    const calendar: Calendar | undefined = (await res.json()).data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar?.weeks.length) return null;
    return {
      total: calendar.totalContributions,
      days: calendar.weeks.flatMap(({ contributionDays }) =>
        contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: Math.max(0, levels.indexOf(d.contributionLevel)) })),
      ),
    };
  } catch {
    return null;
  }
}

async function getRepos(): Promise<Repo[] | null> {
  const url = `https://api.github.com/users/${site.github}/repos?per_page=100&sort=pushed`;
  let res = await fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {}, ...cache });
  // Public repositories need no token, so an expired one should not hide them.
  if (res.status === 401) res = await fetch(url, cache);
  return res.ok ? res.json() : null;
}

export async function getGitHubActivity() {
  try {
    const [all, contributions] = await Promise.all([getRepos(), getContributions()]);
    if (!all) return null;
    const repos = all.filter((r) => !r.fork && r.name !== site.github);
    const counts = new Map<string, number>();
    for (const r of repos) {
      if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
    }
    return {
      repoCount: repos.length,
      contributions,
      languages: [...counts].sort((a, b) => b[1] - a[1]).slice(0, 5),
      latest: repos.slice(0, 3),
    };
  } catch {
    return null; // The page still builds if GitHub is unreachable.
  }
}
