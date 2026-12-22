import type { ReactNode } from "react";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

// The public site's skip link, header and footer around the page content.
// Used by the (site) layout and the root not-found page; /admin renders without it.
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#innehall"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-white"
      >
        Hoppa till innehållet
      </a>
      <SiteHeader />
      <main
        id="innehall"
        tabIndex={-1}
        className="flex flex-1 flex-col outline-none"
      >
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
