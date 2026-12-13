import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// One study = one niche problem followed over time. The overview lives at
// src/content/studies/<lang>/<slug>/index.md ; `lang` is declared in
// frontmatter and must match the directory. Status drives the home page:
// in-progress studies first, terminal states settle below.
// Study status vocabulary (rigour: a study ends in a verdict, not a vibe):
//   in-progress — still being worked on
//   verified   — the study's claim held up under testing
//   falsified  — the hypothesis was disproven (a negative result is a result)
//   completed  — finished without a validation claim (e.g. a deployment log)
//   paused / abandoned — set aside, or dropped
const study = defineCollection({
  loader: glob({ pattern: "**/index.md", base: "./src/content/studies" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(["zh", "en"]),
    status: z.enum([
      "in-progress",
      "verified",
      "falsified",
      "completed",
      "paused",
      "abandoned",
    ]),
    domain: z.string(),
    started: z.string(), // YYYY-MM-DD
    updated: z.string(), // YYYY-MM-DD
    tags: z.array(z.string()).default([]),
    sources: z
      .array(z.object({ label: z.string(), url: z.string().url() }))
      .default([]),
  }),
});

// One log entry = one dated step of a study. Files live at
// src/content/studies/<lang>/<slug>/log/<YYYY-MM-DD>-<step>.md ;
// `study` names the slug it belongs to.
//
// Evidence and judgement are kept apart on purpose:
// - the body holds the evidence and method in four fixed sections —
//   observation (phenomenon / data), hypothesis, attempt (written so
//   someone else can reproduce it), result (data, in tables where it fits)
// - the frontmatter holds the judgement: `status` states what this step
//   proves (verified / pending / falsified) and `conclusion` states it in
//   one or two sentences. The layout renders the conclusion as a separate
//   verdict box, never mixed into the evidence.
// - `sources` lists the evidence behind the numbers in this step; every
//   figure must trace to one. Only verified facts; no real IPs, emails,
//   keys or account IDs.
const log = defineCollection({
  loader: glob({ pattern: "**/log/*.md", base: "./src/content/studies" }),
  schema: z.object({
    title: z.string(),
    lang: z.enum(["zh", "en"]),
    date: z.string(), // YYYY-MM-DD
    study: z.string(), // slug of the parent study
    step: z.string(), // short slug for the step, e.g. "first-screening"
    status: z.enum(["verified", "pending", "falsified"]),
    conclusion: z.string(),
    sources: z
      .array(z.object({ label: z.string(), url: z.string().url() }))
      .default([]),
  }),
});


// Paper readings: structured close readings of frontier papers in two
// tracks — AI deployment (落地) and AI safety (安全, defensive side only).
// Files live under src/content/papers/<lang>/<slug>.md. Frontmatter holds
// the verdict layer (one-line conclusion, claims vs independent checks);
// the body follows the fixed section template in the reading layout.
const paper = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/papers" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(["zh", "en"]),
    date: z.string(),
    track: z.enum(["deployment", "safety"]),
    paperTitle: z.string(),
    authors: z.string(),
    venue: z.string(),
    published: z.string(),
    paperUrl: z.string().url(),
    conclusion: z.string(),
    keyNumbers: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
    claims: z.array(z.string()).default([]),
    independent: z.array(z.string()).default([]),
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { study, log, paper };
