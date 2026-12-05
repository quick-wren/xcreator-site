---
title: "Self-Hosting Guide: Running Open Models on Your Own Machine"
description: "When local deployment is worth it, how to size hardware, how to choose between Ollama, llama.cpp, vLLM and LM Studio, and how the cost really adds up."
lang: en
date: "2026-12-05"
sources:
  - label: "Ollama"
    url: "https://ollama.com/"
  - label: "Ollama model library — Qwen3"
    url: "https://ollama.com/library/qwen3"
  - label: "vLLM documentation"
    url: "https://docs.vllm.ai/en/latest/"
  - label: "llama.cpp — GitHub"
    url: "https://github.com/ggml-org/llama.cpp"
  - label: "LM Studio"
    url: "https://lmstudio.ai/"
  - label: "Qwen3-32B — Hugging Face"
    url: "https://huggingface.co/Qwen/Qwen3-32B"
---

Running a model locally has gone from "knows how to compile" to "can type one command". But "it runs" and "it pays off" are two different things. This guide covers how to get started and how to do the accounting. All tool links are at the end; versions and exact flags follow the official docs.

## First question: is it worth running locally?

Local deployment pays off for four reasons. If none of them applies, it probably is not worth the trouble:

- **Privacy**: data never leaves your network — for content that cannot go to the cloud;
- **Offline use**: it works with no connection — for weak or dead networks;
- **High volume**: usage is heavy enough that the API bill exceeds hardware depreciation, so local starts winning;
- **Customisation**: you need custom system prompts, local tools, or fine-tuning on your own data.

If you only ask a few questions now and then, the API is cheaper, faster, and maintenance-free. The real cost of local deployment is not the graphics card — it is the upkeep afterwards: drivers, model updates, quantised builds, troubleshooting. All of it is your time.

## Hardware: pick the model first, then the machine

Do not reverse the order: choose the model, see how much VRAM it needs, then choose the machine.

- **7–8B small models**: run on a consumer GPU and are the workhorse for getting started and everyday questions. The Ollama model library lists models such as Qwen3 at this size.
- **30B-class mid-size models**: Qwen3-32B on Hugging Face is an example — they need more VRAM or multiple cards, and suit local work where quality matters.
- **70B and above**: usually multi-card or server-grade setups. On a personal machine this is more "it runs" than "it runs well".

Quantisation is the key variable: a 4-bit quantised build of the same model uses less than half the VRAM of the full-precision version, usually with acceptable quality loss. Before downloading, check the quantised builds and approximate VRAM needs on the model page or the Ollama library, and compare against your own GPU — pick the model before buying the card.

One rule of thumb: **when VRAM is short, step down a model size rather than forcing a big model in.** A fluent 8B model beats a 32B model that produces two words a second.

## Four frameworks, how to choose

- **Ollama**: the simplest starting point. One command pulls a model, one command starts chatting; available for Mac, Windows and Linux, and right for personal daily use. For example, `ollama run qwen3:8b` pulls Qwen3's 8B build and starts a chat; models and tags are listed in the [Ollama model library](https://ollama.com/library/qwen3).
- **LM Studio**: pick this if you want a graphical interface. A few clicks download a model, tune parameters and start a local server — for users who would rather not touch the command line.
- **llama.cpp**: the lowest-level option. It supports CPU inference and quantisation, and underpins many other tools; for tinkerers, or machines without a good GPU.
- **vLLM**: pick this when the model has to serve others. Built for high-throughput production inference with continuous batching — right for exposing a model as an internal API for several people or applications.

In short: personal use, Ollama or LM Studio; tinkering, llama.cpp; serving, vLLM.

## Cost: do not count electricity alone

Local cost has three parts:

1. **Hardware depreciation**: the GPU is the big item; spread over three years into a monthly figure;
2. **Electricity**: a GPU under inference load draws real power, and that adds up over months;
3. **Your time**: maintenance, troubleshooting and upgrades all cost time.

Compare against the API on the same task: add the three local parts for a month, divide by monthly calls, and you have a "local cost per call" to set against the API's cost per call. The heavier the usage, the more local wins; the lighter the usage, the more the API wins. There is no universal answer — only your own numbers.

## Getting-started checklist

1. Confirm one reason to run locally (privacy, offline use, high volume, customisation — at least one).
2. Pick a model from the Ollama library or a Hugging Face model page, and confirm the quantised build and VRAM needs.
3. Install a framework: Ollama or LM Studio for personal use, vLLM for serving.
4. Get it running: start with a chat, then test it on a real task.
5. Do the accounting: compare the three cost parts above against the API, then decide for the long term.
6. Models and frameworks move fast — commands and flags follow the official docs.
