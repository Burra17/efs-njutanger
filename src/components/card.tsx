import type { ReactNode } from "react";

type CardProps = {
  // white: event cards. linen: activity cards on a white section.
  tone?: "white" | "linen";
  as?: "article" | "div";
  className?: string;
  children: ReactNode;
};

const tones = {
  white:
    "border-stone-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md sm:p-7",
  linen:
    "border-stone-200/80 bg-linen p-8 transition-colors hover:border-forest/30",
};

export function Card({
  tone = "white",
  as: Tag = "div",
  className = "",
  children,
}: CardProps) {
  return (
    <Tag className={`rounded-2xl border ${tones[tone]} ${className}`}>
      {children}
    </Tag>
  );
}
