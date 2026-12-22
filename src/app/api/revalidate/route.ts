import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { cacheTagForType } from "@/lib/cache-tags";

// Sanity webhook: on publish, revalidate the tag of the changed document type.
// The webhook's projection is `{_type}`; its secret signs the request.
export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    console.error("SANITY_REVALIDATE_SECRET is not set");
    return NextResponse.json({ message: "Not configured" }, { status: 500 });
  }

  // Waits for Content Lake consistency so the refetch sees the published change.
  let parsed: Awaited<ReturnType<typeof parseBody<{ _type?: unknown }>>>;
  try {
    parsed = await parseBody<{ _type?: unknown }>(request, secret, true);
  } catch {
    // A body that is not JSON is never a valid webhook.
    return NextResponse.json({ message: "Invalid body" }, { status: 400 });
  }
  const { isValidSignature, body } = parsed;
  if (!isValidSignature) {
    return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
  }

  const tag = cacheTagForType(body?._type);
  if (!tag) {
    return NextResponse.json(
      { message: "Unknown document type" },
      { status: 400 },
    );
  }

  // expire: 0 so the next visitor gets fresh content, never a stale page.
  revalidateTag(tag, { expire: 0 });
  return NextResponse.json({ revalidated: tag });
}
