import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
  // start: left-aligned, intro below. center: centred block.
  // split: intro beside the heading from md, as in the calendar section.
  align?: "start" | "center" | "split";
  className?: string;
};

const layouts = {
  start: { wrapper: "", intro: "mt-6 max-w-2xl space-y-4 leading-relaxed" },
  center: {
    wrapper: "mx-auto max-w-2xl text-center",
    intro: "mt-4 leading-relaxed",
  },
  split: {
    wrapper: "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
    intro: "max-w-md",
  },
};

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "start",
  className = "",
}: SectionHeadingProps) {
  const layout = layouts[align];
  return (
    <div className={`${layout.wrapper} ${className}`}>
      <div>
        <p className="mb-2 text-sm font-semibold tracking-widest text-ochre-text uppercase">
          {eyebrow}
        </p>
        <h2 className="font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
          {title}
        </h2>
      </div>
      {intro && (
        <div className={`text-base text-stone-600 ${layout.intro}`}>
          {intro}
        </div>
      )}
    </div>
  );
}
