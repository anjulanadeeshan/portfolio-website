import {
  siBrevo, siCloudinary, siCss, siDocker, siExpress, siFigma, siGit, siGithubactions, siHtml5, siJavascript, siLaravel, siLinux, siMongodb,
  siMysql, siNestjs, siNetlify, siNextdotjs, siNginx, siNodedotjs, siPhp, siPostgresql, siPrisma, siReact, siTailwindcss,
  siTypescript, siVercel, siWhatsapp,
} from "simple-icons";

const icons: Record<string, { path: string }> = {
  TypeScript: siTypescript, React: siReact, "Next.js": siNextdotjs, "Node.js": siNodedotjs, Laravel: siLaravel,
  JavaScript: siJavascript, "Tailwind CSS": siTailwindcss, "HTML / CSS": siHtml5, Express: siExpress,
  NestJS: siNestjs, PHP: siPhp, PostgreSQL: siPostgresql, MySQL: siMysql, MongoDB: siMongodb, Prisma: siPrisma,
  Docker: siDocker, "GitHub Actions": siGithubactions, Linux: siLinux, Git: siGit, Netlify: siNetlify,
  Vercel: siVercel, Figma: siFigma,
  HTML: siHtml5, CSS: siCss, Cloudinary: siCloudinary, Nginx: siNginx, Brevo: siBrevo, WhatsApp: siWhatsapp,
};

type Props = { name: string; size?: number; withId?: boolean };
const idFor = (name: string) => `icon-${name.toLowerCase().replace(/\W+/g, "-")}`;

export function TechIcon({ name, size = 16, withId }: Props) {
  const icon = icons[name];
  if (!icon) return null;
  return (
    <svg id={withId ? idFor(name) : undefined} aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="shrink-0">
      <path d={icon.path} />
    </svg>
  );
}

// Repeats an icon the page already drew with `withId`, without sending its path again.
export function TechIconCopy({ name, size = 16 }: Props) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className="shrink-0">
      <use href={`#${idFor(name)}`} width={24} height={24} />
    </svg>
  );
}
