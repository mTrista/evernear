import type { ProblemFrontmatter } from "./schema";
export const SITE = {
  brandZh: "无穷附近",
  brandEn: "Evernear",
  fullNameEn: "Evernear Commons",
  repo: "mTrista/evernear",
  repoUrl: "https://github.com/mTrista/evernear",
  description:
    "从身边的人和事出发，收集真实世界的复杂问题与未来畅想。留下一手信源，让大人和孩子一起观察、查证、动手实践。",
};
export const kinds = { problem: "真实复杂问题", future_vision: "未来畅想" };
export const statuses = {
  exploring: "思辨中",
  recruiting: "招募共创",
  active: "已有实践",
};
export function scalesOf(p: ProblemFrontmatter) {
  return p.slug === "tunnels-and-starlink"
    ? ([p.scale, "city"] as const)
    : [p.scale];
}
function publicUrl(value?: string) {
  const url = value?.trim();
  return url && /^https?:\/\//i.test(url) && URL.canParse(url) ? url : null;
}
export function getSubmitFormUrl(
  value?: string,
  context?: {
    problemId?: string;
    type?: "problem" | "perspective" | "artifact";
  },
) {
  const url = publicUrl(value);
  if (!url)
    return { url: SITE.repoUrl + "/issues/new/choose", isFallbackGithub: true };
  if (!context) return { url, isFallbackGithub: false };
  const form = new URL(url);
  if (context.problemId) form.searchParams.set("problemId", context.problemId);
  if (context.type) form.searchParams.set("type", context.type);
  return { url: form.href, isFallbackGithub: false };
}
export function getWeKnoraWidgetUrl(value?: string) {
  return publicUrl(value);
}
export function getGithubEditUrl(path: string) {
  return SITE.repoUrl + "/edit/main/" + path;
}
export function escapeXml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  const local = "/" + path.replace(/^\/+/, "");
  if (local === base) return base + "/";
  return local.startsWith(base + "/") ? local : base + local;
}

export function absoluteUrl(path: string) {
  return new URL(import.meta.env.SITE!).origin + withBase(path);
}
