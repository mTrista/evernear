import { test, expect } from "vitest";
import matter from "gray-matter";
import { problemFrontmatterSchema } from "../src/lib/schema";
import {
  serializeProblemsJson,
  renderRssXml,
  renderLlmsTxt,
} from "../src/lib/serializers";
const site = "https://evernear.pages.dev";
const entries = ["001-ai-and-planet", "004-tunnels-and-starlink"].map((file) =>
  problemFrontmatterSchema.parse(
    matter.read("src/content/problems/zh/" + file + ".md").data,
  ),
);
test("JSON preserves full records and metadata", () => {
  const result = JSON.parse(serializeProblemsJson(entries, site));
  expect(result).toMatchObject({
    brand: expect.stringContaining("无穷附近"),
    version: expect.any(String),
    generated_at: expect.any(String),
    count: 2,
    items: entries.map((p) => ({
      ...p,
      url: site + "/problems/" + p.slug + "/",
    })),
  });
});
test("RSS escapes every text field and link", () => {
  const special = 'AI & <地球> "热"';
  const rss = renderRssXml(
    [{ ...entries[0], title: special, subtitle: special, tension: special }],
    site + "/a&b",
  );
  expect(rss).toContain('<rss version="2.0">');
  expect(rss.split("AI &amp; &lt;地球&gt; &quot;热&quot;").length).toBe(4);
  expect(rss).toContain("a&amp;b/problems/");
  expect(rss).not.toContain(special);
});
test("agent index includes each item and feed", () => {
  const content = renderLlmsTxt(entries, site);
  for (const path of [
    "/api/problems.json",
    "/rss.xml",
    ...entries.map((p) => "/problems/" + p.slug + "/"),
  ])
    expect(content).toContain(site + path);
  expect(content).toContain("无穷附近");
});
