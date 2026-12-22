import Image from "next/image";
import type { Project } from "@/content/projects";

type Shot = Project["images"][number];

// How much taller than its frame a picture is, in frame widths. Less than one percent does not count.
const extra = (image: Shot, frame: number) => image.height / image.width - 1 / frame;
const scrolls = (image: Shot, frame: number) => extra(image, frame) * frame > 0.01;

type Props = { image: Shot; frame: number; sizes: string; crop?: boolean; eager?: boolean };

// A picture in a fixed frame. One that is taller scrolls slowly to its end while the card around it (.shot-trigger)
// is hovered or focused. Wider ones are shown whole, or cropped to fill the frame.
export function Screenshot({ image, frame, sizes, crop, eager }: Props) {
  const tall = scrolls(image, frame);
  const fills = crop || Math.abs(image.width / image.height - frame) < 0.1;
  const common = { src: image.src, alt: image.alt, sizes, draggable: false, loading: eager ? "eager" : "lazy" } as const;
  return (
    <div className="shot relative overflow-hidden border-b border-line bg-bg-alt" style={{ aspectRatio: frame }}>
      {tall ? (
        <Image {...common} alt={image.alt} width={image.width} height={image.height} className="shot-tall" style={{ "--scroll-time": `${Math.max(1, extra(image, frame) * 12)}s` } as React.CSSProperties} />
      ) : (
        <Image {...common} alt={image.alt} fill className={fills ? "object-cover object-top" : "object-contain"} />
      )}
    </div>
  );
}
