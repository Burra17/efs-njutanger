import Link from "next/link";
import type { ReactNode } from "react";

type SiteLinkProps = {
  href: string;
  className: string;
  onClick?: () => void;
  children: ReactNode;
};

// Hash links ("/#…", "#…") use a plain <a> so the browser moves the focus start point
// to the target section; Next's <Link> only scrolls. Routes use <Link>.
export function SiteLink({
  href,
  className,
  onClick,
  children,
}: SiteLinkProps) {
  if (href.startsWith("/#") || href.startsWith("#")) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
