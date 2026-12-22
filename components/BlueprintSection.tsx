import { SectionHeader } from "./SectionHeader";
import { SheetReferences } from "./SheetReferences";

type Props = {
  id: string;
  label: string;
  title: string;
  references: [string, string, string, string];
  children: React.ReactNode;
};

// One sheet of the blueprint: grid, corner references, header and content.
export function BlueprintSection({ id, label, title, references, children }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="blueprint blueprint-tall relative isolate border-t border-line">
      <SheetReferences labels={references} />
      <div className="shell py-14 sm:py-20">
        <SectionHeader id={`${id}-title`} label={label} title={title} />
        {children}
      </div>
    </section>
  );
}
