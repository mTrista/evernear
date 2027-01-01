import { getCollection } from "astro:content";
import { validateUniqueIdentifiers } from "./schema";
export async function problems() {
  const entries = await getCollection("problems");
  const { errors } = validateUniqueIdentifiers(
    entries.map((entry) => entry.data),
  );
  if (errors.length) throw new Error(errors.join("\n"));
  return entries.sort((a, b) => a.data.id.localeCompare(b.data.id));
}
