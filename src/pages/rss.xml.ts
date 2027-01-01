import type { APIRoute } from "astro";
import { renderRssXml } from "../lib/serializers";
import { problems } from "../lib/problems";
export const GET: APIRoute = async () => {
  const records = (await problems()).map(({ data, body }) => ({
    ...data,
    body,
  }));
  return new Response(renderRssXml(records), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
};
