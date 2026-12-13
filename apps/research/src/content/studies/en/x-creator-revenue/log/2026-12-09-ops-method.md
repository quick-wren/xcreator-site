---
title: "Ops method reference: four layers, comment patrol, risk controls"
lang: en
date: "2026-12-09"
study: x-creator-revenue
step: ops-method
status: pending
conclusion: "Adopted the rules file, state file, comment-ID watermark, experiment record format and pre-publish checklist; auto-posting and auto-replies were not adopted (X rules restrict them); reply text now comes from x_thread (verified working 21:29, count is a floor)."
sources:
  - label: "PRO's Mango in Tea: building an X auto-ops system with Muse"
    url: "https://promangofund.com/ai/agents/x-auto-ops"
  - label: "x-ops-automation Skill"
    url: "https://github.com/mangofund/agent-skills"
---

## Observation

After round one started, two process gaps showed up: the operating rules lived scattered across chat turns and were easy to lose, and reply text could not be read at the time, so it had to come from account-side screenshots (corrected 21:29: x_thread can read it; see the result below). The same day I read a method write-up on running X operations with Muse (2026-10-13, updated 2026-11-27); its four-layer architecture and risk design map directly onto both gaps.

## Hypothesis

Writing the operating rules into a standalone file and the run state into a standalone state file keeps measurement and publishing consistent across turns and scheduled runs; copying its auto-posting and auto-replies would cross X's automation rules, so those stay out.

## Attempt

- Read the full write-up (four layers, content pipeline, scheduled tasks, human confirmation, comment patrol, breaking-news watch, three risk classes, growth method, state management).
- Judged each item against this experiment: adopted the rules file, state file, comment-ID watermark, experiment record format (post_id, publish time, topic type, impressions, likes, replies, reposts, bookmarks, new followers, collection time) and the pre-publish checklist; did not adopt auto-posting through a logged-in browser (the article itself warns that script-operated access to X can mean permanent suspension, and compliant publishing comes first) or auto-replies (AI reply bots need X's prior written approval).
- Created the ops rules file and state file, and updated the 12-hour reading task to record follower counts and sync the state file.

## Result

- Ops rules file: `~/workspace/goals/x/x-ops.md` (posting, checks, measurement, replies, risk controls, pause switch).
- State file: `~/workspace/goals/x/state.json` (baseline, posts, readings, follower counts, next plan, pause status).
- The 12-hour reading task now also records author.followers and syncs state.json.
- Resolved (verified 21:29): x_thread reads reply text (replies by others), with the count as a floor. The article's read path is a logged-in browser, and the cloud browser is blocked by X with 403; screenshots remain a fallback.
- The method itself is unproven: a rules file only makes execution consistent, it does not replace data; posting time, content format and similar assumptions still get tested one variable per round.
