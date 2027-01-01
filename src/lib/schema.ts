import { z } from "zod";
export const SCALES = ["nearby", "city", "planet", "orbit", "cosmos"] as const;
export const SCALE_META = {
  nearby: {
    label: "附近",
    range: "1 m – 1 km",
    description: "家门口的操场、书架与街角",
  },
  city: {
    label: "城市地网",
    range: "1 – 1,000 km",
    description: "道路、隧道与区域能源网",
  },
  planet: {
    label: "行星地球",
    range: "全球尺度",
    description: "气候、生态与共同的知识记忆",
  },
  orbit: {
    label: "近地轨道",
    range: "100 – 36,000 km",
    description: "卫星通信、空间站与轨道治理",
  },
  cosmos: {
    label: "星系宇宙",
    range: "太阳系及更远",
    description: "深空观测与跨行星生活",
  },
};
export const KINDS = ["problem", "future_vision"] as const;
export const STATUSES = ["exploring", "recruiting", "active"] as const;
const text = z.string().trim().min(1);
const url = text.url().regex(/^https?:\/\//i);
const date = z.string().date();
const activity = z.object({ prompt: text, activity: text });
const source = z.object({ title: text, url, kind: text });
export const problemFrontmatterSchema = z
  .object({
    id: text.regex(/^\d{3,}$/),
    slug: text.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
    kind: z.enum(KINDS),
    scale: z.enum(SCALES),
    title: text,
    subtitle: text,
    status: z.enum(STATUSES),
    tags: z.array(text).min(1),
    proposer: text,
    created_at: date,
    updated_at: date,
    tension: text,
    external_explorers: z
      .array(
        z.object({
          title: text,
          provider: text,
          url,
          cn_direct: z.boolean(),
          note: text,
        }),
      )
      .default([]),
    perspectives: z
      .array(
        z.object({
          stance: text,
          summary: text,
          sources: z.array(source).min(1),
        }),
      )
      .min(1),
    age_layers: z.object({
      kids_3_6: activity,
      kids_7_12: activity,
      adult_tasks: z
        .array(
          z.object({
            title: text,
            skills: z.array(text),
            status: z.enum(["open", "in_progress", "done"]),
          }),
        )
        .min(1),
    }),
    linked_projects: z.array(text).default([]),
    contributions: z
      .array(
        z.object({
          author: text,
          role: text,
          project: text,
          type: z.enum(["视角补充", "家庭实践", "费曼分享", "工具/数据"]),
          summary: text,
          link: url,
          date,
        }),
      )
      .default([]),
  })
  .strict()
  .superRefine((item, ctx) => {
    if (item.status !== "exploring" && item.perspectives.length < 3)
      ctx.addIssue({
        code: "custom",
        path: ["perspectives"],
        message: item.status + " 至少需要 3 个有信源的视角",
      });
  });
export type ProblemFrontmatter = z.infer<typeof problemFrontmatterSchema>;
export function validateUniqueIdentifiers(
  items: Pick<ProblemFrontmatter, "id" | "slug">[],
) {
  const errors: string[] = [];
  for (const key of ["id", "slug"] as const) {
    const seen = new Set<string>();
    for (const item of items) {
      if (seen.has(item[key])) errors.push("重复 " + key + " " + item[key]);
      seen.add(item[key]);
    }
  }
  return { ok: !errors.length, errors };
}
