import type { APIRoute } from "astro";
import { renderLlmsTxt } from "../lib/serializers";
import { problems } from "../lib/problems";
export const GET: APIRoute = async () => {
  const records = (await problems()).map(({ data, body }) => ({
    ...data,
    body,
  }));
  return new Response(renderLlmsTxt(records), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
