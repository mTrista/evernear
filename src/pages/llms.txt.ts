import type { APIRoute } from "astro";
import { renderLlmsTxt } from "../lib/serializers";
import { problems } from "../lib/problems";
export const GET: APIRoute = async ({ site }) => {
  const records = (await problems()).map(({ data, body }) => ({
    ...data,
    body,
  }));
  return new Response(renderLlmsTxt(records, site!.href), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
