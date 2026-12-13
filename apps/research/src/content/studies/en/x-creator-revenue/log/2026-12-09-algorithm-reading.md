---
title: "Algorithm code check: weights, cold start, and spam labels (2026-12-09 code)"
lang: en
date: "2026-12-09"
study: x-creator-revenue
step: algorithm-reading
status: pending
conclusion: "Most claims check out against the 2026-12-09 code; the key correction is that the cold-start follower cap rose from 1,000 to 50,000, so an account with 4,283 followers is still inside the lift, but the window is only 2 hours and under 200 Home impressions; five weights changed since September; the engagement-bait trigger for SPAM_HIGH_RECALL and the drop effect of COPYPASTA_SPAM are not directly confirmed in the open code."
sources:
  - label: "xai-org/x-algorithm repository"
    url: "https://github.com/xai-org/x-algorithm"
  - label: "home-mixer/params/param.rs (current weights)"
    url: "https://github.com/xai-org/x-algorithm/blob/main/home-mixer/params/param.rs"
  - label: "home-mixer/params/param.rs, commit 42266f3 (synced 2026-09-16)"
    url: "https://raw.githubusercontent.com/xai-org/x-algorithm/42266f3/home-mixer/params/param.rs"
  - label: "home-mixer/scorers/author_cold_start.rs"
    url: "https://github.com/xai-org/x-algorithm/blob/main/home-mixer/scorers/author_cold_start.rs"
  - label: "xai-value-model/scoring.rs"
    url: "https://github.com/xai-org/x-algorithm/blob/main/xai-value-model/scoring.rs"
  - label: "vm-ranker/params.rs"
    url: "https://github.com/xai-org/x-algorithm/blob/main/vm-ranker/params.rs"
  - label: "botmaker-rules/scarecrow/bot/PinnedLowQualityOrBadUrl.bot"
    url: "https://github.com/xai-org/x-algorithm/blob/main/botmaker-rules/scarecrow/bot/PinnedLowQualityOrBadUrl.bot"
  - label: "botmaker-rules/scarecrow/bot/BBQDuplicateTextProd.bot"
    url: "https://github.com/xai-org/x-algorithm/blob/main/botmaker-rules/scarecrow/bot/BBQDuplicateTextProd.bot"
  - label: "abuse-enforcement-service/service-lib/rules/enforcement_post.yaml"
    url: "https://github.com/xai-org/x-algorithm/blob/main/abuse-enforcement-service/service-lib/rules/enforcement_post.yaml"
  - label: "visibility-filtering/rules/tweet_rules.rs"
    url: "https://github.com/xai-org/x-algorithm/blob/main/visibility-filtering/rules/tweet_rules.rs"
  - label: "grox/flows/reply_spam/task_write.py"
    url: "https://github.com/xai-org/x-algorithm/blob/main/grox/flows/reply_spam/task_write.py"
  - label: "PokeIndie: X Monetization for Indie Devs"
    url: "https://pokeindie.com/blog/x-monetization-500k-verified-home-timeline-impressions-indie-devs"
  - label: "pedrobrauner.com: The New Open-Source X Algorithm"
    url: "https://www.pedrobrauner.com/lab/x-algorithm/"
  - label: "FounderOmni: Probable Spam on X"
    url: "https://founderomni.com/blog/probable-spam-on-x-what-the-public-code-reveals/"
---

## Observation

The baseline is already measured: the account @leo_theoness has 4,283 followers and 2,858 verified followers, Premium is subscribed, and 90-day verified Home Timeline impressions stand at only 10.1K against the 500K bar — a gap of about 489.9K. The audience is not the problem (verified followers are 67% of the total, 85% of followers were active in the last 24 hours), yet recent impressions fell 56% and reposts and shares are both zero. The bottleneck is distribution: posts are not being shown to enough verified users.

Round 1 of the experiment is already running — the kickoff post went out on 2026-12-09. But before posting more, I wanted to verify the "rules of posting" against the code itself instead of copying numbers circulating online.

## Hypothesis

If the weights, discounts, and cold-start rules written in X's public recommendation code are real, then designing posts around them — asking for replies and copy-link shares, avoiding negative feedback, staying clear of spam labels — should earn verified Home Timeline impressions faster than posting by feel. One premise to test was that the cold start only supports authors under 1,000 followers, so this account at 4,283 followers would be past the cap and out of the lift.

## Attempt

