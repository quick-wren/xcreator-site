---
title: "算法代码核查：权重、冷启动与垃圾标签（2026-12-09 代码）"
lang: zh
date: "2026-12-09"
study: x-creator-revenue
step: algorithm-reading
status: pending
conclusion: "大部分说法在 2026-12-09 的代码里得到证实；关键修正是冷启动上限已从 1,000 提到 50,000 粉丝——4,283 粉丝的账号仍在扶持范围内，但窗口只有 2 小时且少于 200 次首页浏览；点赞、点击、分享等 5 个权重自 9 月以来已变；互动诱饵触发 SPAM_HIGH_RECALL 与 COPYPASTA_SPAM 的丢推荐效果未在公开代码中直接证实。"
sources:
  - label: "xai-org/x-algorithm 仓库"
    url: "https://github.com/xai-org/x-algorithm"
  - label: "home-mixer/params/param.rs（当前权重）"
    url: "https://github.com/xai-org/x-algorithm/blob/main/home-mixer/params/param.rs"
  - label: "home-mixer/params/param.rs，commit 42266f3（2026-09-16 同步）"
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
  - label: "PokeIndie：X Monetization for Indie Devs"
    url: "https://pokeindie.com/blog/x-monetization-500k-verified-home-timeline-impressions-indie-devs"
  - label: "pedrobrauner.com：The New Open-Source X Algorithm"
    url: "https://www.pedrobrauner.com/lab/x-algorithm/"
  - label: "FounderOmni：Probable Spam on X"
    url: "https://founderomni.com/blog/probable-spam-on-x-what-the-public-code-reveals/"
---

## 现象

基线已经量过：账号 @leo_theoness 有 4,283 粉丝、2,858 认证粉丝，Premium 已订阅，90 天认证首页浏览量只有 10.1K，离 50 万门槛还差约 489.9K。粉丝质量不差（认证粉丝占 67%，24 小时活跃粉丝占 85%），近期浏览量却环比 -56%，转发与分享都是 0。瓶颈不在受众，在触达——帖子没有被推给足够多的认证用户。

第一轮实验已经启动：2026-12-09 发了启动帖。但在继续发之前，我想先把“按什么规则发帖”这件事从代码里核实一遍，而不是照着网上流传的数字照做。

## 假设

如果 X 公开的推荐代码里写明的权重、折扣与冷启动规则属实，那么按这些规则设计帖子——多要回复与复制链接分享、少吃负反馈、避开垃圾标签——就能比凭感觉发帖更快拿到认证首页浏览量。另外一个待验证的前提是：冷启动只扶持 1,000 粉丝以下的作者，本账号 4,283 粉丝已经超标，扶持不适用。

## 尝试

- 读了 X 公开的推荐算法仓库 xai-org/x-algorithm（2026 年 1 月发布的新版；旧仓库 twitter/the-algorithm 是 2023 年的，已过时，没有采用）。读的是 2026-12-09 的 HEAD，commit b69f594d9f89fbf80c45f57fc27737135c07f450（2026-12-09 08:11 UTC）；参数文件头标注最后同步 2026-12-09T00:49:33Z。
- 重点读的文件：home-mixer/params/param.rs（当前权重）、home-mixer/scorers/author_cold_start.rs（冷启动）、home-mixer/scorers/value_model.rs、xai-value-model/scoring.rs 与 weights.rs、inputs.rs（计分与偏移）、vm-ranker/params.rs（排序服务实际使用的参数）、home-mixer/params/config.rs（48 小时上限）、home-mixer/filters/age_filter.rs 与 fair_share_ranking_filter.rs、home-mixer/models/brand_safety.rs。计分逻辑原来在 ranking_scorer.rs，仓库重构后已移到 xai-value-model/scoring.rs，数值未变。
- 垃圾标签部分读了 botmaker-rules/scarecrow/bot/ 下的 PinnedLowQualityOrBadUrl.bot 与 BBQDuplicateTextProd.bot、abuse-enforcement-service/service-lib/rules/enforcement_post.yaml、visibility-filtering/rules/tweet_rules.rs，以及 grox/flows/reply_spam/ 下的 plan_reply_ranking.py 与 task_write.py。
- 对照了四份 2026 年 10–12 月的独立代码解读（PokeIndie、pedrobrauner、FounderOmni，以及一篇 2026-11-04 的链接影响解读），逐项核对说法。
- 为区分“资料写错了”还是“代码改了”，又拉了 2026-09-16 同步的 commit 42266f3 的 param.rs 做对照——多份资料正是按这个快照写的。

## 结果

### 正权重：大体证实，5 个数值自 9 月以来已变

