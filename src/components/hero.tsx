import { Image } from "next-sanity/image";
import { dataset, projectId } from "@/sanity/env";
import type { HomePageQueryResult } from "@/sanity/types";
import { Button } from "./button";

type HeroProps = {
  // null until the editor has published Startsida.
  content: Pick<
    NonNullable<HomePageQueryResult>,
    "heroLabel" | "heroHeading" | "heroLead" | "heroImage"
  > | null;
};

export function Hero({ content }: HeroProps) {
  const image = content?.heroImage;

  return (
    <section
      id="hem"
      className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-forest-dark sm:min-h-[82vh]"
    >
      {image?.asset && (
        <>
          {/* Applies the editor's crop and keeps the hotspot in view. */}
          <Image
            src={image}
            projectId={projectId}
            dataset={dataset}
            alt={image.alt ?? ""}
            fill
            preload
            // In portrait the image is scaled to the height, wider than the screen.
            sizes="(orientation: portrait) 150vw, 100vw"
            className="object-cover"
          />
          {/* Dark enough for WCAG AA text even on an all-white image. */}
          <div className="absolute inset-0 bg-linear-to-b from-stone-900/65 via-stone-900/65 to-stone-900/80" />
        </>
      )}

      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:px-8">
        {content?.heroLabel && (
          <p className="mb-6 inline-block rounded-full border border-white/25 bg-stone-900/30 px-4 py-1.5 text-xs font-medium tracking-wide text-amber-100 uppercase backdrop-blur-sm sm:text-sm">
            {content.heroLabel}
          </p>
        )}
        <h1 className="font-serif text-4xl leading-tight font-bold tracking-tight text-balance text-white drop-shadow-sm sm:text-5xl md:text-6xl">
          {content?.heroHeading ?? "EFS Njutånger"}
        </h1>
        {content?.heroLead && (
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-stone-100 sm:mt-6 sm:text-xl">
            {content.heroLead}
          </p>
        )}
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:flex-row">
          <Button href="/#kalender" className="w-full sm:w-auto">
            Kommande händelser
            <svg
              aria-hidden
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Button>
          <Button
            href="/#kontakt"
            variant="secondary"
            className="w-full sm:w-auto"
          >
            Hitta hit
          </Button>
        </div>
      </div>
    </section>
  );
}
