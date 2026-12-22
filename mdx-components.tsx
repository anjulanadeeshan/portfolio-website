import type { MDXComponents } from "mdx/types";
import { LineReveal } from "@/components/LineReveal";

export function useMDXComponents(): MDXComponents {
  return {
    h2: (props) => <LineReveal><h2 data-word className="mt-10 mb-3 text-2xl font-normal" {...props} /></LineReveal>,
    p: (props) => <p className="my-3 leading-7 text-muted" {...props} />,
    ul: (props) => <ul className="my-3 list-disc space-y-1 pl-5 text-muted" {...props} />,
    strong: (props) => <strong className="font-semibold text-fg" {...props} />,
  };
}
