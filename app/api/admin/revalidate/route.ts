import { isAuthorized, refreshStore, unauthorized } from "@/app/lib/admin";

// Called by the Blazor admin after it saves directly to Neon / Vercel Blob.
// It only clears the products cache, so the next visitor sees fresh data.
export async function POST(request: Request) {
  if (!isAuthorized(request)) return unauthorized();

  refreshStore();
  return Response.json({ revalidated: true, now: Date.now() });
}
