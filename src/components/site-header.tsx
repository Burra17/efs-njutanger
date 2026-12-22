import { Logo } from "./logo";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { navItems } from "./nav-items";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-linen/90 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between sm:h-20">
          {/* Plain <a> for the hash link, like NavLink: the browser moves focus to #hem. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/#hem"
            className="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          >
            <Logo
              aria-hidden
              className="h-9 w-auto text-forest-dark transition-colors group-hover:text-forest-light"
            />
            <span className="flex flex-col leading-tight">
              <span className="font-serif text-lg font-semibold tracking-tight text-forest-dark sm:text-xl">
                EFS Njutånger
              </span>
              <span className="hidden text-[11px] tracking-widest text-stone-500 uppercase sm:block">
                Församling &amp; Gemenskap
              </span>
            </span>
          </a>

          <nav
            aria-label="Huvudmeny"
            className="hidden items-center gap-8 text-sm font-medium text-stone-700 md:flex"
          >
            {navItems.map((item) => (
              <NavLink
                key={item.href}
                item={item}
                className="rounded py-1 transition-colors hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
              />
            ))}
          </nav>

          <MobileMenu items={navItems} />
        </div>
      </div>
    </header>
  );
}
