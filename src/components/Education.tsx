import { education } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="education"
      ref={ref}
      className={`reveal py-20 ${visible ? "animate" : ""}`}
    >
      <SectionHeading number="04" title="Education" />

      <div className="space-y-10">
        {education.map((entry) => (
          <div key={entry.title} className="grid gap-2 md:grid-cols-4 md:gap-8">
            <div className="md:col-span-1">
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                {entry.period}
              </p>
            </div>
            <div className="md:col-span-3">
              <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-white">
                {entry.title}
              </h3>
              <p className="mt-0.5 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                {entry.institutionUrl ? (
                  <a
                    href={entry.institutionUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    {entry.institution}
                  </a>
                ) : (
                  entry.institution
                )}
              </p>
              <div className="mt-3 space-y-1.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {entry.detailLines.map((line, index) => (
                  <p key={index} dangerouslySetInnerHTML={{ __html: line }} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