- I read X's public recommendation-algorithm repository, xai-org/x-algorithm (the new version published in January 2026; the old twitter/the-algorithm repository is from 2023 and outdated, so I did not use it). I read HEAD as of 2026-12-09, commit b69f594d9f89fbf80c45f57fc27737135c07f450 (2026-12-09 08:11 UTC); the parameter file header states last sync 2026-12-09T00:49:33Z.
- Files read in full: home-mixer/params/param.rs (current weights), home-mixer/scorers/author_cold_start.rs (cold start), home-mixer/scorers/value_model.rs, xai-value-model/scoring.rs, weights.rs, and inputs.rs (scoring and offset), vm-ranker/params.rs (the parameters the ranking service actually scores with), home-mixer/params/config.rs (the 48-hour cap), home-mixer/filters/age_filter.rs and fair_share_ranking_filter.rs, home-mixer/models/brand_safety.rs. The scoring logic that used to live in ranking_scorer.rs has moved to xai-value-model/scoring.rs in a refactor; the numbers are unchanged.
- For spam labels I read PinnedLowQualityOrBadUrl.bot and BBQDuplicateTextProd.bot under botmaker-rules/scarecrow/bot/, abuse-enforcement-service/service-lib/rules/enforcement_post.yaml, visibility-filtering/rules/tweet_rules.rs, and plan_reply_ranking.py and task_write.py under grox/flows/reply_spam/.
- I checked each claim against four independent code readings from October–December 2026 (PokeIndie, pedrobrauner, FounderOmni, and a November 2026 reading on links).
- To tell "the write-ups were wrong" apart from "the code changed", I also pulled param.rs at commit 42266f3, synced 2026-09-16 — the snapshot those write-ups were pinned to.

## Result

### Positive weights: mostly confirmed; five values changed since September

| Action | Claimed | Code (2026-12-09) | Verdict |
| --- | --- | --- | --- |
| Share via copy link | 20 | ShareViaCopyLinkWeight 20.0 | Confirmed |
| Mutual-follow reply | 20 (reply 5 + mutual boost 15) | ReplyWeight 5.0 + BidirectionalFollowReplyWeightBoost 15.0 | Confirmed |
| Reply | 5 | ReplyWeight 5.0 | Confirmed |
| Quote | 5 | QuoteWeight 5.0 | Confirmed |
| Share via DM | 5 | ShareViaDmWeight 5.0 | Confirmed |
| Follow author | 4 | FollowAuthorWeight 4.0 | Confirmed |
| Share | 2 | ShareWeight 2.118 | Corrected (2.0 in September) |
| Retweet | 1 | RetweetWeight 1.0 | Confirmed |
| Like | 0.5 | FavoriteWeight 0.708 | Corrected (0.5 in September) |
| Click | 0.4 | ClickWeight 0.274 | Corrected (0.4 in September) |
| Open link | 0.2 | OpenLinkWeight 0.2 | Confirmed |
| Dwell | 0.05 | DwellWeight 0.05 | Confirmed |
| Dwell per second | 0.004 | ContDwellTimeWeight 0.0075 | Corrected (0.004 in September) |

Two details: the mutual-follow boost applies only to **original posts** by mutual-follow authors (`bidirectional_boost_eligible` requires not a reply, not a repost, and a mutual follow); the mutual-follow dwell boost is 0 (`BidirectionalFollowDwellWeightBoost = 0.0`), so there is no extra dwell reward. Dwell enters as its own term, `0.0075 × dwell seconds`, in the default additive ("weighted") mode; in multiplicative mode it is `time_factor = 1 + 0.0075 × dwell seconds`.

### Negative weights: confirmed, except one mute/block mix-up

| Action | Claimed | Code (2026-12-09) | Verdict |
| --- | --- | --- | --- |
| Report | -234 | ReportWeight -234.0 | Confirmed |
| Block author | -58.8 | MuteAuthorWeight -58.8; BlockAuthorWeight -31.2 | Corrected: -58.8 is **muting** the author; blocking is -31.2 |
| Not interested | -43.2 | NotInterestedWeight -55.72 | Corrected (-43.2 in September) |
| Block | -31.2 | BlockAuthorWeight -31.2 | Confirmed |
| Not dwelled (scrolled past) | — | NotDwelledWeight -0.02 | Extra item found in the code |

### How scoring works: weights multiply predicted probabilities, not counts

The comment blocks in param.rs and scoring.rs state it verbatim: each weight multiplies the model's **predicted probability** of that action (P(favorite), P(repost), …) or a continuous value such as watch time — not raw engagement counts. The comment also warns against arithmetic like "one report cancels 468 likes": the base rate of reports is more than 1,000× lower than that of likes, so that conversion is meaningless.

Net-negative posts are pushed below all positive posts — confirmed: `offset_score` compresses negative combined scores into [0, 0.001) while positive scores get +0.001 (`NEGATIVE_SCORES_OFFSET = 0.001`), so no negative post can outrank any positive one.

### Multipliers: out-of-network discount and author diversity confirmed

| Multiplier | Claimed | Code | Verdict |
| --- | --- | --- | --- |
| Out-of-network discount | ×0.75 | vm-ranker/params.rs: `OonWeightFactor = 0.75` (topic out-of-network ×0.5) | Confirmed |
| Author diversity, 2nd post | ×0.625 | Decay 0.5, floor 0.25: (1-0.25)×0.5 + 0.25 = 0.625 | Confirmed |
| Author diversity, 3rd post | ×0.4375 | (1-0.25)×0.25 + 0.25 = 0.4375 | Confirmed |
| Diversity floor | 0.25 | AuthorDiversityFloor 0.25 | Confirmed |

