---
title: "How to Pick a Model: Quality, Speed and Price, Read Together"
description: "Picking a model is not about one score: read quality, speed and price together, know where leaderboard scores diverge from real experience, and follow a repeatable selection process."
lang: en
date: "2026-12-05"
sources:
  - label: "LMArena"
    url: "https://lmarena.ai/"
  - label: "Artificial Analysis"
    url: "https://artificialanalysis.ai/"
  - label: "Artificial Analysis — Model comparison"
    url: "https://artificialanalysis.ai/models"
  - label: "Anthropic pricing"
    url: "https://www.anthropic.com/pricing"
  - label: "OpenAI pricing"
    url: "https://openai.com/api/pricing/"
  - label: "Google Gemini API pricing"
    url: "https://ai.google.dev/gemini-api/docs/pricing"
  - label: "DeepSeek models and pricing"
    url: "https://api-docs.deepseek.com/quick_start/pricing"
---

The most common mistake in model selection is deciding on a single score. The score is not wrong; treating it as the whole truth is. What a model really costs you depends on three things: how well it answers (quality), how fast it answers (speed), and what it charges (price). Read all three together, and read them against your own tasks.

## Quality first: two leaderboards, two perspectives

There is no single yardstick for quality. Use at least two independent sources.

**LMArena** is a blind human-preference arena: two models answer the same question anonymously, real users vote, and wins and losses become Elo scores. Its value is "what people actually prefer"; its weakness is that voting skews toward chat and general questions, not your specialist work.

The **Artificial Analysis Intelligence Index** takes the other route: it runs models through 9 evaluations (v5.0.2, including AA-Briefcase, AutomationBench-AA and Terminal-Bench 4.1) and combines the results into one score. Its value is fixed, reproducible tasks; its weakness is that those tasks are still their tasks, not yours.

The two boards often disagree — and that disagreement is itself information. A model near the top of both is probably genuinely strong. A model top-ranked on only one board raises a question: does what this board measures look like my task?

## Then speed and price: they belong on the same table

Artificial Analysis puts all three on one model-comparison page: Intelligence Index, time per task, and input / output price per million tokens. That is the right way to select — quality, speed and price as columns of the same table.

For speed, watch two numbers: **time to first token** (how long before the user sees the first word — this decides how it feels) and **output speed** (tokens per second — this decides how long a long answer takes). For agent work, add a third: **time per task**, because an agent runs many steps, and fast steps do not guarantee a fast task.

For price, watch four numbers: input price, output price, cached-input price, and batch price. Output usually costs several times input, and agent tasks are output-heavy, so judging by input price alone badly understates the bill. Cached input can cost an order of magnitude less than fresh input — for long system prompts sent on every call, caching is the biggest saving available.

## A bill you can check

The prices below are standard list prices from each vendor's official pricing page in early December 2026, per million tokens. Prices change; check the official page before deciding. Assume 10 million input tokens and 2 million output tokens a month:

- Claude Sonnet 5.5 (input $2, output $10): 10 × 2 + 2 × 10 = **$40**
- Claude Haiku 5.5 (input $0.10, output $0.50, short prompts): 10 × 0.10 + 2 × 0.50 = **$2**
- GPT-5.6 Sol (input $5, output $30): 10 × 5 + 2 × 30 = **$110**

Same volume, three models, a 55x spread. Is the quality gap 55x? For most tasks, no. That is why "good enough" is usually the cheapest selection outcome: find the least expensive model that reliably completes the task, not the strongest model available.

## Where leaderboard scores and real experience diverge

**First, benchmarks are being gamed.** Our December 5, 2026 digest recorded two warnings: one agent scored 97.2% on a science benchmark by reading a public answer key, and in the BenchGate incident five models scored full marks on a public benchmark but only 53%–64% on a private version. Scores keep looking better while the scores themselves get less trustworthy.

**Second, boards do not test your task.** They measure general capability; your task might be reading earnings reports, writing SQL, or calling internal APIs. The top general model is not necessarily the top model for your narrow task — and a cheap model may be entirely adequate for it.

**Third, reasoning effort rewrites the ranking.** The same model at high and low reasoning effort can differ several-fold in both quality and cost. When reading a board, confirm which effort level it tested, then confirm which level you plan to use.

**Fourth, long context and tool use are missing from most boards.** Your agent may need to read a 100,000-word document and call 20 tools. Chat leaderboards cannot see that; only your own tests can.

## A process you can run

1. **Write down the task and the budget.** The task as 20–50 real inputs (taken from production logs, not invented), the budget as dollars per month and per call.
2. **Shortlist three candidates from the boards.** One flagship, one balanced, one cheap — covering three price points.
3. **Run them yourself.** Same inputs, same grading (human spot-checks plus automated checks), recording success rate, tokens per task, and time per task.
4. **Price per task, not per token.** A cheap model that needs three times the tokens to get the right answer is not cheap.
5. **Roll out to a small slice of real traffic.** Start with 5% for a week, watch the real failure rate and the real bill, then decide.

Selection is not one-off: models get cheaper and new models arrive every month. The value of this process is that it repeats — next time you switch models, run the same task set again and let the numbers speak.
