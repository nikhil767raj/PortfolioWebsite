interface SectionHeadingProps {
  number: string;
  title: string;
}

export function SectionHeading({ number, title }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex items-baseline gap-4">
      <span className="font-display text-sm font-semibold text-indigo-500 dark:text-indigo-400">
        {number}
      </span>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-900 dark:text-white">
        {title}
      </h2>
      <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
    </div>
  );
}
