import { connection } from "next/server";
import { getBroadcastData } from "@/lib/youtube";

/** Tiny public status check that open pages poll to notice a service has
 *  started. Exposes only what the page already shows; no key or raw data. */
export async function GET() {
  await connection();
  const { state, videoId } = await getBroadcastData();

  return Response.json(
    { state, videoId },
    {
      headers: {
        "Cache-Control": "public, max-age=0, must-revalidate",
        // One function call per 30 seconds serves everyone watching.
        "Netlify-CDN-Cache-Control": "public, durable, max-age=30",
      },
    }
  );
}
