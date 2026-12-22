import { describe, expect, test } from "vitest";
import { singletonActions } from "./singleton-actions";

const action = (name?: string) => ({ action: name });

describe("singletonActions", () => {
  test("keeps publish, discard changes and restore", () => {
    const actions = [
      action("publish"),
      action("discardChanges"),
      action("restore"),
    ];
    expect(singletonActions(actions)).toEqual(actions);
  });

  test("removes delete, duplicate and unpublish", () => {
    const actions = [
      action("publish"),
      action("delete"),
      action("duplicate"),
      action("unpublish"),
    ];
    expect(singletonActions(actions)).toEqual([action("publish")]);
  });

  test("removes actions without a stable identifier", () => {
    expect(singletonActions([action(), action("publish")])).toEqual([
      action("publish"),
    ]);
  });
});
