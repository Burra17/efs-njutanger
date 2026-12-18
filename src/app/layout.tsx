import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EFS Njutånger",
  description: "En öppen gemenskap för alla åldrar – mitt i bygden.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="sv" className="h-full antialiased">
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
