// Lets the Sanity CLI (e.g. `pnpm exec sanity cors add`, `pnpm typegen`) find
// the project and generate types.
import { defineCliConfig } from "sanity/cli";

export default defineCliConfig({
  api: {
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET,
  },
  // `pnpm typegen`: schema.json (ignored) → src/sanity/types.ts (committed).
  typegen: {
    path: "./src/sanity/**/*.ts",
    schema: "./schema.json",
    generates: "./src/sanity/types.ts",
    overloadClientMethods: true,
  },
});
