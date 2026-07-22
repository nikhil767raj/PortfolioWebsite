import { contactInfo } from "../data/portfolio";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import { CalendarIcon, PhoneIcon } from "./icons";

export function Connect() {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`reveal flex flex-col rounded-xl border border-zinc-200 p-8 dark:border-zinc-800 ${visible ? "animate" : ""}`}
    >
      <h2 className="font-display text-xl font-semibold text-zinc-900 dark:text-white">
        Let's Connect
      </h2>
      <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
        Prefer to talk it through? Grab a slot or reach out directly.
      </p>

      <a
        href={contactInfo.calendly}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
      >
        <CalendarIcon className="h-4 w-4" />
        Schedule a Meeting
      </a>

      <div className="mt-8 flex flex-1 flex-col justify-end border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
          Instant Connect
        </p>
        <a
          href={`tel:${contactInfo.phone}`}
          className="mt-2 flex items-center gap-2 text-lg font-semibold text-zinc-900 transition-colors hover:text-indigo-600 dark:text-white dark:hover:text-indigo-400"
        >
          <PhoneIcon className="h-5 w-5 text-indigo-500" />
          {contactInfo.phoneDisplay}
        </a>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          Available 9 AM – 9 PM IST
        </p>
      </div>
    </section>
  );
}
