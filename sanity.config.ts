"use client";

// Studio config, mounted on /admin by src/app/admin/[[...tool]]/page.tsx.
import { svSELocale } from "@sanity/locale-sv-se";
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { singletonActions } from "./src/lib/singleton-actions";
import { schemaTypes } from "./src/sanity/schema-types";
import { singletonTypes } from "./src/sanity/singletons";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  basePath: "/admin",
  title: "EFS Njutånger",
  projectId,
  dataset,
  schema: { types: schemaTypes },
  document: {
    // Fixed documents: not creatable, and not deletable or duplicable.
    singletons: [...singletonTypes],
    actions: (prev, context) =>
      context.singleton ? singletonActions(prev) : prev,
  },
  plugins: [
    structureTool({ structure }),
    svSELocale(),
    // GROQ playground for the developer only; the editor never sees it.
    ...(process.env.NODE_ENV === "development"
      ? [visionTool({ defaultApiVersion: apiVersion })]
      : []),
  ],
});
