import { describe, expect, test } from "vitest";
import { appleMapsUrl, googleMapsUrl } from "./map-links";

describe("map links", () => {
  const address = "Njutångersvägen 30, Njutånger";

  test("Google Maps searches for the encoded address", () => {
    expect(googleMapsUrl(address)).toBe(
      "https://www.google.com/maps/search/?api=1&query=Njut%C3%A5ngersv%C3%A4gen%2030%2C%20Njut%C3%A5nger",
    );
  });

  test("Apple Maps searches for the encoded address", () => {
    expect(appleMapsUrl(address)).toBe(
      "https://maps.apple.com/?q=Njut%C3%A5ngersv%C3%A4gen%2030%2C%20Njut%C3%A5nger",
    );
  });

  test("characters that would break the query are encoded", () => {
    expect(googleMapsUrl("A & B #1")).toBe(
      "https://www.google.com/maps/search/?api=1&query=A%20%26%20B%20%231",
    );
    expect(appleMapsUrl("A & B #1")).toBe(
      "https://maps.apple.com/?q=A%20%26%20B%20%231",
    );
  });
});
