import { describe, expect, test } from "vitest";
import { telHref } from "./phone";

describe("telHref", () => {
  test("keeps only digits from a Swedish number", () => {
    expect(telHref("070-123 45 67")).toBe("tel:0701234567");
  });

  test("keeps the leading plus of an international number", () => {
    expect(telHref("+46 70 123 45 67")).toBe("tel:+46701234567");
  });

  test("drops the trunk zero written as (0)", () => {
    expect(telHref("+46 (0)70 123 45 67")).toBe("tel:+46701234567");
  });
});
