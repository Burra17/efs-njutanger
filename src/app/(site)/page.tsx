import { About } from "@/components/about";
import { Activities } from "@/components/activities";
import { Hero } from "@/components/hero";
import { sanityFetch } from "@/sanity/fetch";
import { activitiesQuery, homePageQuery } from "@/sanity/queries";

export default async function HomePage() {
  const [homePage, activities] = await Promise.all([
    sanityFetch({ query: homePageQuery, tags: ["homePage"] }),
    sanityFetch({ query: activitiesQuery, tags: ["activity"] }),
  ]);

  return (
    <>
      <Hero content={homePage} />
      <Activities
        intro={homePage?.activitiesIntro ?? null}
        activities={activities}
      />
      {homePage && <About content={homePage} />}
    </>
  );
}
