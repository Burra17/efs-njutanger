import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { inter, lora } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "EFS Njutånger",
  description: "En öppen gemenskap för alla åldrar – mitt i bygden.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="sv"
      data-scroll-behavior="smooth"
      // Anchor targets stop below the sticky header (h-16 / sm:h-20).
      className={`${inter.variable} ${lora.variable} h-full scroll-pt-16 antialiased motion-safe:scroll-smooth sm:scroll-pt-20`}
    >
      <body className="flex min-h-full flex-col bg-linen font-sans text-charcoal selection:bg-forest/20 selection:text-forest-dark">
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
      </body>
    </html>
  );
}
