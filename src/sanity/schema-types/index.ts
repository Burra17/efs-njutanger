import type { SchemaTypeDefinition } from "sanity";
import { homePage } from "./home-page";
import { siteSettings } from "./site-settings";

// activity comes in #17, event and recurringEvent in #26.
export const schemaTypes: SchemaTypeDefinition[] = [homePage, siteSettings];
