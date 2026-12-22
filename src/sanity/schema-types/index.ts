import type { SchemaTypeDefinition } from "sanity";
import { activity } from "./activity";
import { homePage } from "./home-page";
import { siteSettings } from "./site-settings";

// event and recurringEvent come in #26.
export const schemaTypes: SchemaTypeDefinition[] = [
  homePage,
  activity,
  siteSettings,
];
