import { cacheTag } from "next/cache";
import type { ClientReturn, QueryParams } from "next-sanity";
import { client } from "./client";

// One tag per document type; the webhook (#19) revalidates the published type.
export type CacheTag = "homePage" | "siteSettings" | "activity";

type SanityFetchOptions<Q extends string> = {
  query: Q;
  params?: QueryParams;
  // Document types the result depends on.
  tags: CacheTag[];
};

// Cached, typed fetch. The result type comes from TypeGen via defineQuery;
// an unregistered query resolves to unknown rather than any.
export async function sanityFetch<const Q extends string>({
  query,
  params = {},
  tags,
}: SanityFetchOptions<Q>): Promise<ClientReturn<Q, unknown>> {
  "use cache";
  cacheTag(...tags);
  return client.fetch(query, params);
}
