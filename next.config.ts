import { existsSync } from "node:fs";
import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const CV_FILE = "/cv/Anjula-Nadeeshan-CV.pdf";

const nextConfig: NextConfig = {
  // Puts the small stylesheet in the HTML so it does not delay the first paint.
  experimental: { inlineCss: true },
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  // The CV buttons appear as soon as the PDF exists; no code change needed.
  env: { NEXT_PUBLIC_HAS_CV: String(existsSync(`public${CV_FILE}`)) },
  async redirects() {
    return [{ source: "/cv.pdf", destination: CV_FILE, permanent: false }];
  },
};

export default createMDX({})(nextConfig);
