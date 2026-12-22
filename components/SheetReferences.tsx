const corners = ["top-3 left-4", "top-3 right-4", "bottom-3 left-4", "bottom-3 right-4"];

// References in the corners of the grid, like the border of an engineering drawing.
export function SheetReferences({ labels }: { labels: [string, string, string, string] }) {
  return corners.map((position, i) => (
    <span key={position} aria-hidden className={`absolute hidden font-mono text-[0.6875rem] text-muted lg:block ${position}`}>{labels[i]}</span>
  ));
}
