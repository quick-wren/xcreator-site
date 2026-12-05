import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// One collection for daily digests. Files live under
// src/content/digest/<lang>/<YYYY-MM-DD>.md ; `lang` is declared in
// frontmatter and must match the directory. Each item is a short summary
// written in our own words, a source link, and one line on why it matters.
const digest = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/digest" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(["zh", "en"]),
    date: z.string(), // YYYY-MM-DD
    sources: z.array(
      z.object({ label: z.string(), url: z.string().url() })
    ),
    items: z.array(
      z.object({
        title: z.string(),
        summary: z.string(),
        why: z.string(),
        sourceLabel: z.string(),
        sourceUrl: z.string().url(),
      })
    ),
  }),
});

// Deep dives: long-form articles. Files live under
// src/content/deep/<lang>/<slug>.md ; schema mirrors digest minus the
// per-item list — the article body is the Markdown content itself.
const deep = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/deep" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(["zh", "en"]),
    date: z.string(), // YYYY-MM-DD
    sources: z.array(
      z.object({ label: z.string(), url: z.string().url() })
    ),
  }),
});

export const collections = { digest, deep };
