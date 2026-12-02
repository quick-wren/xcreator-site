---
title: Startup Funding Rounds
description: "From seed to Series C: how SAFEs and convertible notes convert, how preferred stock is priced, how much each round typically dilutes (Carta medians, July 2026), and what a down round means."
lang: en
category: Fundraising
topic: Startup fundraising
topicEn: Startup fundraising
jurisdiction: United States (market practice)
version: Data as of July 2026 (Carta)
effectiveDate: "2026-07-01"
reviewedDate: "2026-12-02"
sources:
  - label: Y Combinator — SAFE User Guide (Understanding SAFEs and priced equity rounds)
    url: https://www.ycombinator.com/library/6m-safe-user-guide
  - label: Stripe — What Is a YC SAFE?
    url: https://stripe.com/resources/more/what-is-a-yc-safe
  - label: NVCA — Model Legal Documents
    url: https://nvca.org/model-legal-documents/
  - label: Vesting Strategy — Understanding Equity Dilution in Funding Rounds (dilution data, citing Carta)
    url: https://www.vestingstrategy.com/guides/understanding-equity-dilution-funding-rounds
tags:
  - fundraising
  - SAFE
  - dilution
  - preferred stock
  - startups
faqs:
  - q: "What is the difference between a SAFE and a convertible note?"
    a: "A SAFE is not debt: it carries no interest and no maturity date, and the investor cannot demand repayment — it converts into shares at a future priced round. A convertible note is a loan with interest and a maturity date; if it does not convert, it must be repaid. Y Combinator introduced the SAFE in 2013 and standardized the post-money SAFE in 2018."
  - q: "How much does each round typically dilute founders?"
    a: "By Carta's July 2026 medians for software companies: seed about 18%, Series A about 18%, Series B about 12%, Series C under 10%. The rule of thumb is 15–25% per round, but the exact figure depends on valuation and amount raised."
  - q: "What is a down round?"
    a: "A round raised at a valuation below the previous round. In Q2 2026, about 12.1% of financings in Cooley's sample were down rounds. A down round triggers anti-dilution protection for preferred holders, adjusting their conversion price under a weighted-average formula."
---

Startup fundraising has a fairly fixed vocabulary: seed, Series A, Series B, Series C… How much each round raises, which instrument it uses, and how much it dilutes all follow market practice. This brief walks through that mechanism in order; every figure is dated and sourced — **they are medians at a point in time, not promises**.

<div class="callout callout-mint">

Key points

- Early rounds (seed and before): mostly **SAFEs or convertible notes**, with no share price; Series A and later: **preferred stock**, priced per share.
- Rule of thumb for dilution: **15–25% per round**; Carta's July 2026 software medians: seed ~18%, Series A ~18%, Series B ~12%, Series C under 10%.
- Y Combinator's caution: seed dilution can reach 20%; avoid going above 25%.
- Option-pool increases (usually 10–20%) happen before a priced round, and the dilution is borne by existing shareholders, not by new investors.

</div>

## The rounds at a glance

| Round | Typical instrument | Character |
| --- | --- | --- |
| Pre-seed | SAFE, convertible note | Small, fast, no pricing |
| Seed | Mostly SAFE or convertible note | Product-validation stage; in Q1 2025, SAFEs made up 90% of pre-seed rounds on Carta |
| Series A | Preferred stock (priced round) | First institutional round, new shares at a set price |
| Series B | Preferred stock | Scaling up |
| Series C and later | Preferred stock | Further expansion, or the last round before listing |
| Exit | IPO or acquisition | Investors realize their returns |

The letters name **classes of preferred stock**: Series A issues Series A preferred, Series B issues Series B preferred, and so on. Each class's rights — liquidation preference, conversion, anti-dilution, protective provisions — are written into the company's charter.

## Early-stage instruments: SAFEs and convertible notes

Before a company has a clear valuation, early investment usually avoids a "share price" and uses convertible instruments:

**SAFE (Simple Agreement for Future Equity)**: introduced by Y Combinator in 2013 and standardized as the **post-money SAFE** in 2018. The investor pays now and receives shares later, at a priced round. A SAFE is not debt — no interest, no maturity date, and the investor cannot demand repayment. Typically only one term is negotiated: the **valuation cap**. The post-money SAFE makes ownership calculable at signing: a $500,000 SAFE at a $10 million cap means 5% of the company has been sold.

**Convertible note**: in substance a loan, with interest and a maturity date; if it does not convert, it must be repaid. Heavier terms and more negotiation than a SAFE.

What they share: until conversion, the investor is **not a shareholder** and has no vote; the conversion price is set by the cap or the discount, usually below the price new investors pay.

## Priced rounds: preferred stock and the NVCA documents

From Series A onward, a financing becomes a **priced round**: the company and investors agree a pre-money valuation, derive a price per share, and new investors subscribe for newly issued preferred stock at that price.

Most U.S. venture financings start from the **NVCA (National Venture Capital Association) model legal documents**, published free: an amended and restated certificate of incorporation (creating the preferred class), a stock purchase agreement, an investors' rights agreement, a voting agreement, and a right of first refusal / co-sale agreement. They are the industry's default negotiating baseline.

Preferred stock differs from common stock in key ways: a **liquidation preference** (preferred holders are paid first on a sale or liquidation), **conversion rights**, **anti-dilution protection**, and **protective provisions** (certain major actions need preferred holders' consent).

## Dilution: how much of the company each round sells

Fundraising costs dilution: new shares go out, existing holders' percentages fall. Carta's July 2026 medians for software companies:

| Round | Median amount raised | Median post-money valuation | Median dilution |
| --- | --- | --- | --- |
| Seed | $4.1M | $24.3M | ~18% |
| Series A | $14.4M | $80M | ~18% |
| Series B | $25M | $191M | ~12% |
| Series C | ~$40M | $391M | Under 10% |

Two often-overlooked sources of dilution:

- **Option-pool increases**: before a priced round, the employee option pool is usually expanded (commonly 10–20%), and that dilution is borne by **existing shareholders**, not by new investors.
- **The seed-to-A gap**: by Carta's data, the median gap from seed to Series A was 616 days in Q2 2025 — markedly longer than a few years ago, meaning seed money has to last longer.

Y Combinator's practical warning: seed dilution can reach 20%, and founders should avoid going above 25%, or later rounds will leave too little room for founders.

## Down rounds

A down round is a financing at a valuation **below the previous round**. In Q2 2026, about 12.1% of financings in Cooley's sample were down rounds (compared with about 20% in 2025).

The direct consequence is that preferred holders' **anti-dilution protection** is triggered: under the weighted-average formula in the NVCA model charter, their conversion price is adjusted so the same money buys more shares — and those extra shares are effectively borne by common holders (mainly founders and employees).

## Common misunderstandings

- **"Raising more money is always better."** No. The amount raised and the valuation together set the dilution; raising a lot at a low valuation gives away more of the company.
- **"I only learn how much I sold when the SAFE converts."** No. The post-money SAFE exists precisely so ownership is calculable at signing: investment divided by cap is the percentage sold.
- **"Dilution only happens when I raise money."** No. Option-pool increases and SAFE conversions dilute too; work out the post-conversion percentages before signing anything.
