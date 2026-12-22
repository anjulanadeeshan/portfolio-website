import { sections } from "@/lib/sections";

// /contact and the like are the home page, opened at that section. SectionLinks does the scrolling.
export { default, metadata } from "../page";

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}
