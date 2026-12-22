/** @type {import("prettier").Config} */
const config = {
  plugins: ["prettier-plugin-tailwindcss"],
  // Tailwind v4 reads the theme from the CSS entry point.
  tailwindStylesheet: "./src/app/globals.css",
};

export default config;
