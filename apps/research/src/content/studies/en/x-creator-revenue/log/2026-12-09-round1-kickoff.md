---
title: "Round 1: kickoff post is live, views must come from the account"
lang: en
date: "2026-12-09"
study: x-creator-revenue
step: round1-kickoff
status: pending
conclusion: "The kickoff post is live (2026-12-09 20:47 CST) and matches the draft. 24-hour reading: 23 views (2026-12-10 20:20); views were nearly flat after 12 hours, so the above-average hypothesis is not supported. The second post (value post) went live on 2026-12-10 20:18, first reading 6 views; 21:51 reading 47 views and 2 likes, clearly stronger than the kickoff in the cold-start window."
sources:
  - label: "Kickoff post"
    url: "https://x.com/leo_theoness/status/2130645483823788447"
---

## Observation

Baseline: 10.1K of 500K verified Home Timeline impressions in 90 days; the bottleneck is reach. Round one tests three formats. The first is a build-in-public kickoff post: it announces a 90-day experiment and corrects a widely repeated wrong rule.

## Hypothesis

The kickoff post will earn above the account's recent average of verified impressions: it announces an experiment readers have a reason to follow, and it corrects a counter-intuitive error (the 5 million figure is the closed program).

## Attempt

- Posted the kickoff on 2026-12-09 20:47 CST; the text matches the draft (one missing space before "Original Content Rewards", content unaffected).
- Read the post back through its public link: x_thread exposes only the author's own post text and like counts; reply text is not in its output.
- Switched to the FxTwitter API (same URL with the host replaced by api.fxtwitter.com, fetched with curl): it returns text, timestamp, likes, reposts, views, and more, with no login or key; verified working.

## Result

- The post is live; read about 4 minutes after posting (20:51) via the FxTwitter API: 4 views, 0 likes, 0 replies, 0 reposts, 0 bookmarks.
- At about 21:07 (roughly 20 minutes after posting) the first reply arrived: FxTwitter shows 1 reply and 13 views, 0 likes, 0 reposts. At the time x_thread's replies came back empty, so the account side provided the text via screenshot: 阿拾 @HAOqbvhs (verified) wrote at 21:02 "90天公开试这段勇😆" — a joking, encouraging tone. **Correction (verified 21:29): running x_thread again returned the reply text (replies by others: 阿拾， same reply), so the reply-text measurement constraint is resolved — x_thread can read reply text, with its own caveat that the count is a floor (only replies visible on the public page).** Reading at about 21:29 (roughly 42 minutes after posting): 17 views, 0 likes, 1 reply, 0 reposts, 0 quotes, 0 bookmarks.
- Reading at about 12 hours (2026-12-10 08:54, roughly 12 hours after posting): 21 views, 0 likes, 1 reply, 0 reposts, 0 quotes, 0 bookmarks; followers 4,279 (baseline 4,283, down 4). Still only the one reply from 阿拾 @HAOqbvhs, no new replies.
- Reading at about 17 hours (2026-12-10 13:45): 23 views, 0 likes, 1 reply, 0 reposts, 0 quotes, 0 bookmarks; followers 4,278.
- Reading at about 19 hours 42 minutes (2026-12-10 16:29): 23 views, 0 likes, 1 reply, 0 reposts, 0 quotes, 0 bookmarks; followers 4,277.
- Reading at about 24 hours (2026-12-10 20:20, roughly 23 hours 33 minutes after posting): 23 views, 0 likes, 1 reply, 0 reposts, 0 quotes, 0 bookmarks; followers 4,277. Views rose only from 21 to 23 after the 12-hour mark — nearly flat; the above-average hypothesis is not supported.
- Both measurement constraints are resolved: views come from the FxTwitter API, reply text from x_thread (count is a floor); no account-side reporting needed.
- Next step: the second post went live on 2026-12-10 20:18 (value post: real cost of running the sim on DeepSeek); reading about 2 minutes after posting: 6 views, 0 likes, 0 replies, 0 reposts, 0 quotes, 0 bookmarks; followers 4,277. Cold-start window runs to 22:00 — reply to comments during it; the third post (question post) is planned for 2026-12-11 20:00.
- Reading at 2026-12-10 21:51 (n8n manual run verification): the second post read 47 views, 2 likes, 0 replies, 0 reposts, 0 quotes, 0 bookmarks; followers 4,277. About 1.5 hours after posting it rose from 6 to 47 views with 2 likes — clearly stronger in the cold-start window than the kickoff post. The same run confirmed the kickoff post still flat at 23 views, 1 reply. The n8n workflow now tracks both posts (listed separately, email on any change); next scheduled run 2026-12-11 08:30. Note: a manual run does not persist the baseline, so tomorrow's 08:30 run will compare against the 20:20 baseline once more and may send another email if still above threshold.
