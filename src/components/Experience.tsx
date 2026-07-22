import { experience } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="experience"
      ref={ref}
      className={`reveal py-20 ${visible ? "animate" : ""}`}
    >
      <SectionHeading number="03" title="Experience" />

      <div className="space-y-12">
        {experience.map((entry) => (
          <div
            key={`${entry.company}-${entry.role}`}
            className="grid gap-2 md:grid-cols-4 md:gap-8"
          >
            <div className="md:col-span-1">
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {entry.period}
              </p>
            </div>
            <div className="md:col-span-3">
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">
                {entry.role}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                {entry.companyUrl ? (
                  <a
                    href={entry.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    {entry.company}
                  </a>
                ) : (
                  entry.company
                )}
              </p>
              <ul className="mt-4 space-y-2.5 text-zinc-600 dark:text-zinc-400">
                {entry.bullets.map((bullet, index) => (
                  <li key={index} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-2 h-1 w-1 flex-none rounded-full bg-zinc-400 dark:bg-zinc-600" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
