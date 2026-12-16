import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const studies = projects.filter((p) => p.links.caseStudy).map((p) => `/projects/${p.slug}`);
  return ["", "/projects", "/cv", ...studies].map((path) => ({ url: `${site.url}${path}` }));
}
