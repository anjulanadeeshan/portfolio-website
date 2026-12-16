import { site } from "@/content/site";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role}`;

export default function Image() {
  return ogImage(site.role, "React · Next.js · Node.js · Laravel");
}
