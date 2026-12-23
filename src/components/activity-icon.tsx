import type { ReactNode } from "react";
import type { ActivityIcon as ActivityIconKey } from "@/lib/activity-icons";

// Record over the fixed icon list: a new key without a drawing fails typecheck.
const drawings: Record<ActivityIconKey, ReactNode> = {
  cross: <path d="M12 2v20M5 9h14" />,
  children: (
    <>
      <circle cx="12" cy="8" r="5" />
      <path d="M20 21a8 8 0 0 0-16 0" />
    </>
  ),
  coffee: (
    <>
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <path d="M6 2v2M10 2v2M14 2v2" />
    </>
  ),
  music: (
    <>
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </>
  ),
  book: (
    <>
      <path d="M12 6C10 4.5 7 4 2 4v15c5 0 8 .5 10 2 2-1.5 5-2 10-2V4c-5 0-8 .5-10 2Z" />
      <path d="M12 6v15" />
    </>
  ),
  heart: (
    <path d="M12 21 3.5 12.5a5.5 5.5 0 0 1 0-7.8 5.5 5.5 0 0 1 7.8 0l.7.7.7-.7a5.5 5.5 0 0 1 7.8 7.8Z" />
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="4" />
      <path d="M2 21a7 7 0 0 1 14 0" />
      <path d="M16 4.3a4 4 0 0 1 0 7.4M18.5 14.7A7 7 0 0 1 22 21" />
    </>
  ),
};

type ActivityIconProps = { icon: ActivityIconKey; className?: string };

// Decorative: the card's heading already says what the activity is.
export function ActivityIcon({ icon, className }: ActivityIconProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {drawings[icon]}
    </svg>
  );
}
