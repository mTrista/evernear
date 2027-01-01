import { test, expect } from "vitest";
import {
  problemFrontmatterSchema as schema,
  validateUniqueIdentifiers,
} from "../src/lib/schema";

const perspective = {
  stance: "观察",
  summary: "记录",
  sources: [{ title: "资料", url: "https://www.nasa.gov/", kind: "官网" }],
};
const layer = { prompt: "看见什么？", activity: "写下来" };
const draft = {
  id: "001",
  slug: "one",
  title: "为何",
  subtitle: "背景",
  tension: "争议",
  proposer: "匿名",
  tags: ["自然"],
  created_at: "2026-12-31",
  updated_at: "2026-12-31",
  scale: "planet",
  kind: "problem",
  status: "exploring",
  perspectives: [perspective],
  age_layers: {
    kids_3_6: layer,
    kids_7_12: layer,
    adult_tasks: [{ title: "调研", skills: ["记录"], status: "open" }],
  },
};
test("accepts early single-perspective drafts", () =>
  expect(schema.safeParse(draft).success).toBe(true));
test.each(["active", "recruiting"])(
  "%s needs three sourced perspectives",
  (status) => {
    const entry = {
      ...draft,
      status,
      perspectives: [perspective, perspective],
    };
    expect(() => schema.parse(entry)).toThrow(/3/);
    expect(() =>
      schema.parse({
        ...entry,
        perspectives: [...entry.perspectives, { ...perspective, sources: [] }],
      }),
    ).toThrow();
  },
);
test.each([
  { scale: "galaxy" },
  { kind: "story" },
  {
    perspectives: [
      {
        ...perspective,
        sources: [{ ...perspective.sources[0], url: "ftp://localhost" }],
      },
    ],
  },
])("rejects invalid data %j", (change) => {
  expect(schema.safeParse({ ...draft, ...change }).success).toBe(false);
});
test("reports both duplicate keys", () => {
  expect(validateUniqueIdentifiers([draft, draft])).toEqual({
    ok: false,
    errors: [expect.stringContaining("id"), expect.stringContaining("slug")],
  });
});
