import { LineReveal } from "./LineReveal";
import { SectionTitle } from "./SectionTitle";

export function SectionHeader(props: React.ComponentProps<typeof SectionTitle>) {
  return (
    <LineReveal>
      <SectionTitle {...props} />
    </LineReveal>
  );
}
