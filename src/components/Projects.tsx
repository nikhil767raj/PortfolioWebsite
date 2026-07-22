import { projects } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import { ArrowUpRightIcon } from "./icons";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="projects"
      ref={ref}
      className={`reveal py-20 ${visible ? "animate" : ""}`}
    >
      <SectionHeading number="05" title="Projects" />

      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="group rounded-xl border border-zinc-200 p-6 transition-colors hover:border-indigo-300 dark:border-zinc-800 dark:hover:border-indigo-500/50"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">
                {project.title}
              </h3>
              <ArrowUpRightIcon className="h-5 w-5 flex-none text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-500" />
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
