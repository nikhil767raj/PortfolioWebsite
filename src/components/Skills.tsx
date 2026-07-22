import { skills } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="skills"
      ref={ref}
      className={`reveal py-20 ${visible ? "animate" : ""}`}
    >
      <SectionHeading number="02" title="Skills" />

      <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
        {skills.map((skill) => (
          <div key={skill.title}>
            <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
              {skill.title}
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {skill.description.split(", ").map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-zinc-200 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
