import { certificates } from "@/content/certificates";
import { BlueprintSection } from "../BlueprintSection";
import { CertificateLedger } from "../CertificateLedger";

export function Certificates() {
  if (certificates.length === 0) return null;
  return (
    <BlueprintSection id="certificates" label="Certificates" title="What I've earned." references={["X1", "X8", "Y1", "Y8"]}>
      <CertificateLedger certificates={certificates} />
    </BlueprintSection>
  );
}
