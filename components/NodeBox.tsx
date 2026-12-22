type Props = { strong?: boolean; className?: string; children: React.ReactNode };

// A box in a blueprint diagram. Key boxes get a brighter border.
export function NodeBox({ strong, className = "", children }: Props) {
  return <div className={`node-box ${strong ? "is-strong" : ""} ${className}`}>{children}</div>;
}
