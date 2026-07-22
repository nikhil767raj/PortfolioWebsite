import { aboutParagraphs, stats } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`reveal py-20 ${visible ? "animate" : ""}`}
    >
      <SectionHeading number="01" title="About" />

      <div className="grid gap-12 md:grid-cols-5">
        <div className="space-y-4 text-zinc-600 leading-relaxed md:col-span-3 dark:text-zinc-400">
          {aboutParagraphs.map((paragraph, index) => (
            <p key={index} dangerouslySetInnerHTML={{ __html: paragraph }} />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6 md:col-span-2 md:content-start">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800"
            >
              <p className="font-display text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
