import { CogIcon } from "@sanity/icons/Cog";
import { defineField, defineType } from "sanity";
import { imageWithAlt } from "./image-with-alt";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Inställningar",
  type: "document",
  icon: CogIcon,
  groups: [
    { name: "contact", title: "Kontakt", default: true },
    { name: "seo", title: "Sökmotorer och delning" },
  ],
  fields: [
    defineField({
      name: "streetAddress",
      title: "Gatuadress",
      description:
        "Visas i sidfoten och används för knapparna till Google Maps och Apple Kartor.",
      type: "string",
      group: "contact",
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: "postalArea",
      title: "Postnummer och ort",
      description: "Till exempel ”825 92 Njutånger”.",
      type: "string",
      group: "contact",
      validation: (rule) => rule.required().max(60),
    }),
    defineField({
      name: "email",
      title: "E-post",
      description: "Visas i sidfoten som en länk. Lämna tomt för att dölja.",
      type: "string",
      group: "contact",
      validation: (rule) => rule.email().error("Skriv en giltig e-postadress."),
    }),
    defineField({
      name: "phone",
      title: "Telefon",
      description:
        "Visas i sidfoten, till exempel ”070-123 45 67”. Lämna tomt för att dölja.",
      type: "string",
      group: "contact",
      validation: (rule) => rule.max(30),
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook-sida",
      description:
        "Hela adressen till församlingens Facebook-sida. Lämna tomt för att dölja knappen.",
      type: "url",
      group: "contact",
      validation: (rule) =>
        rule
          .uri({ scheme: ["https"] })
          .error("Adressen ska börja med https://."),
    }),
    defineField({
      name: "defaultDescription",
      title: "Beskrivning för sökmotorer",
      description:
        "Kort text som Google och andra visar under sidans namn. Högst 160 tecken.",
      type: "text",
      rows: 3,
      group: "seo",
      validation: (rule) => rule.max(160),
    }),
    imageWithAlt({
      name: "shareImage",
      title: "Delningsbild",
      description:
        "Bilden som visas när någon delar sajten på till exempel Facebook. Liggande format fungerar bäst.",
      group: "seo",
    }),
  ],
  preview: { prepare: () => ({ title: "Inställningar" }) },
});
