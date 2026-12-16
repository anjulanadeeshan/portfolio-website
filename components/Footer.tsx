import { site } from "@/content/site";

const sections = ["About", "Stack", "Projects", "Experience", "Contact"];

export function Footer() {
  const updated = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const link = "hover:text-fg";
  return (
    <footer className="border-t border-line text-sm text-muted">
      <div className="shell grid gap-8 py-10 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="text-base font-semibold text-fg">{site.name}</p>
          <p className="mt-1">{site.role} · {site.location}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {sections.map((s) => (
              <li key={s}>
                <a className={link} href={`/#${s.toLowerCase()}`}>{s}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="shell flex flex-wrap justify-between gap-3 border-t border-line py-5">
        <p>
          © {new Date().getFullYear()} {site.name}. Last updated {updated}.
        </p>
        <p className="flex gap-4">
          <a className={link} href={`https://github.com/${site.github}`}>GitHub</a>
          {site.linkedin && <a className={link} href={site.linkedin}>LinkedIn</a>}
          <a className={link} href={`mailto:${site.email}`}>Email</a>
        </p>
      </div>
    </footer>
  );
}
