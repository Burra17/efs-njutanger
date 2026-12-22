import { describe, expect, test } from "vitest";
import { cacheTagForType } from "./cache-tags";

describe("cacheTagForType", () => {
  test.each(["homePage", "siteSettings", "activity"])(
    "maps the document type %s to its own tag",
    (type) => {
      expect(cacheTagForType(type)).toBe(type);
    },
  );

  test("returns null for a type the site does not cache", () => {
    expect(cacheTagForType("sanity.imageAsset")).toBeNull();
  });

  test("returns null for a missing or non-string type", () => {
    expect(cacheTagForType(undefined)).toBeNull();
    expect(cacheTagForType(42)).toBeNull();
  });
});
