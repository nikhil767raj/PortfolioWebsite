import { levelingUpSkills, upcomingProjects } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import { SectionHeading } from "./SectionHeading";

export function BuildingNext() {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="building-next"
      ref={ref}
      className={`reveal py-20 ${visible ? "animate" : ""}`}
    >
      <SectionHeading number="06" title="Currently Building" />
      <p className="-mt-6 mb-10 max-w-2xl text-sm text-zinc-500 dark:text-zinc-400">
        In progress right now, in parallel — skills I'm actively deepening
        and projects underway. Not yet shipped, so you won't find live links
        here yet; they'll move up to Projects as each one ships.
      </p>

      <div className="grid gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
            Leveling up in
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {levelingUpSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-dashed border-zinc-300 px-3 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-400"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <h3 className="font-display text-sm font-semibold text-zinc-900 dark:text-white">
            In progress
          </h3>
          <ul className="mt-3 space-y-4">
            {upcomingProjects.map((project) => (
              <li
                key={project.title}
                className="border-l-2 border-dashed border-zinc-300 pl-4 dark:border-zinc-700"
              >
                <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                  {project.title}
                </p>
                <p className="mt-0.5 text-sm text-zinc-500 dark:text-zinc-400">
                  {project.description}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
