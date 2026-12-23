import type { ComponentProps, ReactNode } from "react";
import { SiteLink } from "./site-link";

type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-base font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2";

const variants: Record<Variant, string> = {
  // White ring inside a green outline: focus shows on light and dark backgrounds.
  primary:
    "bg-forest text-white shadow-lg hover:bg-forest-light focus-visible:ring-2 focus-visible:ring-white focus-visible:outline-forest motion-safe:hover:-translate-y-0.5",
  // Glass style for use on dark or image backgrounds, like the hero.
  secondary:
    "border border-white/60 bg-white/10 text-white backdrop-blur-sm hover:border-white hover:bg-stone-900/30 focus-visible:outline-white",
};

type ButtonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
} & (
  | { href: string }
  | ({ href?: undefined } & Omit<
      ComponentProps<"button">,
      "className" | "children"
    >)
);

// Renders a link when given href, otherwise a <button>.
export function Button({
  variant = "primary",
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (rest.href !== undefined) {
    return (
      <SiteLink href={rest.href} className={classes}>
        {children}
      </SiteLink>
    );
  }
  const { type = "button", ...buttonProps } = rest;
  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
