import { CalendarIcon } from "@sanity/icons/Calendar";
import { defineField, defineType } from "sanity";
import { formatDate } from "@/lib/calendar-dates";
import { calendarInfoFields, calendarTimeFields } from "./calendar-fields";

// Something that happens once. Replaces a recurring occasion on the same date
// and start time (the rule itself is applied in #27).
export const event = defineType({
  name: "event",
  title: "Händelse",
  description:
    "Något som händer en gång. Har händelsen samma datum och starttid som en återkommande verksamhet visas den i stället för det ordinarie tillfället.",
  type: "document",
  icon: CalendarIcon,
  fields: [
    ...calendarInfoFields,
    defineField({
      name: "date",
      title: "Datum",
      description:
        "Välj samma datum och starttid som en återkommande verksamhet om händelsen ska ersätta det ordinarie tillfället, till exempel en julgudstjänst i stället för den vanliga gudstjänsten.",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    ...calendarTimeFields,
  ],
  orderings: [
    {
      title: "Datum",
      name: "dateAsc",
      by: [
        { field: "date", direction: "asc" },
        { field: "startTime", direction: "asc" },
      ],
    },
  ],
  preview: {
    select: { title: "title", date: "date", startTime: "startTime" },
    prepare: ({ title, date, startTime }) => ({
      title,
      subtitle: [date && formatDate(date), startTime]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
