import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    // Mirrors the "@/*" path alias in tsconfig.json.
    tsconfigPaths: true,
  },
  test: {
    // Vitest is only used for pure logic, so no DOM environment.
    environment: "node",
    include: ["src/**/*.test.ts", "scripts/**/*.test.ts"],
    passWithNoTests: true,
  },
});
