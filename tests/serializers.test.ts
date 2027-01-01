import { absoluteUrl, withBase } from "../src/lib/site";
import { afterEach, vi, test, expect } from "vitest";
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


afterEach(() => vi.unstubAllEnvs());
test.each([
  ["/", "https://evernear.pages.dev"],
  ["/evernear", "https://mtrista.github.io/evernear"],
  ["/evernear/", "https://mtrista.github.io/evernear"],
])("builds links for %s at %s", (base, siteUrl) => {
  vi.stubEnv("BASE_URL", base);
  vi.stubEnv("SITE", siteUrl);
  const prefix = new URL(siteUrl).pathname.replace(/\/$/, "");
  expect(withBase("/")).toBe(prefix + "/");
  expect(withBase("atlas/")).toBe(prefix + "/atlas/");
  expect(absoluteUrl(withBase("/atlas/"))).toBe(siteUrl + "/atlas/");
  const json = serializeProblemsJson(entries);
  const rss = renderRssXml(entries);
  const index = renderLlmsTxt(entries);
  for (const content of [json, rss, index]) {
    for (const p of entries)
      expect(content).toContain(siteUrl + "/problems/" + p.slug + "/");
    expect(content).not.toMatch(/evernear\/evernear\/|(?<!:)\/\//);
  }
  expect(rss).toContain("<link>" + siteUrl + "/</link>");
  expect(index).toContain(siteUrl + "/api/problems.json");
  expect(index).toContain(siteUrl + "/rss.xml");
});
