// One cache tag per Sanity document type the site reads. The webhook sends a
// document's _type; only these types are revalidated.
export const cacheTags = ["homePage", "siteSettings", "activity"] as const;

export type CacheTag = (typeof cacheTags)[number];

export function cacheTagForType(type: unknown): CacheTag | null {
  return cacheTags.find((tag) => tag === type) ?? null;
}
