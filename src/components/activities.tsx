import type { ActivitiesQueryResult } from "@/sanity/types";
import { ActivityIcon } from "./activity-icon";
import { Card } from "./card";
import { SectionHeading } from "./section-heading";

type ActivitiesProps = {
  intro: string | null;
  // In the order the editor set in the Studio.
  activities: ActivitiesQueryResult;
};

const iconTones = ["bg-forest/10 text-forest", "bg-amber-100 text-ochre-text"];

export function Activities({ intro, activities }: ActivitiesProps) {
  if (activities.length === 0) return null;

  return (
    <section
      id="verksamhet"
      className="border-y border-stone-200/80 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Gemenskap i vardagen"
          title="Vår verksamhet"
          intro={intro}
          align="center"
          className="mb-14"
        />
        {/* Flex rather than grid, so a row with fewer than three cards is centred.
            role="list" because Safari drops the semantics without markers. */}
        <ul role="list" className="flex flex-wrap justify-center gap-8">
          {activities.map(({ _id, title, description, icon }, index) => (
            <li key={_id} className="w-full md:w-[calc((100%-4rem)/3)]">
              <Card
                tone="linen"
                className="h-full wrap-break-word hyphens-auto"
              >
                <div
                  className={`mb-6 flex size-12 items-center justify-center rounded-xl ${iconTones[index % iconTones.length]}`}
                >
                  <ActivityIcon icon={icon} className="size-6" />
                </div>
                <h3 className="mb-3 font-serif text-xl font-semibold text-charcoal">
                  {title}
                </h3>
                <p className="text-base leading-relaxed text-stone-600">
                  {description}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
