import { cacheLife, cacheTag } from "next/cache";
import type { ClientReturn, QueryParams } from "next-sanity";
import type { CacheTag } from "@/lib/cache-tags";
import { client } from "./client";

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
  // Hourly refresh so passed events drop off without a publish (SPEC: Publicering).
  cacheLife("hours");
  // Published changes revalidate these tags right away via /api/revalidate.
  cacheTag(...tags);
  return client.fetch(query, params);
}
