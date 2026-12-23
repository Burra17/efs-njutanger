import { describe, expect, test } from "vitest";
import {
  cancelledDateError,
  formatDate,
  timeOptions,
  weekdayOf,
} from "./calendar-dates";

describe("weekdayOf", () => {
  test.each([
    ["2026-12-20", "sunday"],
    ["2026-12-21", "monday"],
    // The days Sweden changes to and from summer time.
    ["2027-03-28", "sunday"],
    ["2027-10-31", "sunday"],
    ["2028-02-29", "tuesday"],
  ])("%s is a %s", (date, weekday) => {
    expect(weekdayOf(date)).toBe(weekday);
  });
});

describe("formatDate", () => {
  test("writes a Swedish date with weekday", () => {
    expect(formatDate("2026-12-20")).toBe("Sön 20 dec 2026");
    expect(formatDate("2027-05-01")).toBe("Lör 1 maj 2027");
  });
});

describe("timeOptions", () => {
  test("lists quarter hours from 06:00 to 23:45 in sortable form", () => {
    expect(timeOptions[0]).toBe("06:00");
    expect(timeOptions[1]).toBe("06:15");
    expect(timeOptions.at(-1)).toBe("23:45");
    expect(timeOptions).toHaveLength(72);
    expect([...timeOptions].sort()).toEqual(timeOptions);
  });
});

describe("cancelledDateError", () => {
  const sundays = {
    weekday: "sunday",
    startDate: "2026-09-06",
    endDate: "2026-12-20",
  } as const;

  test("accepts a matching weekday within the period, ends included", () => {
    expect(cancelledDateError("2026-10-04", sundays)).toBeNull();
    expect(cancelledDateError("2026-09-06", sundays)).toBeNull();
    expect(cancelledDateError("2026-12-20", sundays)).toBeNull();
  });

  test("rejects another weekday", () => {
    expect(cancelledDateError("2026-10-05", sundays)).toBe(
      "Mån 5 okt 2026 är inte en söndag.",
    );
  });

  test("rejects dates outside the period", () => {
    expect(cancelledDateError("2026-08-30", sundays)).toBe(
      "Sön 30 aug 2026 är före startdatumet.",
    );
    expect(cancelledDateError("2026-12-27", sundays)).toBe(
      "Sön 27 dec 2026 är efter slutdatumet.",
    );
  });

  test("has no upper limit without an end date", () => {
    expect(
      cancelledDateError("2030-01-06", { ...sundays, endDate: undefined }),
    ).toBeNull();
  });

  test("waits with the check until weekday and start date are set", () => {
    expect(cancelledDateError("2026-10-05", {})).toBeNull();
  });
});
