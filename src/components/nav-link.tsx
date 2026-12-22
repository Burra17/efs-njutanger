import Link from "next/link";
import type { NavItem } from "./nav-items";

type NavLinkProps = {
  item: NavItem;
  className: string;
  onClick?: () => void;
};

// Hash links ("/#…") use a plain <a> so the browser moves the focus start point
// to the target section; Next's <Link> only scrolls. Routes use <Link>.
export function NavLink({ item, className, onClick }: NavLinkProps) {
  if (item.href.startsWith("/#")) {
    return (
      <a href={item.href} className={className} onClick={onClick}>
        {item.label}
      </a>
    );
  }
  return (
    <Link href={item.href} className={className} onClick={onClick}>
      {item.label}
    </Link>
  );
}
