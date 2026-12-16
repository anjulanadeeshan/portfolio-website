"use client";

import { track } from "@vercel/analytics";
import { Download } from "lucide-react";
import { hasCv, site } from "@/content/site";

type Props = {
  placement: string;
  variant?: "primary" | "outline";
};

export function DownloadCvButton({ placement, variant = "primary" }: Props) {
  if (!hasCv) return null;
  return (
      <a
        href={site.cv.path}
        download={site.cv.fileName}
        onClick={() => track("cv_download", { placement })}
        className={`btn ${variant === "primary" ? "btn-primary" : "btn-outline"}`}
      >
        <Download size={16} aria-hidden />
        Download CV
      </a>
  );
}
