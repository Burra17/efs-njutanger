import { defineField } from "sanity";
import { timeOptions } from "@/lib/calendar-dates";

// Shared by event and recurringEvent: what it is, where, and at what time.
export const calendarInfoFields = [
  defineField({
    name: "title",
    title: "Titel",
    description: "Till exempel ”Gudstjänst & kyrkfika”. Högst 60 tecken.",
    type: "string",
    validation: (rule) => rule.required().max(60),
  }),
  defineField({
    name: "description",
    title: "Beskrivning",
    description:
      "Kort text om vad som händer. Kan lämnas tom. Högst 200 tecken.",
    type: "text",
    rows: 3,
    validation: (rule) => rule.max(200),
  }),
  defineField({
    name: "location",
    title: "Plats",
    description:
      "Ändra om ni ses någon annanstans än på EFS-gården. Högst 60 tecken.",
    type: "string",
    initialValue: "EFS-gården, Njutånger",
    validation: (rule) => rule.required().max(60),
  }),
];

export const calendarTimeFields = [
  defineField({
    name: "startTime",
    title: "Starttid",
    description: "Svensk tid.",
    type: "string",
    options: { list: timeOptions },
    validation: (rule) => rule.required(),
  }),
  defineField({
    name: "endTime",
    title: "Sluttid",
    description: "Kan lämnas tom, till exempel om det slutar efter midnatt.",
    type: "string",
    options: { list: timeOptions },
    validation: (rule) =>
      rule.custom((endTime, context) => {
        const startTime = context.document?.startTime;
        return typeof startTime === "string" && endTime && endTime <= startTime
          ? "Sluttiden måste vara efter starttiden."
          : true;
      }),
  }),
];
