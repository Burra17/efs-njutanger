export type NavItem = { label: string; href: string };

// Main menu. Anchors point at the start page so they also work from /kalender.
export const navItems: NavItem[] = [
  { label: "Hem", href: "/#hem" },
  { label: "Kalender", href: "/kalender" },
  { label: "Verksamhet", href: "/#verksamhet" },
  { label: "Om oss", href: "/#om-oss" },
  { label: "Kontakt", href: "/#kontakt" },
];
