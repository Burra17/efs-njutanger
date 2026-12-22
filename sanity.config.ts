"use client";

// Studio config, mounted on /admin by src/app/admin/[[...tool]]/page.tsx.
import { svSELocale } from "@sanity/locale-sv-se";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schema-types";

export default defineConfig({
  basePath: "/admin",
  title: "EFS Njutånger",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  plugins: [
    structureTool(),
    svSELocale(),
    // GROQ playground for the developer only; the editor never sees it.
    ...(process.env.NODE_ENV === "development"
      ? [visionTool({ defaultApiVersion: apiVersion })]
      : []),
  ],
});
