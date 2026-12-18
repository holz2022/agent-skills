# 谷歌搜索官方更新追踪与上游技能动态（自动同步档）

> **说明**：本文件由仓内自动化脚本 `scripts/sync_all_algorithms.mjs`（搭配云端定期工作流）从谷歌搜索官方接口直拉生成。内容仅依据上游官方事件变动而刷新，无上游新增时保持零噪点。
> - 最近官方排名事件日期：**2026-12-16**
> - 最近官方博客文章日期：**2026-12-09**

---

## 一、谷歌搜索官方排名与算法更新实录（`status.search.google.com/incidents.json`）

| 官方更新名称 | 所属模块 | 推送起止时间 (UTC) | 当前状态 | 官方说明摘要与原链 |
| :--- | :--- | :--- | :--- | :--- |
| **January 2027 core update** | Ranking | 2026-12-16 → 进行中 / 待结束 | 已预告 / 即将发布 | [Preannounced the January 2027 core update, which focuses on improving how our systems evaluate content, includ...](https://status.search.google.com/incidents/fU879N8NogSGvAqh2dqp) |
| **December 2026 spam update** | Ranking | 2026-12-08 → 2026-12-09 | 已完成发布 | [The rollout was complete as of December 9, 2026....](https://status.search.google.com/incidents/heo3hA3QQ3rnMjqxFW5z) |
| **December 2026 core update** | Ranking | 2026-11-24 → 进行中 / 待结束 | 已预告 / 即将发布 | [Released the December 2026 core update on December 2, 2026. This core update applies to all locations and lang...](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) |
| **November 2026 core update** | Ranking | 2026-11-10 → 2026-11-24 | 已完成发布 | [The rollout was complete as of November 24, 2026....](https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc) |
| **September 2026 spam update** | Ranking | 2026-09-24 → 2026-10-08 | 已完成发布 | [The rollout was complete as of October 8, 2026....](https://status.search.google.com/incidents/XhUDXP7A67iHCD2kmbVu) |
| **August 2026 spam update** | Ranking | 2026-08-18 → 2026-08-21 | 已完成发布 | [The rollout was complete as of August 21, 2026....](https://status.search.google.com/incidents/LEubPCm2octf2uMqCFKE) |
| **June 2026 spam update** | Ranking | 2026-06-24 → 2026-06-26 | 已完成发布 | [The rollout was complete as of June 26, 2026....](https://status.search.google.com/incidents/YUX1peHev5a4fkxLDiUQ) |
| **May 2026 core update** | Ranking | 2026-05-21 → 2026-06-02 | 已完成发布 | [The rollout was complete as of June 2, 2026....](https://status.search.google.com/incidents/wdAXJk6LRRihEjpzEeWE) |
| **March 2026 core update** | Ranking | 2026-03-27 → 2026-04-08 | 已完成发布 | [The rollout was complete as of April 8, 2026....](https://status.search.google.com/incidents/7eTbAa2jWdToLkraZj5y) |
| **March 2026 spam update** | Ranking | 2026-03-24 → 2026-03-25 | 已完成发布 | [The rollout was complete as of March 25, 2026....](https://status.search.google.com/incidents/VbnSXAH4SmEcxPtx4YSD) |
| **Serving was experiencing an issue** | Serving | 2026-02-25 → 2026-02-25 | 已完成发布 | [We fixed the issue with serving search results. There will be no more updates....](https://status.search.google.com/incidents/TZF4pLmbzFdoBPP6o3iv) |
| **February 2026 Discover update** | Ranking | 2026-02-05 → 2026-02-27 | 已完成发布 | [The rollout was complete as of February 27, 2026....](https://status.search.google.com/incidents/mYbNTqV1ytDc2fA8hUz4) |
| **December 2025 core update** | Ranking | 2025-12-11 → 2025-12-29 | 已完成发布 | [The rollout was complete as of December 29, 2025....](https://status.search.google.com/incidents/DsirqJ1gpPRgVQeccPRv) |

---

## 二、谷歌官方活跃与已整合排名系统目录检测（`ranking-systems-guide`）

- **活跃系统 (17 项)**：`#bert` (BERT) · `#crisis-info` (Crisis information systems) · `#deduplication` (Deduplication systems) · `#exact-match` (Exact match domain system) · `#freshness` (Freshness systems) · `#link-analysis` (Link analysis systems and PageRank) · `#local-news` (Local news systems) · `#mum` (MUM) · `#neural-matching` (Neural matching) · `#original-content` (Original content systems) · `#removals` (Removal-based demotion systems) · `#passage-ranking-system` (Passage ranking system) · `#rankbrain` (RankBrain) · `#reliable-information-systems` (Reliable information systems) · `#reviews-system` (Reviews system) · `#site-diversity-system` (Site diversity system) · `#spam-detection-systems` (Spam detection systems)
- **已整合 / 历史系统 (5 项)**：`#helpful-content` (Helpful content system) · `#hummingbird` (Hummingbird) · `#panda-system` (Panda system) · `#penguin-system` (Penguin system) · `#send-feedback` (Send feedback on these resources)

---

## 三、谷歌搜索中心官方博客最近公告（`Search Central Blog`）

| 发布日期 (UTC) | 官方原文标题与链接 |
| :--- | :--- |
| 2026-12-09 | [Generative AI performance data and platform properties in the Search Console API](https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms) |
| 2026-12-01 | [How to be heard within the AI search conversation](https://developers.google.com/search/blog/2026/12/the-ai-search-conversation) |
| 2026-12-01 | [Deeper insights into your Search generative AI and property group performance in Search Console](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights) |
| 2026-11-16 | [New filtering and reporting capabilities in the Search Analytics API](https://developers.google.com/search/blog/2026/11/search-analytics-api-update) |
| 2026-11-11 | [Moving to a CDN without overwhelming your origin (or blocking Googlebot)](https://developers.google.com/search/blog/2026/11/crawling-cdn) |
| 2026-11-04 | [Search Central Live in Zurich is back!](https://developers.google.com/search/blog/2026/11/search-central-live-zurich-2026) |
| 2026-10-30 | [Supporting a shared AI training control for websites](https://developers.google.com/search/blog/2026/10/ai-training-control) |
| 2026-10-06 | [New learning paths: curated YouTube playlists for Search fundamentals and Technical SEO](https://developers.google.com/search/blog/2026/10/seo-learning-paths) |
| 2026-09-24 | [Announcing web multimodal Search performance reporting in Search Console](https://developers.google.com/search/blog/2026/09/web-multimodal-in-sc) |
| 2026-09-16 | [Search Central Live Deep Dive Europe 2026: Meet the community speakers](https://developers.google.com/search/blog/2026/09/scl-dd-europe-2026-community-speakers) |

---

## 四、关联高星技能上游仓库动态快照

| 开源仓库 | 实时星标 | 最近提交日期 | 开源协议 |
| :--- | :--- | :--- | :--- |
| [`obra/superpowers`](https://github.com/obra/superpowers) | 340011 | 2026-12-18 | MIT |
| [`coreyhaines31/marketingskills`](https://github.com/coreyhaines31/marketingskills) | 66962 | 2026-12-17 | MIT |
| [`AgriciDaniel/claude-seo`](https://github.com/AgriciDaniel/claude-seo) | 36168 | 2026-12-16 | MIT |
| [`alirezarezvani/claude-skills`](https://github.com/alirezarezvani/claude-skills) | 31394 | 2026-12-05 | MIT |
| [`Ryze-AI-Adgent/marketing-engineering-skills`](https://github.com/Ryze-AI-Adgent/marketing-engineering-skills) | 9741 | 2026-12-03 | N/A |
| [`nexscope-ai/eCommerce-Skills`](https://github.com/nexscope-ai/eCommerce-Skills) | 1730 | 2026-12-04 | MIT |
| [`Jakeschincariol/instagram-agent-skill`](https://github.com/Jakeschincariol/instagram-agent-skill) | 13664 | 2026-09-13 | MIT |
| [`Jakeschincariol/youtube-agent-skill`](https://github.com/Jakeschincariol/youtube-agent-skill) | 10469 | 2026-09-16 | MIT |
| [`wondelai/skills`](https://github.com/wondelai/skills) | 3571 | 2026-11-30 | MIT |
| [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills) | 36066 | 2026-12-11 | N/A |
