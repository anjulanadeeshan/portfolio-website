import { BlueprintSection } from "../BlueprintSection";
import { CommitGraph } from "../CommitGraph";

export function Experience() {
  return (
    <BlueprintSection id="experience" label="Experience" title="Where I've worked." references={["U1", "U8", "W1", "W8"]}>
      <CommitGraph />
    </BlueprintSection>
  );
}
