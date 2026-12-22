import { Words } from "./LineReveal";

type Props = { id: string; label: string; title: string };

// Blue mono label and large light headline. Inside a LineReveal, so every section heading enters the same way.
export function SectionTitle({ id, label, title }: Props) {
  return (
    <>
      <p data-word className="font-mono text-sm tracking-wide text-accent">{label}</p>
      <h2 id={id} className="mt-3 text-3xl font-light sm:text-5xl"><Words>{title}</Words></h2>
    </>
  );
}
