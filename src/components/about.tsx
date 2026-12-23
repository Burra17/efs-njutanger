import { Image } from "next-sanity/image";
import { dataset, projectId } from "@/sanity/env";
import type { HomePageQueryResult } from "@/sanity/types";
import { RichText } from "./rich-text";
import { SectionHeading } from "./section-heading";

type AboutProps = {
  content: Pick<
    NonNullable<HomePageQueryResult>,
    "aboutBody" | "aboutQuote" | "aboutImage"
  >;
};

export function About({ content }: AboutProps) {
  const { aboutBody, aboutQuote, aboutImage: image } = content;
  // Blank paragraphs from the editor would only add uneven spacing.
  const body = aboutBody?.filter((block) =>
    block.children?.some((span) => span.text?.trim()),
  );
  const quote = aboutQuote?.trim();
  if (!body?.length) return null;

  return (
    <section
      id="om-oss"
      className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <SectionHeading
          eyebrow="Vilka vi är"
          title="Om EFS i Njutånger"
          intro={
            <>
              <RichText value={body} />
              {quote && (
                <blockquote className="pt-2 font-serif text-lg text-forest-dark italic">
                  <p>”{quote}”</p>
                </blockquote>
              )}
            </>
          }
          className="min-w-0 wrap-break-word"
        />

        {image?.asset && (
          <div className="relative isolate">
            <div className="relative aspect-4/3 overflow-hidden rounded-3xl border border-stone-200 bg-stone-100 shadow-lg">
              <Image
                src={image}
                projectId={projectId}
                dataset={dataset}
                alt={image.alt ?? ""}
                fill
                // A third wider than the 4:3 box, since a 16:9 image is scaled to its height.
                sizes="(min-width: 1024px) 683px, 133vw"
                className="object-cover"
              />
            </div>
            {/* Decorative corner behind the image. */}
            <div className="absolute -bottom-4 -left-4 -z-10 hidden size-24 rounded-2xl bg-ochre/20 sm:block" />
          </div>
        )}
      </div>
    </section>
  );
}
