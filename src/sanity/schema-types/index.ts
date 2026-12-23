import type { SchemaTypeDefinition } from "sanity";
import { activity } from "./activity";
import { event } from "./event";
import { homePage } from "./home-page";
import { recurringEvent } from "./recurring-event";
import { siteSettings } from "./site-settings";

export const schemaTypes: SchemaTypeDefinition[] = [
  homePage,
  event,
  recurringEvent,
  activity,
  siteSettings,
];
