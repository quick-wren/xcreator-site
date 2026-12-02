import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// One collection for finance briefs. Files live under
// src/content/briefs/<lang>/<slug>.md ; `lang` is declared in frontmatter
// and must match the directory. Each brief is a focused explainer written
// in our own words: what it is, how it works, why it matters, with every
// factual claim linked to an authoritative source. General financial
// knowledge only — never investment advice or a recommendation.
const briefs = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/briefs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(["zh", "en"]),
    category: z.string(),
    topic: z.string(),
    topicEn: z.string(),
    jurisdiction: z.string(),
    version: z.string(),
    effectiveDate: z.string(), // YYYY-MM-DD — date the figures were current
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

export const collections = { briefs };
