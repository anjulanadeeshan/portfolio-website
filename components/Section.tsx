import { Reveal } from "./Reveal";

type Props = { id: string; label: string; title: string; alt?: boolean; children: React.ReactNode };

export function Section({ id, label, title, alt, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={alt ? "border-y border-line bg-bg-alt" : ""}>
      <div className="shell py-12 sm:py-16">
        <Reveal>
          <p className="font-mono text-sm text-cyan">{`// ${label}`}</p>
          <h2 id={`${id}-title`} className="mt-1 mb-8 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
