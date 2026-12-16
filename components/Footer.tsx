import { site } from "@/content/site";

export function Footer() {
  const updated = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className="shell flex flex-wrap justify-between gap-3">
        <p>
          © {new Date().getFullYear()} {site.name}. Last updated {updated}.
        </p>
        <p className="flex gap-4">
          <a className="hover:text-fg" href={`https://github.com/${site.github}`}>GitHub</a>
          {site.linkedin && <a className="hover:text-fg" href={site.linkedin}>LinkedIn</a>}
          <a className="hover:text-fg" href={`mailto:${site.email}`}>Email</a>
        </p>
      </div>
    </footer>
  );
}
