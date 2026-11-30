import type { APIRoute } from "astro";
import { rssXml } from "../../lib/rss";

export const GET: APIRoute = async () =>
  new Response(await rssXml("en"), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
