import type { Metadata } from "next";
import { DownloadCvButton } from "@/components/DownloadCvButton";
import { hasCv, site } from "@/content/site";

export const metadata: Metadata = {
  title: "CV",
  description: `CV of ${site.name}, ${site.role}.`,
  alternates: { canonical: "/cv" },
};

export default function CvPage() {
  return (
    <div className="shell py-14">
      <h1 className="enter mb-8 text-4xl font-light sm:text-5xl">CV</h1>
      {hasCv ? (
        <>
          <div className="enter mb-6 flex flex-wrap items-start gap-3" style={{ "--i": 1 } as React.CSSProperties}>
            <DownloadCvButton placement="cv-page" />
            <a href={site.cv.path} target="_blank" rel="noopener" className="btn btn-outline">Open in new tab</a>
          </div>
          {/* Inline PDFs render poorly on phones, so desktop only. */}
          <iframe src={site.cv.path} title={`CV of ${site.name}`} className="card hidden h-[80vh] w-full md:block" />
        </>
      ) : (
        <p className="text-muted">
          The CV is not online yet. <a href={`mailto:${site.email}`} className="text-accent">Email me</a> for a copy.
        </p>
      )}
    </div>
  );
}
