import { UsersIcon } from "@sanity/icons/Users";
import {
  orderRankField,
  orderRankOrdering,
} from "@sanity/orderable-document-list";
import { defineField, defineType } from "sanity";
import { activityIcons } from "@/lib/activity-icons";

export const activity = defineType({
  name: "activity",
  title: "Verksamhet",
  type: "document",
  icon: UsersIcon,
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: "title",
      title: "Namn",
      description:
        "Namnet på verksamheten, till exempel ”Gudstjänster”. Högst 40 tecken.",
      type: "string",
      validation: (rule) => rule.required().max(40),
    }),
    defineField({
      name: "description",
      title: "Kort beskrivning",
      description: "Visas på kortet under namnet. Högst 200 tecken.",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: "icon",
      title: "Ikon",
      description: "Bilden som visas överst på kortet.",
      type: "string",
      options: { list: [...activityIcons], layout: "radio" },
      validation: (rule) => rule.required(),
    }),
    orderRankField({ type: "activity" }),
  ],
  preview: {
    select: { title: "title", description: "description", icon: "icon" },
    prepare: ({ title, description, icon }) => {
      const label = activityIcons.find((i) => i.value === icon)?.title;
      return {
        title,
        subtitle: [label, description].filter(Boolean).join(" · "),
      };
    },
  },
});
