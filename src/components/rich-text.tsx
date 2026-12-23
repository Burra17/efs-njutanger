import { PortableText, type InferComponents } from "next-sanity";
import type { HomePageQueryResult } from "@/sanity/types";
import { SiteLink } from "./site-link";

export type RichTextValue = NonNullable<
  NonNullable<HomePageQueryResult>["aboutBody"]
>;

// Only what the Studio allows: paragraphs, bullet lists, bold, italics and links.
// Inferred from the generated types, so mark values are not `any`.
const components = {
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc space-y-1 pl-6">{children}</ul>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-charcoal in-[a]:text-inherit">
        {children}
      </strong>
    ),
    link: ({ value, children }) =>
      value ? (
        <SiteLink
          href={value.href}
          className="rounded text-forest underline underline-offset-4 hover:text-forest-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
        >
          {children}
        </SiteLink>
      ) : (
        children
      ),
  },
} satisfies InferComponents<RichTextValue>;

export function RichText({ value }: { value: RichTextValue }) {
  return <PortableText value={value} components={components} />;
}
