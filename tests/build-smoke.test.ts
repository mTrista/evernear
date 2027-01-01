import { test, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
const read = (path: string) => readFileSync("dist/" + path, "utf8");
test("all launch routes and search assets are built", () => {
  for (const path of [
    "index.html",
    "atlas/index.html",
    "about/index.html",
    "contribute/index.html",
    "api/problems.json",
    "rss.xml",
    "llms.txt",
    "pagefind/pagefind.js",
  ]) {
    expect(read(path).length).toBeGreaterThan(0);
  }
  for (const slug of [
    "ai-and-planet",
    "knowledge-preservation",
    "urban-playgrounds",
    "tunnels-and-starlink",
  ]) {
    const html = read("problems/" + slug + "/index.html");
    expect(html.match(/<section\b/g)).toHaveLength(6);
    expect(html).toContain("data-pagefind-body");
  }
  expect(JSON.parse(read("api/problems.json")).count).toBeGreaterThanOrEqual(4);
});
test("published pages contain no blocked embeds, placeholders or missing links", () => {
  for (const file of readdirSync("dist", {
    recursive: true,
    encoding: "utf8",
  })) {
    if (!/\.(html|json|xml|txt|js|css|svg)$/.test(file)) continue;
    expect(read(file), file).not.toMatch(
      /fonts\.(googleapis|gstatic)\.com|giscus\.app|example\.org|ai\.candobear\.com|href=["']undefined["']|<script\b[^>]*\bsrc=["']\s*["']|<iframe\b/i,
    );
  }
});
