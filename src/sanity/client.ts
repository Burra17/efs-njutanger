import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

// Published content only. Next caches the responses ("use cache" in fetch.ts),
// so the Sanity CDN is skipped: a webhook revalidation must never refetch stale data.
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
  perspective: "published",
});
