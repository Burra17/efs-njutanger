import type { Metadata } from "next";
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
        {children}
      </body>
    </html>
  );
}
