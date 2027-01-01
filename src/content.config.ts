import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { problemFrontmatterSchema } from "./lib/schema";
export const collections = {
  problems: defineCollection({
    loader: glob({
      pattern: "**/*.md",
      base: "./src/content/problems/zh",
      generateId: ({ entry }) => entry,
    }),
    schema: problemFrontmatterSchema,
  }),
};
