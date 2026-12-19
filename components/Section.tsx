import { Reveal } from "./Reveal";

type Props = { id: string; label: string; title: string; alt?: boolean; children: React.ReactNode };

export function Section({ id, label, title, alt, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={alt ? "border-y border-line bg-bg-alt" : ""}>
      <div className="shell py-14 sm:py-20">
        <Reveal>
          <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-muted uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-[var(--trace-blue)]" />
            {label}
          </p>
          <h2 id={`${id}-title`} className="mt-3 mb-10 text-3xl font-light sm:text-5xl">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
