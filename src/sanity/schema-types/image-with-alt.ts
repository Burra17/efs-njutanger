import { defineField } from "sanity";

type ImageWithAltOptions = {
  name: string;
  title: string;
  description: string;
  group?: string;
  required?: boolean;
};

const altDescription =
  "Beskriv bilden för den som inte kan se den, till exempel ”Människor som fikar i församlingshemmet”.";

// Image with hotspot and alt text. Alt text is required whenever an image is set.
export function imageWithAlt({
  name,
  title,
  description,
  group,
  required = false,
}: ImageWithAltOptions) {
  return defineField({
    name,
    title,
    description,
    group,
    type: "image",
    options: { hotspot: true },
    // rule.required() accepts an image object without an uploaded asset.
    validation: (rule) =>
      required
        ? rule.custom((image: { asset?: unknown } | undefined) =>
            image?.asset ? true : "Välj en bild.",
          )
        : rule,
    fields: [
      defineField({
        name: "alt",
        title: "Alt-text",
        description: altDescription,
        type: "string",
        validation: (rule) =>
          rule.custom((alt, context) => {
            const parent = context.parent as { asset?: unknown } | undefined;
            if (parent?.asset && !alt?.trim()) {
              return "Skriv en alt-text för bilden.";
            }
            return true;
          }),
      }),
    ],
  });
}
