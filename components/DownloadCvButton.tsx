"use client";

import { track } from "@vercel/analytics";
import { Download } from "lucide-react";
import { hasCv, site } from "@/content/site";

const styles = {
  primary: "btn btn-primary",
  outline: "btn btn-outline",
  text: "inline-flex min-h-11 items-center gap-2 text-sm font-medium underline decoration-line-strong underline-offset-4 hover:decoration-current",
};

type Props = {
  placement: string;
  variant?: keyof typeof styles;
};

export function DownloadCvButton({ placement, variant = "primary" }: Props) {
  if (!hasCv) return null;
  return (
      <a
        href={site.cv.path}
        download={site.cv.fileName}
        onClick={() => track("cv_download", { placement })}
        className={styles[variant]}
      >
        <Download size={16} aria-hidden />
        Download CV
      </a>
  );
}
