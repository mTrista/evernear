import { test, expect } from "vitest";
import { readdirSync, readFileSync } from "node:fs";
import matter from "gray-matter";
import {
  problemFrontmatterSchema,
  validateUniqueIdentifiers,
} from "../src/lib/schema";

test("all Markdown files are safe, unique and cover launch topics", () => {
  const root = "src/content/problems/zh/";
  const entries = readdirSync(root, { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const raw = readFileSync(root + file, "utf8");
      expect(raw).not.toMatch(/example\.org|ai\.candobear\.com/i);
      const item = problemFrontmatterSchema.parse(matter(raw).data);
      expect(file).toBe(item.id + "-" + item.slug + ".md");
      return item;
    });
  expect(entries.map((e) => e.id)).toEqual(
    expect.arrayContaining(["001", "002", "003", "004"]),
  );
  expect(entries.map((e) => e.scale)).toEqual(
    expect.arrayContaining(["nearby", "planet", "orbit"]),
  );
  expect(entries.some((e) => e.kind === "future_vision")).toBe(true);
  expect(validateUniqueIdentifiers(entries)).toEqual({ ok: true, errors: [] });
});
