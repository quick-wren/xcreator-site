import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// One collection for all law articles. Files live under
// src/content/articles/<lang>/<slug>.md ; `lang` is declared in frontmatter
// and must match the directory.
const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(["zh", "en"]),
    region: z.string(), // e.g. "cn"
    category: z.string(),
    lawName: z.string(),
    lawNameEn: z.string(),
    jurisdiction: z.string(),
    version: z.string(),
    effectiveDate: z.string(), // YYYY-MM-DD
    reviewedDate: z.string(), // YYYY-MM-DD
    sources: z.array(
      z.object({ label: z.string(), url: z.string().url() })
    ),
    faqs: z
      .array(z.object({ q: z.string(), a: z.string() }))
      .default([]),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
