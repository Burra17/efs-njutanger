import type { NavItem } from "./nav-items";
import { SiteLink } from "./site-link";

type NavLinkProps = {
  item: NavItem;
  className: string;
  onClick?: () => void;
};

export function NavLink({ item, className, onClick }: NavLinkProps) {
  return (
    <SiteLink href={item.href} className={className} onClick={onClick}>
      {item.label}
    </SiteLink>
  );
}
