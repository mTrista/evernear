import type { APIRoute } from "astro";
import { serializeProblemsJson } from "../../lib/serializers";
import { problems } from "../../lib/problems";
export const GET: APIRoute = async () => {
  const records = (await problems()).map(({ data, body }) => ({
    ...data,
    body,
  }));
  return new Response(serializeProblemsJson(records), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
};
