import {
  siDocker, siExpress, siFigma, siGit, siGithubactions, siHtml5, siJavascript, siLaravel, siLinux, siMongodb,
  siMysql, siNestjs, siNetlify, siNextdotjs, siNodedotjs, siPhp, siPostgresql, siPrisma, siReact, siTailwindcss,
  siTypescript, siVercel,
} from "simple-icons";

const icons: Record<string, { path: string }> = {
  TypeScript: siTypescript, React: siReact, "Next.js": siNextdotjs, "Node.js": siNodedotjs, Laravel: siLaravel,
  JavaScript: siJavascript, "Tailwind CSS": siTailwindcss, "HTML / CSS": siHtml5, Express: siExpress,
  NestJS: siNestjs, PHP: siPhp, PostgreSQL: siPostgresql, MySQL: siMysql, MongoDB: siMongodb, Prisma: siPrisma,
  Docker: siDocker, "GitHub Actions": siGithubactions, Linux: siLinux, Git: siGit, Netlify: siNetlify,
  Vercel: siVercel, Figma: siFigma,
};

export function TechIcon({ name, size = 16 }: { name: string; size?: number }) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="shrink-0">
      <path d={icon.path} />
    </svg>
  );
}
