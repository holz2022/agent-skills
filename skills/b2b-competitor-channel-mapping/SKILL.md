---
name: b2b-competitor-channel-mapping
description: "Compare B2B competitors' online channel presence."
---

# B2B Competitor Channel Mapping

## When to use

Use this skill whenever the user wants to understand a target company's competitive
landscape in terms of **online channel coverage and digital marketing strength**,
not just product overlap. The output is a structured comparison that lets the user
see which competitors are visible where, and where the target company has a gap.

## Procedure

### 1. Ground the target company's positioning first

Before listing competitors, extract from the target's website:
- Product families and scope (how many categories, project vs. catalog model)
- Value proposition and differentiation (engineering-led, turnkey, FAT, OEM, etc.)
- Target markets and customer type (hotels, hospitals, central kitchens, chains)
- Evidence of export maturity (multilingual site, CE/UL/NSF mentions, case studies, PR)

This grounds competitor selection in actual overlap, not just geography.

### 2. Build a tiered competitor list

Produce at least three tiers:
- **T0**: direct competitors with similar product scope + export/project positioning
- **T1**: competitors strong in a subset of categories or a key geography
- **T2**: cluster peers or price-band competitors with weaker brand presence

When the user says "线上渠道做的好优先", surface T0/T1 first and explicitly
label them as the online-marketing-relevant set.

### 3. Verify channel presence with search, not assumption

For each candidate, verify presence across the standard channel dimensions
using web search. Do NOT mark a channel as present based on inference from
category membership alone; require a search hit that shows an active listing,
company page, or official account.

Standard channel dimensions:

| Dimension | Verification signal | Notes |
|-----------|---------------------|-------|
| 独立站 | Official branded domain with product/project content | Rate strength as 强/中/弱 when verifiable |
| 阿里国际站 | Alibaba.com supplier/showroom/product pages | Check tenure, reviews, online revenue if visible |
| 中国制造 | made-in-china.com showroom or product listings | Presence alone is enough; detail if found |
| Facebook | Company page with posts or community presence | |
| LinkedIn | Company page with team, posts, or project updates | |
| YouTube / video | Channel with product, factory, or project videos | |
| PR / 新闻通稿 | PR Newswire, industry press, or government/media coverage | Distinguish domestic vs. international PR |

Mark each channel as:
- `✅ 强` — confirmed active with substantive content or proven scale
- `✅` — confirmed present at a basic level
- `❓` — not found in search, not confirmed absent
- `❌` — explicitly confirmed absent after search

### 4. Deliver a comparison matrix first, narrative second

The primary deliverable is a markdown table with competitors as rows and
channel dimensions as columns. Place it before any prose summary.

If the user asks for tiers, use separate tables per tier. If the user asks for
a ranked shortlist, rank by online marketing strength (channel coverage +
content depth), not by company size alone.

### 5. Close with a recommended comparison layer

After the matrix, offer one focused next-layer comparison: e.g.,
- content update frequency vs. target
- SEO keyword coverage gap
- case-study depth
- inquiry conversion path quality

Do not deliver all four unless asked; one recommendation keeps the output
actionable.

## Output format rules

- Use Chinese unless the user asks for English output.
- Tables take priority over prose.
- When unsure about a channel, mark `❓ 未明确` and explain the search signal
  that was missing; do not invent presence.
- Do not list companies whose channel presence you have not verified at all.

## Pitfalls

- **Do not infer channel presence from company type.** Being a known export
  manufacturer does not mean the company has a strong independent site or active
  Alibaba store; verify each channel with a search.
- **Do not collapse distinct brands under one entry.** If a company operates
  multiple brands or domains, list them separately if their channel strategy
  differs.
- **Do not let unbounded search widen the scope.** After the first pass of
  competitor identification, keep additional searches focused on channel
  verification for listed candidates; new companies discovered late enter only
  if they clearly fit the same product/export tier.
- **Prefer confirmed signals over rankings.** Industry "Top 10" articles can be
  SEO content from unknown sources; corroborate with platform-specific evidence
  before treating a company as a strong online player.
- **Do not claim a channel is absent after a single failed search.** Mark it
  `❓` if the search returned no clear evidence, rather than `❌`.