One caveat: these diversity parameters come from vm-ranker/params.rs (the parameters the ranking service actually scores with, `EnableAuthorDiversity = true`); home-mixer's `weights_for` hardcodes diversity off (enabled false, decay 1.0, floor 1.0). The two paths disagree in the open code; 0.625 / 0.4375 follow the vm-ranker values.

### Cold start: the premise is overturned — this account is still inside the lift, but the window is much tighter

This is the biggest correction of the check. The write-ups (pinned to the 2026-09-16 snapshot) against the current code:

| Condition | Claimed (2026-09-16) | Code (2026-12-09) |
| --- | --- | --- |
| Author follower cap | ≤ 1,000 | ColdStartFollowerCap = **50,000** |
| Home impression cap | < 1,000 | ColdStartImpressionThreshold = **200** |
| Post age | Within 48 hours | ColdStartMaxPostAgeSecs = 7,200 s = **2 hours** |
| Lift target rank | Around 16th | Target rank drawn randomly between 15 and 16 (around 16th) |

The other conditions are unchanged: original posts only (no replies or reposts), author followers within the cap, readable language, the post already ranking near the top of the candidate pool; each request picks among eligible posts by Thompson sampling (favorite-rate prior, Beta(0.75, 49.25)).

**What this means for this account: 4,283 followers < 50,000, so the cold-start lift applies.** The premise that the account had outgrown the lift was wrong — not because the write-ups were wrong, but because the code raised the cap 50× between September and December. The window is far tighter than assumed, though: a post can only be lifted within 2 hours of publishing and under 200 Home impressions; after 2 hours that channel closes.

### 48-hour For You expiry: confirmed

`MAX_POST_AGE = 48 × 60 × 60` (config.rs), applied by AgeFilter in the candidate pipeline; SimClusters candidate age is also capped at 48 hours. A post leaves the For You candidate pool 48 hours after publishing.

### Spam labels: all three chains exist in the code; two trigger details are not fully confirmed

| Label | Trigger (code) | Effect (code) | Verdict |
| --- | --- | --- | --- |
| SPAM_HIGH_RECALL (post / account) | Pinned post whose links resolve to a BAD or LOW_QUALITY reputation verdict (rule 20719, account-level, 1 week); gibberish posts, fast-reply spam, anchor-campaign posts, SpamEmbeddingPtosDistilled (enforcement_post.yaml; first two 30 days) | tweet_rules.rs: a post with this label is dropped for non-authors, and also dropped for non-followers | Confirmed |
| COPYPASTA_SPAM | Duplicate-text clusters (rule 21711, BBQDuplicateTextProd: judged on unigrams and CJK characters) | The label itself is confirmed; no drop rule for it was found in tweet_rules.rs, so its drop-from-recommendations effect could not be located in the open visibility rules | Label confirmed, drop effect unconfirmed |
| RISKY_HIGH_VIZ_REPLY (reply) | A reply scored 0.0 by Grox (task_write.py: `score == 0.0` triggers the label; high-PageRank users, grey-badge accounts, and test users are exempt); llm_slop_post also gets this label (30 days) | tweet_rules.rs: a reply with this label is dropped for non-followers | Confirmed |

"Like-and-repost to win" style engagement bait triggering SPAM_HIGH_RECALL: several code readings agree Grox flags engagement bait and engagement farming as SPAM_HIGH_RECALL, but the Grox classifier prompts are withheld, so no direct chain exists in the open code — **unconfirmed**, treated as high risk rather than as a confirmed conclusion.

### Premium / verified authors: no ranking boost in the code

No Premium or verified-author boost was found in home-mixer's scorers and models or in vm-ranker's parameters; "premium" in home-mixer appears only in ads-injection logging, feature-switch test fixtures, and ads user loading (Premium users skip ads). Premium is the ticket into the program, not a distribution boost.

### What this changes for the experiment plan

- **The cold start is available, but only inside a 2-hour window.** Keep one fresh original post live so it is lift-eligible in its first 2 hours and under 200 Home impressions; after 2 hours, or past 200 Home impressions, the lift is gone. Plan posting in 48-hour cycles, but treat the first 2 hours of each post as the decisive period.
- **Design posts for replies and copy-link shares.** Copy-link share is 20, a mutual-follow reply is 20, plain replies, quotes, and DM shares are 5 each; a like is only 0.708, so about 28 likes carry the weight of one copy-link share. Question posts and share-worthy value posts come before showcase posts.
- **Do not post in bursts.** A same-author second post in one feed load is worth 0.625, a third 0.4375; space original posts apart instead of stacking them.
- **Avoid list:** no short or tracking links in the pinned post (a low-quality verdict puts SPAM_HIGH_RECALL on the whole account for a week); no repeated copy (COPYPASTA_SPAM); no promotional replies under unrelated big accounts (a 0-score reply gets RISKY_HIGH_VIZ_REPLY and becomes invisible to non-followers); no "like and repost to win" engagement bait (readings point to SPAM_HIGH_RECALL; not directly confirmed in code, but the risk is clear).
- **Numbers expire.** Between September and December, five weights and all three cold-start parameters changed; figures quoted from September snapshots can no longer be used as-is. Re-read the current param.rs before adjusting the posting strategy again.
