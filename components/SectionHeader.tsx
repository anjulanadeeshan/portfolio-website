import { LineReveal, Words } from "./LineReveal";

type Props = { id: string; label: string; title: string };

// Blue mono label and large light headline, the same as in About and Tech stack.
export function SectionHeader({ id, label, title }: Props) {
  return (
    <LineReveal>
      <p className="font-mono text-sm tracking-wide text-accent">{label}</p>
      <h2 id={id} className="mt-3 text-3xl font-light sm:text-5xl"><Words>{title}</Words></h2>
    </LineReveal>
  );
}
