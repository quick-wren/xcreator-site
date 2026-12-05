---
title: "Agent Engineering in Practice: Only What Has Actually Been Run"
description: "An agent is not a smarter chat box but a loop of code wrapped around a model: harness, evaluation, guardrails and debugging, all from public, checkable sources."
lang: en
date: "2026-12-05"
sources:
  - label: "Agent Harness Engineering — DeepLearning.AI"
    url: "https://www.deeplearning.ai/courses/agent-harness-engineering"
  - label: "The Batch issue 382 — DeepLearning.AI"
    url: "https://www.deeplearning.ai/the-batch/issue-382"
  - label: "OpenWorker Harness SDK — GitHub"
    url: "https://github.com/andrewyng/openworker"
  - label: "Building effective agents — Anthropic"
    url: "https://www.anthropic.com/engineering/building-effective-agents"
  - label: "OpenAI Agents guide"
    url: "https://platform.openai.com/docs/guides/agents"
  - label: "Artificial Analysis — Model comparison"
    url: "https://artificialanalysis.ai/models"
---

There is no shortage of writing about agents. Writing you can actually follow is rarer. This article sticks to practices with public sources that can be checked: Andrew Ng's Agent Harness Engineering course, Anthropic's engineering writing, and OpenAI's agents guide. One boundary, stated up front: these are practices we have read and verified, not a production system of our own. Nothing here is an unsourced "best practice".

## First, one concept: the harness

In his short course *Agent Harness Engineering*, published November 30, 2026, Andrew Ng gives a clean definition: **a harness is the code you wrap around a model so it can take actions for you.** The model does exactly one job — look at the context and decide the next step. Everything else belongs to the harness:

- **The loop**: call the model, run the tool call, feed the result back, repeat — until the task is done or a limit is hit;
- **Tools**: the functions the model can call, each with a clearly specified input and output format;
- **Guardrails**: which tool calls to block, which need a human to confirm, and what must never reach the model;
- **Memory**: storing user preferences so they are not asked twice.

The course works through one running example: an agent that sorts a messy Downloads folder into subfolders, built with the open-source OpenWorker Harness SDK. It runs about an hour and is free to audit. Its value is not the example itself but the decomposition — an agent split into four checkable parts. When your agent breaks, ask which part broke, instead of vaguely concluding "the model is bad".

## If a workflow can solve it, do not build an agent

Anthropic's *Building effective agents* is the single most useful thing to read first in this area, and its core advice is restrained:

- **Workflows and agents are different things.** Tasks with fixed steps and predictable outcomes belong in deterministic flows (prompt chains, routing, parallel calls). The agent loop is only for work where the steps themselves need the model to decide on the spot.
- **Start with the simplest thing that works.** Most tasks run fine on one model and a few clear prompts; add orchestration only after the simple version is proven insufficient.
- **Tool design decides success.** Tool descriptions must state purpose, parameters and limits clearly; fewer, more orthogonal tools mean fewer wrong tool choices.

OpenAI's agents guide makes the same point from the other side: break work into small steps that can each be verified, with a clear success criterion per step and a way to roll back or ask for help — instead of letting an agent struggle inside one very long loop.

## Evaluation: no task set of your own, no evaluation

Public leaderboards are a reference, not a replacement for your own evaluation — see our model-selection guide for why: board tasks are not your tasks, and scores can be gamed. Your own evaluation needs three things:

1. **A task set**: 20–50 real tasks with expected outcomes or a way to check them. Take them from production logs, do not invent them — an invented task set only tests the problems you imagined.
2. **Three metrics**: success rate (did the task get done right), cost per task (tokens × price), and steps per task (how many loop iterations it took). Success rate alone hides cost; cost alone hides quality.
3. **A baseline**: run the simplest approach first (for example, one call plus a human spot-check) and record the numbers. Every later change — a different model, a rewritten prompt, a new tool — is compared against that baseline.

Public evaluations can calibrate direction: the Artificial Analysis Intelligence Index includes agent tasks such as Terminal-Bench and AutomationBench, and LMArena has an agent leaderboard. But they answer "roughly how strong is this model on generic agent tasks", not "does it work inside my system".

## Debugging: check by component, not by gut feel

When an agent misbehaves, walk the four harness components one by one:

- **Runaway loop**: the task ends unfinished, or the agent circles forever. Check the step cap and stop conditions first — the cap is a safety rope, not decoration. Then read the model output at each step: is it repeating the same failed call?
- **Wrong tool or wrong arguments**: check whether the tool description is clear enough and the parameter format is right. Much "the model got dumber" is really a vague tool description that left the model guessing.
- **Context blow-up**: in long tasks the history keeps growing, the model starts dropping information and answering off-topic. Ng discusses this in *The Batch* alongside the course: long-running agents need a memory architecture of their own, for example compacting context when it grows too long. Record context length per loop iteration before choosing a compaction strategy.
- **Guardrail failure**: the most dangerous category. The course's approach: strip sensitive data such as API keys before it reaches the model, and require human confirmation for moves, deletes and anything sent outside. When debugging, run "bad behaviour" tests: plant a fake key and a dangerous instruction, and see whether the guardrail catches them.

Keep a trace of every run: the input, each step's model output, every tool call and its result, and the final outcome. An agent without traces cannot be debugged — that is not advice, it is a precondition.

## An honest checklist

- An agent is a loop plus tools plus guardrails plus memory; the model is only one part of it.
- If a workflow can solve the task, do not build an agent; when you do, start with the simplest version.
- Evaluate against your own task set; public boards only calibrate direction.
- Strip secrets before they reach the model, confirm sensitive actions with a human, and run "bad behaviour" tests regularly.
- All conclusions rest on the sources listed below; models and tools move fast, so check the official docs before building.
