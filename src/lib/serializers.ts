import type { ProblemFrontmatter } from "./schema";
import { SITE, absoluteUrl, escapeXml as xml, kinds } from "./site";
export type ProblemRecord = ProblemFrontmatter & { body?: string };
const brand = SITE.brandZh + " · " + SITE.brandEn;
const base = (url: string) => url.replace(/\/$/, "");
const link = (p: ProblemRecord, site: string) =>
  base(site) + "/problems/" + p.slug + "/";
export function serializeProblemsJson(
  entries: ProblemRecord[],
  siteUrl = absoluteUrl("/"),
) {
  return JSON.stringify(
    {
      version: "1.0",
      brand,
      generated_at: new Date().toISOString(),
      count: entries.length,
      items: entries.map((p) => ({ ...p, url: link(p, siteUrl) })),
    },
    null,
    2,
  );
}
export function renderRssXml(entries: ProblemRecord[], siteUrl = absoluteUrl("/")) {
  const items = entries.map((p) => {
    const url = xml(link(p, siteUrl));
    const description = [p.subtitle, p.tension, p.body]
      .filter(Boolean)
      .join("\n\n");
    return `<item><title>${xml(p.title)}</title><link>${url}</link><guid>${url}</guid>
<pubDate>${new Date(p.updated_at).toUTCString()}</pubDate>
<description>${xml(description)}</description></item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>${xml(brand)}</title><link>${xml(siteUrl)}</link>
<description>${xml(SITE.description)}</description><language>zh-CN</language>
${items.join("\n")}
</channel></rss>`;
}
export function renderLlmsTxt(entries: ProblemRecord[], siteUrl = absoluteUrl("/")) {
  return [
    "# " + brand,
    "",
    "> " + SITE.description,
    "",
    "## 问题与畅想",
    ...entries.map(
      (p) =>
        `- [${p.title}](${link(p, siteUrl)}) — ${kinds[p.kind]} · ${p.subtitle}`,
    ),
    "",
    "## 开放数据",
    "- [JSON](" + base(siteUrl) + "/api/problems.json)",
    "- [RSS](" + base(siteUrl) + "/rss.xml)",
    "",
  ].join("\n");
}