| 行为 | 资料说法 | 代码（2026-12-09） | 结论 |
| --- | --- | --- | --- |
| 复制链接分享 | 20 | ShareViaCopyLinkWeight 20.0 | 证实 |
| 互关回复 | 20（回复 5 + 互关加成 15） | ReplyWeight 5.0 + BidirectionalFollowReplyWeightBoost 15.0 | 证实 |
| 普通回复 | 5 | ReplyWeight 5.0 | 证实 |
| 引用 | 5 | QuoteWeight 5.0 | 证实 |
| 私信分享 | 5 | ShareViaDmWeight 5.0 | 证实 |
| 关注作者 | 4 | FollowAuthorWeight 4.0 | 证实 |
| 分享 | 2 | ShareWeight 2.118 | 修正（9 月是 2.0） |
| 转发 | 1 | RetweetWeight 1.0 | 证实 |
| 点赞 | 0.5 | FavoriteWeight 0.708 | 修正（9 月是 0.5） |
| 点击 | 0.4 | ClickWeight 0.274 | 修正（9 月是 0.4） |
| 打开链接 | 0.2 | OpenLinkWeight 0.2 | 证实 |
| 停留 | 0.05 | DwellWeight 0.05 | 证实 |
| 每秒停留 | 0.004 | ContDwellTimeWeight 0.0075 | 修正（9 月是 0.004） |

两点细节：互关加成只适用于互关作者的**原创帖**（`bidirectional_boost_eligible` 要求非回复、非转发、作者互关）；互关的停留加成是 0（`BidirectionalFollowDwellWeightBoost = 0.0`），没有额外奖励。停留的计入方式：默认的 additive（weighted）模式下是独立一项 `0.0075 × 停留秒数`；multiplicative 模式下则是 `time_factor = 1 + 0.0075 × 停留秒数`。

### 负权重：证实为主，一处是静音与屏蔽的混淆

| 行为 | 资料说法 | 代码（2026-12-09） | 结论 |
| --- | --- | --- | --- |
| 举报 | -234 | ReportWeight -234.0 | 证实 |
| 屏蔽作者 | -58.8 | MuteAuthorWeight -58.8；BlockAuthorWeight -31.2 | 修正：-58.8 是**静音**作者，屏蔽是 -31.2 |
| 不感兴趣 | -43.2 | NotInterestedWeight -55.72 | 修正（9 月是 -43.2） |
| 拉黑 | -31.2 | BlockAuthorWeight -31.2 | 证实 |
| 未停留（滑过） | — | NotDwelledWeight -0.02 | 代码里另有此项 |

### 计分机制：权重乘的是预测概率，不是互动数

param.rs 与 scoring.rs 的注释原文写明：每个权重乘的是模型预测的**概率**（P(点赞)、P(转发)……）或连续值（如观看时长），不是原始互动数。注释还特意提醒：不要算“一次举报抵消 468 个赞”——举报的基础概率比点赞低 1,000 倍以上，这种换算没有意义。

净负分帖子被压到所有正分帖子之下，证实：`offset_score` 把负分压缩进 [0, 0.001) 区间，正分则加 0.001（`NEGATIVE_SCORES_OFFSET = 0.001`），负分再高也排不到任何正分帖子前面。

### 乘数：非关注者折扣与作者多样性证实

| 乘数 | 资料说法 | 代码 | 结论 |
| --- | --- | --- | --- |
| 非关注者折扣 | ×0.75 | vm-ranker/params.rs：`OonWeightFactor = 0.75`（话题类非关注者 ×0.5） | 证实 |
| 作者多样性第 2 条 | ×0.625 | 衰减 0.5、下限 0.25：(1-0.25)×0.5 + 0.25 = 0.625 | 证实 |
| 作者多样性第 3 条 | ×0.4375 | (1-0.25)×0.25 + 0.25 = 0.4375 | 证实 |
| 多样性下限 | 0.25 | AuthorDiversityFloor 0.25 | 证实 |

注意：上述多样性参数来自 vm-ranker/params.rs（排序服务实际使用的参数，`EnableAuthorDiversity = true`）；home-mixer 的 `weights_for` 里写死的是关闭状态（enable false、衰减 1.0、下限 1.0）。两条路径在公开代码里不一致，0.625 / 0.4375 以 vm-ranker 的值为准。

### 冷启动：前提被推翻——本账号仍在扶持范围内，但窗口大幅收窄

这是本次核查最大的修正。资料说法（按 2026-09-16 快照）与当前代码对照：

| 条件 | 资料说法（2026-09-16） | 代码（2026-12-09） |
| --- | --- | --- |
| 作者粉丝上限 | ≤ 1,000 | ColdStartFollowerCap = **50,000** |
| 首页浏览上限 | < 1,000 | ColdStartImpressionThreshold = **200** |
| 帖子年龄 | 48 小时内 | ColdStartMaxPostAgeSecs = 7,200 秒 = **2 小时** |
| 抬升目标名次 | 约第 16 名 | 目标名次随机取在第 15–16 名之间（约第 16 名） |

