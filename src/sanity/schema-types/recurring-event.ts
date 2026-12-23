import { RefreshIcon } from "@sanity/icons/Refresh";
import { defineArrayMember, defineField, defineType } from "sanity";
import {
  cancelledDateError,
  formatDate,
  weekdays,
  weekdayTitle,
  type RecurringPeriod,
} from "@/lib/calendar-dates";
import { calendarInfoFields, calendarTimeFields } from "./calendar-fields";

// Something that happens every week on the same weekday and time.
export const recurringEvent = defineType({
  name: "recurringEvent",
  title: "Återkommande verksamhet",
  description: "Något som händer varje vecka på samma veckodag och tid.",
  type: "document",
  icon: RefreshIcon,
  fields: [
    ...calendarInfoFields,
    defineField({
      name: "weekday",
      title: "Veckodag",
      description: "Dagen i veckan då verksamheten sker, varje vecka.",
      type: "string",
      options: { list: [...weekdays] },
      validation: (rule) => rule.required(),
    }),
    ...calendarTimeFields,
    defineField({
      name: "startDate",
      title: "Startdatum",
      description:
        "Första tillfället blir den första valda veckodagen från och med det här datumet.",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "endDate",
      title: "Slutdatum",
      description:
        "Sista dagen som räknas med. Lämna tomt om verksamheten pågår tills vidare.",
      type: "date",
      validation: (rule) =>
        rule.custom((endDate, context) => {
          const { startDate } = (context.document ?? {}) as RecurringPeriod;
          return startDate && endDate && endDate < startDate
            ? "Slutdatumet får inte vara före startdatumet."
            : true;
        }),
    }),
    defineField({
      name: "cancelledDates",
      title: "Inställda datum",
      description:
        "Datum då verksamheten är inställd. Vill ni göra något annat just den dagen, skapa en händelse med samma datum och starttid. Den ersätter det ordinarie tillfället, så datumet behöver inte läggas till här.",
      type: "array",
      of: [
        defineArrayMember({
          type: "date",
          validation: (rule) =>
            rule.custom((date, context) =>
              date
                ? (cancelledDateError(
                    date,
                    (context.document ?? {}) as RecurringPeriod,
                  ) ?? true)
                : "Välj ett datum.",
            ),
        }),
      ],
      validation: (rule) =>
        rule.unique().error("Samma datum finns två gånger."),
    }),
  ],
  preview: {
    select: {
      title: "title",
      weekday: "weekday",
      startTime: "startTime",
      endDate: "endDate",
    },
    prepare: ({ title, weekday, startTime, endDate }) => ({
      title,
      subtitle: [
        weekday && `${weekdayTitle(weekday)}ar`,
        startTime,
        endDate && `till ${formatDate(endDate).toLowerCase()}`,
      ]
        .filter(Boolean)
        .join(" · "),
    }),
  },
});
