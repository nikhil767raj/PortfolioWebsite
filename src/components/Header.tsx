import { contactInfo } from "../data/portfolio";
import { LinkedInIcon, MailIcon, PhoneIcon } from "./icons";

export function Header() {
  return (
    <header className="flex min-h-[85vh] flex-col justify-center py-24">
      <p className="mb-5 font-display text-sm font-medium text-indigo-500 dark:text-indigo-400">
        Hi, I'm
      </p>
      <h1 className="font-display text-5xl font-bold tracking-tight text-zinc-900 sm:text-6xl md:text-7xl dark:text-white">
        Nikhil Raj
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-600 sm:text-xl dark:text-zinc-400">
        <span className="font-semibold text-zinc-900 dark:text-white">
          Senior Front-End Engineer
        </span>{" "}
        focused on building scalable front-end applications, owning the full
        slice from UX to CI/CD.
      </p>

      <div className="mt-10 flex items-center gap-3">
        <a
          href={contactInfo.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400"
        >
          <LinkedInIcon className="h-5 w-5" />
        </a>
        <a
          href={`mailto:${contactInfo.email}`}
          aria-label="Email"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400"
        >
          <MailIcon className="h-5 w-5" />
        </a>
        <a
          href={`tel:${contactInfo.phone}`}
          aria-label="Phone"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-indigo-500/50 dark:hover:text-indigo-400"
        >
          <PhoneIcon className="h-5 w-5" />
        </a>
      </div>
    </header>
  );
}
