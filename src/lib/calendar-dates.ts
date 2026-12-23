// Dates ("2026-12-20") and times ("11:00") are local Swedish strings, never
// converted to or from UTC. Both sort and compare correctly as plain strings.

export const weekdays = [
  { value: "monday", title: "Måndag" },
  { value: "tuesday", title: "Tisdag" },
  { value: "wednesday", title: "Onsdag" },
  { value: "thursday", title: "Torsdag" },
  { value: "friday", title: "Fredag" },
  { value: "saturday", title: "Lördag" },
  { value: "sunday", title: "Söndag" },
] as const;

export type Weekday = (typeof weekdays)[number]["value"];

// Quarter hours from 06:00 to 23:45, so times always have the same format.
export const timeOptions: string[] = Array.from({ length: 72 }, (_, i) => {
  const minutes = 6 * 60 + i * 15;
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`;
});

// A calendar date has no time zone. UTC is used only as a neutral calendar, so
// neither the server's zone nor summer time can shift the day.
function toCalendarDay(date: string): Date {
  return new Date(`${date}T00:00:00Z`);
}

export function weekdayOf(date: string): Weekday {
  const mondayFirst = (toCalendarDay(date).getUTCDay() + 6) % 7;
  return weekdays[mondayFirst].value;
}

export function weekdayTitle(weekday: Weekday): string {
  return weekdays.find(({ value }) => value === weekday)?.title ?? "";
}

const dateFormat = new Intl.DateTimeFormat("sv-SE", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

// "2026-12-20" → "Sön 20 dec 2026"
export function formatDate(date: string): string {
  const text = dateFormat.format(toCalendarDay(date)).replace(/[.,]/g, "");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export type RecurringPeriod = {
  weekday?: Weekday;
  startDate?: string;
  endDate?: string;
};

// Why a cancelled date never matches an occasion, in Swedish for the Studio.
export function cancelledDateError(
  date: string,
  { weekday, startDate, endDate }: RecurringPeriod,
): string | null {
  if (weekday && weekdayOf(date) !== weekday) {
    return `${formatDate(date)} är inte en ${weekdayTitle(weekday).toLowerCase()}.`;
  }
  if (startDate && date < startDate) {
    return `${formatDate(date)} är före startdatumet.`;
  }
  if (endDate && date > endDate) {
    return `${formatDate(date)} är efter slutdatumet.`;
  }
  return null;
}
