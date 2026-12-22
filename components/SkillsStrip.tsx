import { mainTools, skills } from "@/content/skills";
import { TechIcon, TechIconCopy } from "./TechIcon";

const all = [...mainTools, ...skills.flatMap(({ items }) => items)];

// Every skill on one line, moving right to left. The list is there twice so the loop has no seam; the copy is
// hidden from screen readers. With reduced motion there is one still list that scrolls by hand.
export function SkillsStrip() {
  return (
    <div role="region" aria-label="Skills" tabIndex={0} className="skills-strip border-t border-line bg-bg -outline-offset-2">
      <div className="skills-fade">
        <div className="skills-track">
          {[TechIcon, TechIconCopy].map((Icon, copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex shrink-0">
              {all.map((name) => (
                <li key={name} className="flex items-center gap-2.5 px-5 py-5 font-heading whitespace-nowrap sm:px-7">
                  <span className="text-muted"><Icon name={name} size={20} withId /></span>
                  {name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </div>
  );
}
