import { HomeIcon } from "@sanity/icons/Home";
import { defineArrayMember, defineField, defineType } from "sanity";
import { imageWithAlt } from "./image-with-alt";

export const homePage = defineType({
  name: "homePage",
  title: "Startsida",
  type: "document",
  icon: HomeIcon,
  groups: [
    { name: "hero", title: "Toppen", default: true },
    { name: "calendar", title: "Kalender" },
    { name: "activities", title: "Verksamhet" },
    { name: "about", title: "Om oss" },
    { name: "seo", title: "Sökmotorer" },
  ],
  fields: [
    defineField({
      name: "heroLabel",
      title: "Etikett",
      description:
        "Kort text ovanför rubriken, till exempel ”Välkommen in i värmen”. Högst 40 tecken.",
      type: "string",
      group: "hero",
      validation: (rule) => rule.max(40),
    }),
    defineField({
      name: "heroHeading",
      title: "Rubrik",
      description:
        "Den stora rubriken högst upp på startsidan. Högst 80 tecken.",
      type: "string",
      group: "hero",
      validation: (rule) => rule.required().max(80),
    }),
    defineField({
      name: "heroLead",
      title: "Ingress",
      description: "En eller två meningar under rubriken. Högst 200 tecken.",
      type: "text",
      rows: 3,
      group: "hero",
      validation: (rule) => rule.max(200),
    }),
    imageWithAlt({
      name: "heroImage",
      title: "Hero-bild",
      description:
        "Den stora bilden högst upp, bakom rubriken. Använd en liggande bild, helst 2400 × 1600 pixlar eller större. Välj vad som är viktigast i bilden med ”hotspot”, så syns det även på mobilen.",
      group: "hero",
      required: true,
    }),
    defineField({
      name: "calendarIntro",
      title: "Introtext för kalendern",
      description:
        "Visas bredvid rubriken ”Kommande i kalendern”. Högst 300 tecken.",
      type: "text",
      rows: 3,
      group: "calendar",
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: "activitiesIntro",
      title: "Introtext för verksamheten",
      description: "Visas under rubriken ”Vår verksamhet”. Högst 300 tecken.",
      type: "text",
      rows: 3,
      group: "activities",
      validation: (rule) => rule.max(300),
    }),
    defineField({
      name: "aboutBody",
      title: "Text om församlingen",
      description:
        "Brödtexten i ”Om EFS i Njutånger”. Du kan använda fetstil, kursiv, länkar och punktlistor.",
      type: "array",
      group: "about",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [{ title: "Punktlista", value: "bullet" }],
          marks: {
            decorators: [
              { title: "Fetstil", value: "strong" },
              { title: "Kursiv", value: "em" },
            ],
            annotations: [
              defineArrayMember({
                name: "link",
                title: "Länk",
                description: "Markera text och lägg till en länk.",
                type: "object",
                fields: [
                  defineField({
                    name: "href",
                    title: "Adress",
                    description:
                      "Till exempel https://efs.nu, /kalender eller mailto:namn@exempel.se.",
                    type: "url",
                    validation: (rule) =>
                      rule.required().uri({
                        scheme: ["https", "http", "mailto", "tel"],
                        allowRelative: true,
                      }),
                  }),
                ],
              }),
            ],
          },
        }),
      ],
    }),
    defineField({
      name: "aboutQuote",
      title: "Citat",
      description:
        "Kort citat som lyfts fram under texten, utan citattecken. Högst 150 tecken.",
      type: "string",
      group: "about",
      validation: (rule) => rule.max(150),
    }),
    imageWithAlt({
      name: "aboutImage",
      title: "Om oss-bild",
      description:
        "Bilden bredvid texten om församlingen, längre ner på sidan. Använd en bild som är minst 1200 pixlar bred. Välj vad som är viktigast i bilden med ”hotspot”.",
      group: "about",
      required: true,
    }),
    defineField({
      name: "seoTitle",
      title: "Sidtitel",
      description:
        "Titeln i sökresultat och webbläsarens flik. Lämna tomt för ”EFS Njutånger”. Högst 60 tecken.",
      type: "string",
      group: "seo",
      validation: (rule) => rule.max(60),
    }),
    defineField({
      name: "seoDescription",
      title: "Beskrivning",
      description:
        "Text under titeln i sökresultat. Lämna tomt för att använda beskrivningen i Inställningar. Högst 160 tecken.",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) => rule.max(160),
    }),
  ],
  preview: { prepare: () => ({ title: "Startsida" }) },
});
