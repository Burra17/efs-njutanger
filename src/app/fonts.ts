import { Inter, Lora } from "next/font/google";

// Downloaded at build time and served from our own domain; browsers never call Google.
export const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});