其他条件不变：只扶持原创帖（不含回复与转发）、作者粉丝数在上限内、语言可读、帖子自身排名已进入候选池前列；每次请求在合格帖中用 Thompson 采样挑选（以点赞率为先验，Beta(0.75, 49.25)）。

**对本账号的含义：4,283 粉丝 < 50,000，冷启动扶持适用。** 原先“已超上限、扶持不适用”的前提是错的——错不在资料，而在代码 9 月到 12 月之间把上限提了 50 倍。但窗口比原来想的紧得多：帖子只有在发布后 2 小时内、且首页浏览少于 200 次时才有机会被抬升；2 小时一过，这条扶持通道就关闭了。

### 48 小时 For You 过期：证实

`MAX_POST_AGE = 48 × 60 × 60`（config.rs），AgeFilter 在候选管线里按此过滤；SimClusters 的候选年龄上限也是 48 小时。帖子发布 48 小时后不再进入 For You 候选池。

### 垃圾标签：三条链路都在代码里，触发细节有两处未完全证实

| 标签 | 触发（代码） | 后果（代码） | 结论 |
| --- | --- | --- | --- |
| SPAM_HIGH_RECALL（帖子/账号） | 置顶帖链接经声誉判定为 BAD 或 LOW_QUALITY（规则 20719，账号级，有效期 1 周）；无意义文本、快速回复垃圾、锚定营销帖、SpamEmbeddingPtosDistilled（enforcement_post.yaml，前两项 30 天） | tweet_rules.rs：带此标签的帖子对非作者直接丢弃；对非关注者也丢弃 | 证实 |
| COPYPASTA_SPAM | 重复文案聚类（规则 21711，BBQDuplicateTextProd：按 unigram 与 CJK 字符判重） | 标签本身证实；但在 tweet_rules.rs 里没有找到针对它的丢弃规则，其丢推荐的效果未在公开可见性规则中定位 | 标签证实，丢推荐效果未证实 |
| RISKY_HIGH_VIZ_REPLY（回复） | 回复的 Grox 评分为 0 分（task_write.py：`score == 0.0` 即打标签；高 PageRank 用户、灰标账号、测试账号豁免）；另有 llm_slop_post 也会打此标签（30 天） | tweet_rules.rs：带此标签的回复对非关注者丢弃 | 证实 |

“点赞转发抽奖”类互动诱饵触发 SPAM_HIGH_RECALL：多份代码解读一致指出 Grox 会把互动诱饵与互动农场判为 SPAM_HIGH_RECALL，但 Grox 的分类提示词未公开，公开代码里找不到这条直接链路——**未证实**，按高风险处理，不写进已证实的结论里。

### Premium / 认证作者有无排序加成：没有

在 home-mixer 的 scorers、models 与 vm-ranker 的参数里都没有找到 Premium 或认证作者的加成；"premium" 在 home-mixer 里只出现在广告注入日志、feature-switch 测试固件与广告用户加载（Premium 用户跳过广告）。Premium 是变现项目的门票，不是分发加成。

### 对实验计划的具体含义

- **冷启动可用，但要抢 2 小时窗口。** 每天保证有一条新鲜原创帖在发布后的 2 小时内处于可被抬升的状态；过了 2 小时、或首页浏览已超 200 次，扶持即失效。发帖节奏按 48 小时周期排，但每条帖子的关键期是头 2 小时。
- **设计帖子要回复与复制链接分享。** 复制链接分享 20、互关回复 20、普通回复与引用、私信分享各 5；一个点赞只有 0.708，约 28 个点赞的权重才抵一次复制链接分享。提问帖与值得转发的干货帖优先于纯展示帖。
- **不要连发。** 同一作者的第 2 条帖子在同一次刷 feed 时只剩 0.625，第 3 条 0.4375；把原创帖隔开，别在短时间内堆叠。
- **避坑清单：** 置顶帖不要挂短链或追踪链接（低质量判定会给整个账号挂 1 周 SPAM_HIGH_RECALL）；不要重复发相同文案（COPYPASTA_SPAM）；不要在无关大号下发推广式回复（0 分回复会被打 RISKY_HIGH_VIZ_REPLY，非关注者看不到）；不要做“点赞转发抽奖”类互动诱饵（多份解读指向 SPAM_HIGH_RECALL，代码未直接证实但风险明确）。
- **数值会过期。** 9 月到 12 月之间，5 个权重与全部 3 个冷启动参数都变了；网上按 9 月快照写的数字不能再直接用。以后每次调整发帖策略前，先重读当前 param.rs。
