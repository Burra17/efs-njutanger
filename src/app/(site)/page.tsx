import { Hero } from "@/components/hero";
import { sanityFetch } from "@/sanity/fetch";
import { homePageQuery } from "@/sanity/queries";

export default async function HomePage() {
  const homePage = await sanityFetch({
    query: homePageQuery,
    tags: ["homePage"],
  });

  return <Hero content={homePage} />;
}
