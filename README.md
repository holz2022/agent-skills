# 个人 AI 智能体技能军火库 (`holz2022/agent-skills`)

标准化、跨平台可安装及支持直链调用的个人 AI 能力技能仓（遵循开放式 `Agent Skills` 目录规范），现已沉淀 **108 项非设计业务与研发实用技能**（含 36 项 Google 官方技能）（15 项自研核心护栏/实时算法追更/脱敏 GSC API 接入 + 52 项从本地 **Codex / Google Antigravity / Kimi / WorkBuddy / Hermes** 五大平台去重脱敏精选同步的实战技能），；**所有网页设计、UI/UX 抛光、动效、图表与 PPT 等 30 项设计类 Skills 及素材已独立收敛至 [`holz2022/web-design-sucaiku`](https://github.com/holz2022/web-design-sucaiku)**（避免双仓重复覆盖）。

---

## 一、三类跨平台快速调用与安装方式

### 1. 给网页版对话大模型直接读取（无需装工具）
把单文件全能直读链接发给任意支持联网的聊天模型（Claude / ChatGPT / DeepSeek / Kimi / Gemini）：
- **单链全能技能手册（含全部 108 项非设计实用技能）**：`https://raw.githubusercontent.com/holz2022/agent-skills/main/llms-full.txt`
- **新电脑 / 新 AI 终端一键部署与验收教程**：[`BOOTSTRAP.md`](./BOOTSTRAP.md)（直链：`https://raw.githubusercontent.com/holz2022/agent-skills/main/BOOTSTRAP.md`）
- **在线技能中心导航（支持分类筛选与搜索）**：`https://holz2022.github.io/agent-skills/`

### 2. 给任意终端智能体一键安装与拉新（Codex / Claude Code / Antigravity / Kimi / WorkBuddy / Hermes）
```bash
# 1. 安装或覆盖更新全部 108 项实用技能（含六大平台实时算法动态与脱敏 GSC API 工具）
npx --yes skills add holz2022/agent-skills -g -y

# 2. 姐妹仓：安装全部 30 项设计类 Skills（与本仓零重叠）
npx --yes skills add holz2022/web-design-sucaiku -g -y

# 按需单独拉取核心算法或 GSC 接入技能
npx --yes skills add holz2022/agent-skills --skill google-search-algorithm-guide -g -y
npx --yes skills add holz2022/agent-skills --skill global-ads-social-algorithms -g -y
npx --yes skills add holz2022/agent-skills --skill gsc-api-connector -g -y
npx --yes skills add holz2022/agent-skills --skill paid-ads -g -y
npx --yes skills add holz2022/agent-skills --skill page-cro -g -y

# 若已克隆仓库，手动立刻触发云端优先一键覆盖同步至本地五大平台（Codex / Antigravity / Kimi / WorkBuddy / Hermes）
powershell -ExecutionPolicy Bypass -File scripts/sync_from_cloud.ps1

# 一次性注册 Windows 每日定时任务（每天 10:30 自动拉取云仓最新算法与技能到五大终端，不触碰本地私密技能）
powershell -ExecutionPolicy Bypass -File scripts/sync_from_cloud.ps1 -InstallDailyTask
```

### 3. 三层云端优先全自动追更闭环
- **第 1 层 · 六大平台算法每日同步**：[`.github/workflows/sync-platform-algorithms.yml`](./.github/workflows/sync-platform-algorithms.yml) 每日 `02:17 UTC`（北京时间 10:17）自动直连 **Google Search 状态仪表盘与官方博客、Google Ads 产品博客与 API、Meta 工程博客与新闻室、Instagram 官方新闻**及合规行业监测流（TikTok / LinkedIn），仅在有真实变更时自动提交。
- **第 2 层 · 30 项上游开源技能每日追更**：[`.github/workflows/sync-upstream-skills.yml`](./.github/workflows/sync-upstream-skills.yml) 读取 [`upstream-sources.json`](./upstream-sources.json) 每日检测 6 个官方/社区上游仓库（Anthropic / Vercel / MarketingSkills / Hermes 等）；22 项高信任官方/权威技能通过安全脱敏与断链校验后自动合入 `main`，8 项社区技能自动提 PR 供人工确认防投毒。
- **第 3 层 · 本地五大终端云端优先同步**：Windows 运行 [`scripts/sync_from_cloud.ps1`](./scripts/sync_from_cloud.ps1)（支持 `-DryRun` 与 `-InstallDailyTask`），macOS/Linux 运行 [`scripts/sync_from_cloud.sh`](./scripts/sync_from_cloud.sh)（支持 `--dry-run` 与 `--install-cron`）；完整新机部署步骤见 [`BOOTSTRAP.md`](./BOOTSTRAP.md)。
- **实时动态日志直读**：
  - 谷歌搜索官方更新日志：[`google-official-updates.md`](./skills/google-search-algorithm-guide/references/google-official-updates.md)
  - 五大社媒与广告平台实时追踪日志：[`platform-live-updates.md`](./skills/global-ads-social-algorithms/references/platform-live-updates.md)
  - GSC API 跨终端脱敏配置与 CLI 工具：[`gsc-api-connector`](./skills/gsc-api-connector/SKILL.md)
  - 上游自动追更源清单：[`upstream-sources.json`](./upstream-sources.json)
  - 全网高星开源社区名录：[`TOP_COMMUNITY_REPOS.md`](./TOP_COMMUNITY_REPOS.md)

---

## 二、全库 108 项实用技能目录（按业务领域分组）

### SEO、GEO、竞品监控与广告投流（17 项）
| 编号 | 技能标识 | 来源平台 | 核心实用定位 | 直读地址 |
| :--- | :--- | :--- | :--- | :--- |
| **01** | `b2b-seo-authority-writer` | `core` | **B2B 工业级高权重内容系统**：三模式输出（深度博客 / PDP 规格页 / Pillar 枢纽页），前置检索、EEAT 与双语禁用词熔断拦截。 | [`SKILL.md`](./skills/b2b-seo-authority-writer/SKILL.md) |
| **02** | `semrush-fullstack-seo-audit` | `core` | **全栈搜索引擎优化与技术审计**：四维意图、关键词防蚕食重合检测、Topic Cluster DAG、Core Web Vitals 与 hreflang 国际化校验。 | [`SKILL.md`](./skills/semrush-fullstack-seo-audit/SKILL.md) |
| **03** | `google-search-algorithm-guide` | `core` | **谷歌搜索官方算法全解与自动追更**：17大活跃排名系统与已整合系统中文拆解、2025-2026反垃圾红线与AI搜索规则，含GitHub Actions自动同步官方更新机制。 | [`SKILL.md`](./skills/google-search-algorithm-guide/SKILL.md) |
| **04** | `google-meta-ads-ops` | `core` | **谷歌 Ads 与 Meta/Facebook 实战投流**：搜索否定词防漏、QS>=7与CTR/CVR判据、Meta频次/CPM疲劳监测、CAPI EMQ>=6 及每日杀停扩量法则。 | [`SKILL.md`](./skills/google-meta-ads-ops/SKILL.md) |
| **05** | `global-ads-social-algorithms` | `core` | **全平台社媒与付费广告实时算法全解**：Facebook/Meta Ads Andromeda+GEM、Instagram Sends Per Reach、TikTok完播三层SEO、LinkedIn 360Brew、Google Ads AI Max/PMax，含官方实时追更机制。 | [`SKILL.md`](./skills/global-ads-social-algorithms/SKILL.md) |
| **06** | `gsc-api-connector` | `core` | **GSC API 跨终端安全接入与诊断工具**：Service Account / OAuth 2.0 双模式鉴权 CLI、脱敏 MCP/环境变量模板与排名/低CTR/蚕食/收录诊断（零明文密钥）。 | [`SKILL.md`](./skills/gsc-api-connector/SKILL.md) |
| **06** | `seo-audit` | `antigravity, hermes, workbuddy` | **站点技术与页面 SEO 诊断审计**：系统排查技术收录、索引阻塞、On-Page 元信息、内链与内容质量短板，输出优先级修复清单。 | [`SKILL.md`](./skills/seo-audit/SKILL.md) |
| **07** | `programmatic-seo` | `antigravity, hermes, workbuddy` | **规模化程序化 SEO (pSEO) 架构指南**：用数据模板批量构建高价值长尾着陆页，配套唯一数据密度与反薄内容红线。 | [`SKILL.md`](./skills/programmatic-seo/SKILL.md) |
| **08** | `schema-markup` | `workbuddy` | **JSON-LD 结构化数据生成与校验**：为产品、FAQ、组织、文章、评价等页面生成规范 JSON-LD 标记以争取富媒体摘要与 AI 实体识别。 | [`SKILL.md`](./skills/schema-markup/SKILL.md) |
| **09** | `competitor-alternatives` | `workbuddy` | **竞品对比页与 Alternative 着陆页打法**：打造高转化「XX vs YY」与「XX 替代方案」SEO 承接页，精准截流高意向决策词。 | [`SKILL.md`](./skills/competitor-alternatives/SKILL.md) |
| **10** | `paid-ads` | `workbuddy` | **跨平台付费广告投放策略框架**：覆盖 Google/Meta/LinkedIn/TikTok 付费获客的账户结构、受众分层、创意测试与出价优化。 | [`SKILL.md`](./skills/paid-ads/SKILL.md) |
| **11** | `analytics-tracking` | `workbuddy` | **GA4 / GTM / UTM 埋点与转化归因审计**：规划事件命名体系、转化追踪、UTM 口径规范与归因排错，确保投流数据可信。 | [`SKILL.md`](./skills/analytics-tracking/SKILL.md) |
| **12** | `ab-test-setup` | `workbuddy` | **增长实验与 A/B 测试科学设计**：定义假设、最小可检测效应、样本量与分流门禁，避免过早下结论导致假阳性优化。 | [`SKILL.md`](./skills/ab-test-setup/SKILL.md) |
| **13** | `competitive-ads-extractor` | `workbuddy` | **竞品广告库素材拆解与提炼**：从 Facebook/LinkedIn Ad Library 提取竞品长跑广告，拆解钩子、卖点、CTA 与创意套路。 | [`SKILL.md`](./skills/competitive-ads-extractor/SKILL.md) |
| **14** | `geo-enhancement-planning` | `hermes` | **GEO 生成式引擎优化（AI 搜索引用）规划**：面向 AI 回答引用的单站/多站实体事实卡、AI 意图挖掘、页面蓝图与引用率监测方案。 | [`SKILL.md`](./skills/geo-enhancement-planning/SKILL.md) |
| **15** | `seo-research-master` | `antigravity, hermes` | **SEO 关键词调研、难度评估与内容机会挖掘**：系统挖掘目标赛道核心词与长尾缺口、评估竞争难度并输出数据驱动的内容排期策略。 | [`SKILL.md`](./skills/seo-research-master/SKILL.md) |
| **16** | `b2b-competitor-channel-mapping` | `hermes` | **B2B 竞品全渠道线上布局对比审计**：按 T0/T1/T2 梯度核查竞品官网、社媒、目录与 PR 渠道真实占位，定位自身获客缺口。 | [`SKILL.md`](./skills/b2b-competitor-channel-mapping/SKILL.md) |

### CRO 转化、独立站与社媒内容运营（23 项）
| 编号 | 技能标识 | 来源平台 | 核心实用定位 | 直读地址 |
| :--- | :--- | :--- | :--- | :--- |
| **17** | `shopify-store-cro-growth` | `core` | **Shopify 建站、CRO 转化与独立站投流**：主题性能与App熔断、Shopify爬虫与JSON-LD SEO、Baymard五秒转化漏斗、游客结账及Shopping/Meta/TikTok Feed闭环。 | [`SKILL.md`](./skills/shopify-store-cro-growth/SKILL.md) |
| **18** | `overseas-social-short-video` | `core` | **海外社媒矩阵与高完播短视频剧本**：X/LinkedIn/IG/TikTok/FB/YT算法规则、Reels/Shorts 15-45s 黄金3秒钩子(>50分优选)、4秒节拍与9:16构图审查。 | [`SKILL.md`](./skills/overseas-social-short-video/SKILL.md) |
| **19** | `page-cro` | `workbuddy` | **营销页 / 首页 / 定价页 CRO 转化优化**：按首屏价值主张、信任背书、异议化解与 CTA 摩擦逐层诊断，提升访客询盘或下单转化率。 | [`SKILL.md`](./skills/page-cro/SKILL.md) |
| **20** | `form-cro` | `workbuddy` | **询盘与线索表单防流失优化**：压缩字段阻力、设计分步微承诺与错误反馈，显著提升线索提交完成率。 | [`SKILL.md`](./skills/form-cro/SKILL.md) |
| **21** | `copywriting` | `antigravity, hermes, workbuddy` | **高转化营销文案与页面说服力撰写**：适用于首页、落地页、产品页与活动页的清晰说服框架，突出具体收益而非空洞形容词。 | [`SKILL.md`](./skills/copywriting/SKILL.md) |
| **22** | `copy-editing` | `workbuddy` | **七遍法营销文案精修与降噪提纯**：从清晰度、说服力、具体证据、节奏与口语感七轮审查改写既有营销文案。 | [`SKILL.md`](./skills/copy-editing/SKILL.md) |
| **23** | `humanizer` | `antigravity, hermes, workbuddy` | **去除 AI 写作腔与自然人声改写**：基于维基 AI 写作特征清单精准清理空洞修辞、套路三段式与高频 AI 词，还原真实专业口吻。 | [`SKILL.md`](./skills/humanizer/SKILL.md) |
| **24** | `marketing-psychology` | `antigravity, hermes, workbuddy` | **70+ 行为心理学与营销转化心智模型**：把损失厌恶、锚定效应、社会认同、稀缺性等实证心理学原则落地到页面、定价与转化漏斗。 | [`SKILL.md`](./skills/marketing-psychology/SKILL.md) |
| **25** | `marketing-ideas` | `antigravity, hermes, workbuddy` | **139 条可落地营销增长点子库**：按获客阶段与预算检索经过验证的增长战术，快速突破自然流与投放瓶颈。 | [`SKILL.md`](./skills/marketing-ideas/SKILL.md) |
| **26** | `marketing-content-localization` | `workbuddy` | **出海营销文案跨语种本地化与文化风险审校**：将广告、社媒、邮件与落地页深度本地化改编，含回译校验、术语统一与文化踩雷检查。 | [`SKILL.md`](./skills/marketing-content-localization/SKILL.md) |
| **27** | `social-content` | `workbuddy` | **多平台社媒内容排期与一鱼多吃复用**：针对 LinkedIn / X / IG / TikTok / YouTube 定制原生内容模板、钩子与跨平台内容拆条。 | [`SKILL.md`](./skills/social-content/SKILL.md) |
| **28** | `x-longform-post` | `workbuddy` | **X (Twitter) 创始人视角长文与爆款 Thread**：撰写高留存、高转发的英文/双语 X 长文与串推，避免营销硬广感。 | [`SKILL.md`](./skills/x-longform-post/SKILL.md) |
| **29** | `email-sequence` | `workbuddy` | **自动化培育邮件、复购与唤醒序列设计**：设计欢迎序列、线索培育、弃购挽回与老客复购邮件流，提升邮件打开与回复率。 | [`SKILL.md`](./skills/email-sequence/SKILL.md) |
| **30** | `pricing-strategy` | `workbuddy` | **定价阶梯、打包策略与毛利锚定**：基于价值度量与价格心理设计分层套餐与对比锚点，提高客单价与成交转化。 | [`SKILL.md`](./skills/pricing-strategy/SKILL.md) |
| **31** | `launch-strategy` | `workbuddy` | **新品发布与活动冷启动全周期打法**：分阶段编排预热蓄水、首发引爆与长尾复盘，放大新品与大促势能。 | [`SKILL.md`](./skills/launch-strategy/SKILL.md) |
| **32** | `content-ops` | `workbuddy` | **内容运营评分、诊断与多轮迭代引擎**：用结构化评委维度给内容与运营策略打分并自动多轮优化至达标线。 | [`SKILL.md`](./skills/content-ops/SKILL.md) |
| **33** | `conversion-ops` | `workbuddy` | **落地页转化打分与调研数据转线索引擎**：用量化 CRO 框架评估落地页短板，并将用户调研结果转化为高意向跟进动作。 | [`SKILL.md`](./skills/conversion-ops/SKILL.md) |
| **34** | `shopify-admin-api` | `workbuddy` | **Shopify Admin API 商品/订单/库存自动化**：通过标准 Shopify Admin REST API 批量读写商品、订单、库存、履约与退款数据。 | [`SKILL.md`](./skills/shopify-admin-api/SKILL.md) |
| **35** | `clipcat` | `codex` | **TikTok Shop 带货短视频全流程脚本与制作**：面向 TikTok Shop 电商卖家的选品卖点提炼、爆款带货脚本、分镜与成片工作流。 | [`SKILL.md`](./skills/clipcat/SKILL.md) |
| **36** | `ecomseer` | `workbuddy` | **TikTok Shop 选品趋势与爆品数据分析**：检索类目热销商品、拆解趋势爆品与达人带货表现，辅助跨境选品与运营决策。 | [`SKILL.md`](./skills/ecomseer/SKILL.md) |
| **37** | `admapix` | `antigravity, hermes, workbuddy` | **全球广告创意情报与投放竞品分析**：检索热门广告素材、分析竞品投放趋势与榜单排名，快速提炼高转化素材灵感。 | [`SKILL.md`](./skills/admapix/SKILL.md) |
| **38** | `youtube-content` | `hermes` | **YouTube 视频字幕转深度摘要与多渠道图文**：将长视频字幕快速提炼为结构化笔记、社媒串推与 SEO 博客草稿，实现内容复用。 | [`SKILL.md`](./skills/youtube-content/SKILL.md) |
| **38B** | `personal-video-editor` | `core` | **专属视频剪辑师工作流与 SOP 模板**：遵循“先听完再动手”与语音识别容错原则，内置配环境框架与可迭代填充的 Markdown/Word 六阶段剪辑 SOP 模板。 | [`SKILL.md`](./skills/personal-video-editor/SKILL.md) |

### B2B 客户开发、外贸运营与团队管理（9 项）
| 编号 | 技能标识 | 来源平台 | 核心实用定位 | 直读地址 |
| :--- | :--- | :--- | :--- | :--- |
| **39** | `sales-client-negotiation` | `core` | **B2B 客户开发、议价谈判与成交异议**：战术共情、镜像4秒静默、指责预判审计、Calibrated How/What提问、Ackerman阶梯议价及零AI味冷开发信。 | [`SKILL.md`](./skills/sales-client-negotiation/SKILL.md) |
| **40** | `engineering-team-leadership` | `core` | **高产出研发团队管理与 Sprint/OKR 治理**：格鲁夫数量-质量双指标配对、TRM委派与1:1节奏、净容量Sprint算法、5-Why故障复盘及OKR级联规范。 | [`SKILL.md`](./skills/engineering-team-leadership/SKILL.md) |
| **41** | `lead-research-assistant` | `workbuddy` | **B2B 理想客户画像 (ICP) 与潜客背调**：分析目标市场并挖掘高匹配潜客公司、关键痛点、决策链与破冰切入点。 | [`SKILL.md`](./skills/lead-research-assistant/SKILL.md) |
| **42** | `market-researcher` | `workbuddy` | **行业市场规模、竞品格局与买家行为深研**：输出结构化市场分析、竞争矩阵与需求洞察，支撑出海选品与营销战略决策。 | [`SKILL.md`](./skills/market-researcher/SKILL.md) |
| **43** | `rfq-response` | `hermes` | **B2B 外贸询盘 (RFQ) 专业英文报价回复框架**：六步法拆解规格书缺口、认证/电力/冷机与交期 FOB 澄清邮件模板（避免首封盲目报低价）。 | [`SKILL.md`](./skills/rfq-response/SKILL.md) |
| **44** | `support-script-sop` | `workbuddy` | **售前客服话术与售后异常处理 SOP**：标准化客诉降级、发货延迟、退换赔付等高频沟通话术与升级处理流程。 | [`SKILL.md`](./skills/support-script-sop/SKILL.md) |
| **45** | `fanyi-bendi` | `workbuddy` | **专业中英商务/技术文档翻译与术语库对齐**：保证外贸规格书、合同与营销材料在中英互译时的术语统一、行业地道度与格式保真。 | [`SKILL.md`](./skills/fanyi-bendi/SKILL.md) |
| **46** | `meeting-action-items` | `hermes` | **会议纪要转带责任人与截止日的行动清单**：从杂乱会议记录中提炼已拍板结论、责任人、DDL 与待跟进工单，杜绝会后烂尾。 | [`SKILL.md`](./skills/meeting-action-items/SKILL.md) |
| **47** | `weekly-review-planning` | `hermes` | **团队与个人每周复盘及下周聚焦规划**：每周固定盘点承诺兑现、卡点项目清理与下周核心 3 件事排期。 | [`SKILL.md`](./skills/weekly-review-planning/SKILL.md) |

### 设计类 Agent Skills（30 项）&rarr; 统一托管于 [`holz2022/web-design-sucaiku`](https://github.com/holz2022/web-design-sucaiku)

> 为避免双仓重复与本地覆盖冲突，全部 **30 项设计类 Skills**（含 `handcrafted-web-design`、`standalone-ui-blocks`、`hallmark`、`design-taste-frontend`、`ui-ux-pro-max`、`diagram-design`、`archify`、`frontend-slides`、`figma`、`imagegen` 等）已与 8 大美学流派、CSS/JS 底座及模板整体迁入 [`holz2022/web-design-sucaiku`](https://github.com/holz2022/web-design-sucaiku)。
>
> - 新电脑一键安装设计 Skills：`npx --yes skills add holz2022/web-design-sucaiku -g -y`
> - 单链直读设计全量词典：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/llms-full.txt`

### 深度研究、数据采集、文档处理与编程工程（20 项）
| 编号 | 技能标识 | 来源平台 | 核心实用定位 | 直读地址 |
| :--- | :--- | :--- | :--- | :--- |
| **60** | `hierarchical-kb-retriever` | `core` | **分层知识库渐进式检索**：依托 data_structure.md 分层导航及 PDF/Excel 结构化预处理，精准查证而不塞爆上下文。 | [`SKILL.md`](./skills/hierarchical-kb-retriever/SKILL.md) |
| **61** | `surgical-scope-editor` | `core` | **外科手术式零扩散局部精改**：物理锁定变动范围与安全静止区，保留原有缩进与注释，严禁顺手重构无关文件。 | [`SKILL.md`](./skills/surgical-scope-editor/SKILL.md) |
| **62** | `autonomous-build-loop` | `core` | **四阶段工程闭环与零省略输出**：侦查-原子方案-外科实施-命令自验闭环，严禁 TODO/占位符/残缺实现。 | [`SKILL.md`](./skills/autonomous-build-loop/SKILL.md) |
| **63** | `grill-before-build` | `core` | **动工前架构盘问与边界排雷**：针对高风险架构改造进行决策分支盘问与边界对齐，避免写错方向。 | [`SKILL.md`](./skills/grill-before-build/SKILL.md) |
| **64** | `script-engineering-tdd` | `core` | **写程序 TDD 闭环与脚本防坑实战**：先写失败测试后写实现、根因先行排错、脚本UTF-8/非交互防挂死/幂等落盘及交付前新鲜实测门禁。 | [`SKILL.md`](./skills/script-engineering-tdd/SKILL.md) |
| **65** | `deep-research` | `kimi, workbuddy` | **证据驱动的多步骤深度研究报告闭环**：系统拆解研究问题、多源交叉验证事实并输出带完整引证的高信噪比深度研报。 | [`SKILL.md`](./skills/deep-research/SKILL.md) |
| **66** | `grounded-citations` | `hermes` | **严格可核验引证与反幻觉写作协议**：强制每条关键事实与数据绑定可查证信源，标明不确定项，防止 AI 编造数据。 | [`SKILL.md`](./skills/grounded-citations/SKILL.md) |
| **67** | `web-scraper` | `workbuddy` | **多策略级联网页采集与内容结构化提取**：按静态请求、无头渲染与结构解析分级采集网页数据，兼顾速度与稳定性。 | [`SKILL.md`](./skills/web-scraper/SKILL.md) |
| **68** | `blocked-page-recovery` | `hermes` | **网页抓取 403/429/WAF 阻断合规排查指南**：当正常抓取遇到限流、状态码拒绝或结构变动时的系统诊断与合规备用路径。 | [`SKILL.md`](./skills/blocked-page-recovery/SKILL.md) |
| **69** | `web-content-fetcher` | `antigravity, hermes` | **网页正文转 Markdown 稳定提取工具链**：在常规抓取受限时通过 r.jina.ai / markdown.new / defuddle.md 稳定获取干净正文。 | [`SKILL.md`](./skills/web-content-fetcher/SKILL.md) |
| **70** | `xlsx` | `antigravity, hermes, workbuddy` | **Excel 电子表格建模、公式与数据清洗**：创建、读写、清洗和格式化 .xlsx 报表，保障动态公式、数字格式与汇总零误差。 | [`SKILL.md`](./skills/xlsx/SKILL.md) |
| **71** | `pdf` | `antigravity, hermes` | **PDF 文本/表格提取、合并拆分与 OCR 工具箱**：全链路处理 PDF 解析、表格抽取、合并旋转、表单填充及扫描件 OCR 识别。 | [`SKILL.md`](./skills/pdf/SKILL.md) |
| **72** | `docx` | `antigravity, hermes, workbuddy` | **Word 文档 (.docx) 结构化生成与修订处理**：精准创建、解析与修改带样式、表格、页眉页脚和修订批注的正式 Word 文档。 | [`SKILL.md`](./skills/docx/SKILL.md) |
| **73** | `pptx` | `antigravity, hermes, workbuddy` | **PPTX 演示文稿程序化制作与版式质检**：从结构大纲生成可编辑 .pptx 幻灯片并做图文溢出与对齐自检。 | [`SKILL.md`](./skills/pptx/SKILL.md) |
| **74** | `vercel-react-best-practices` | `antigravity, hermes` | **Vercel 官方 React / Next.js 性能最佳实践**：覆盖消除请求瀑布流、包体瘦身、服务端渲染与重渲染优化的 70+ 条工程守则。 | [`SKILL.md`](./skills/vercel-react-best-practices/SKILL.md) |
| **75** | `cloudflare-worker-builder` | `workbuddy` | **Cloudflare Workers / Pages 边缘应用构建部署**：使用 Hono 路由、Vite 与静态资源快速搭建并部署低延迟 Cloudflare Workers 服务。 | [`SKILL.md`](./skills/cloudflare-worker-builder/SKILL.md) |
| **76** | `prompt-engineering-expert` | `workbuddy` | **高级提示词工程与系统指令调优专家**：设计高稳定性 System Prompt、评估指标与迭代框架，显著降低模型输出返工率。 | [`SKILL.md`](./skills/prompt-engineering-expert/SKILL.md) |
| **77** | `skill-vetter` | `antigravity, hermes, workbuddy` | **第三方 AI Skill 安装前安全红旗审查门禁**：安装社区技能前逐项排查越权权限、暗链外传、危险命令与注入风险，守住终端安全。 | [`SKILL.md`](./skills/skill-vetter/SKILL.md) |
| **78** | `skill-creator` | `antigravity, hermes, kimi, workbuddy` | **高质量 AI Skill 编写、评测与迭代规范**：指导从零沉淀团队专属 SKILL.md、设计触发描述、跑基准评测与持续打磨性能。 | [`SKILL.md`](./skills/skill-creator/SKILL.md) |
| **79** | `mechanical-drafting-gbt` | `codex, claude-code, antigravity` | **AutoCAD / GB/T 机械制图与 CAD DRC 工程门禁**：源自 `beiming183-cloud/AutoCAD-skills`，覆盖中国 GB/T 机械制图规范、AutoCAD/MCP、2D/3D 参数化与复杂装配体、产品安全门禁、GD&T/GPS 与严苛 DRC/DFM 发布校验。 | [`SKILL.md`](./skills/mechanical-drafting-gbt/SKILL.md) |

### Google 官方技能（36 项）&rarr; 源自 [`google/skills`](https://github.com/google/skills)（26 项）、[`google-gemini/gemini-skills`](https://github.com/google-gemini/gemini-skills)（5 项）与 [`google/meridian`](https://github.com/google/meridian)（5 项）

> 全部为 Google 官方仓库原样收录（Apache-2.0 / MIT），覆盖 Google Ads API 与移动广告、Analytics Admin/Data API、Data Manager API、Google Identity（DPoP / Sign in with Google）、Gemini API / Live API / Omni Flash / Genie 4 等。

| 编号 | 技能标识 | 来源平台 | 核心实用定位 | 直读地址 |
| :--- | :--- | :--- | :--- | :--- |
| **G01** | `data-manager-api-audience-ingestion` | `google-official` | **Data Manager API 受众成员管理**：向 Google Data Manager API 添加、移除、清空受众成员（Customer Match、移动设备 ID 等），含客户端库调用示例。 | [`SKILL.md`](./skills/data-manager-api-audience-ingestion/SKILL.md) |
| **G02** | `data-manager-api-event-ingestion` | `google-official` | **Data Manager API 事件与转化回传**：通过 /v1/events:ingest 端点把离线转化与事件回传至 Google Ads / Analytics，含客户端库与鉴权示例。 | [`SKILL.md`](./skills/data-manager-api-event-ingestion/SKILL.md) |
| **G03** | `data-manager-api-setup` | `google-official` | **Data Manager API 环境与鉴权配置**：Data Manager API 客户端库安装、认证配置与本地开发环境初始化步骤。 | [`SKILL.md`](./skills/data-manager-api-setup/SKILL.md) |
| **G04** | `data-manager-api-troubleshooting` | `google-official` | **Data Manager API 排错指南**：诊断 IngestEvents / IngestAudienceMembers 等请求的报错、警告与数据缺失问题。 | [`SKILL.md`](./skills/data-manager-api-troubleshooting/SKILL.md) |
| **G05** | `google-ads-api-account-diagnostics` | `google-official` | **Google Ads 账户诊断**：诊断转化流失、线索量低、展示份额损失等账户问题，定位出价、预算与广告排名约束。 | [`SKILL.md`](./skills/google-ads-api-account-diagnostics/SKILL.md) |
| **G06** | `google-ads-api-mcp-setup` | `google-official` | **Google Ads MCP Server 配置**：安装并配置官方开源 Google Ads MCP Server（本地 stdio 或 Cloud Run HTTP），接入 AI 助手查询广告数据。 | [`SKILL.md`](./skills/google-ads-api-mcp-setup/SKILL.md) |
| **G07** | `google-ads-api-quickstart` | `google-official` | **Google Ads API 快速上手**：凭证配置、6 种客户端库 / REST 选择、环境配置与 retrieve campaigns 脚本，附常见报错排查。 | [`SKILL.md`](./skills/google-ads-api-quickstart/SKILL.md) |
| **G08** | `google-mobile-ads-android-migrate-to-next-gen` | `google-official` | **GMA SDK 迁移至 Next-Gen**：Android 应用从旧版 play-services-ads 迁移到 GMA Next-Gen SDK 的导入、类与方法映射表。 | [`SKILL.md`](./skills/google-mobile-ads-android-migrate-to-next-gen/SKILL.md) |
| **G09** | `google-mobile-ads-banner` | `google-official` | **Google Mobile Ads 横幅广告**：在 Android / iOS / Unity 应用中集成与配置 GMA 横幅广告。 | [`SKILL.md`](./skills/google-mobile-ads-banner/SKILL.md) |
| **G10** | `google-mobile-ads-get-started` | `google-official` | **Google Mobile Ads SDK 入门**：AdMob / Ad Manager 的 GMA SDK 安装、集成与初始化配置。 | [`SKILL.md`](./skills/google-mobile-ads-get-started/SKILL.md) |
| **G11** | `google-mobile-ads-interstitial` | `google-official` | **Google Mobile Ads 插屏广告**：在 Android / iOS / Unity 应用中实现与配置 GMA 插屏广告。 | [`SKILL.md`](./skills/google-mobile-ads-interstitial/SKILL.md) |
| **G12** | `google-mobile-ads-rewarded` | `google-official` | **Google Mobile Ads 激励广告**：在 Android / iOS / Unity 应用中实现与配置 GMA 激励广告。 | [`SKILL.md`](./skills/google-mobile-ads-rewarded/SKILL.md) |
| **G13** | `google-mobile-ads-validate` | `google-official` | **GMA SDK 集成校验**：对 iOS / Android / Unity 项目的 Google Mobile Ads SDK 集成做上线前审计与逐项校验。 | [`SKILL.md`](./skills/google-mobile-ads-validate/SKILL.md) |
| **G14** | `google-publisher-tag-migrate-to-setconfig` | `google-official` | **GPT 迁移至 setConfig/getConfig**：把已弃用的 Google Publisher Tag setter/getter 迁移为 setConfig() 与 getConfig()。 | [`SKILL.md`](./skills/google-publisher-tag-migrate-to-setconfig/SKILL.md) |
| **G15** | `ima-dai-sdk` | `google-official` | **IMA 动态广告插入 SDK**：在网站、应用与电视应用中集成 Google IMA 动态广告插入（DAI）SDK。 | [`SKILL.md`](./skills/ima-dai-sdk/SKILL.md) |
| **G16** | `ima-sdk-client-side` | `google-official` | **IMA 客户端广告插入**：基于 VAST / VMAP 在网站、应用与电视端实现 IMA 客户端视频广告插入。 | [`SKILL.md`](./skills/ima-sdk-client-side/SKILL.md) |
| **G17** | `ios-app-growth-developer` | `google-official` | **iOS 应用增长开发**：iOS Universal Links、自定义 URL Scheme 深度链接与 Firebase Analytics (GA4F) 转化追踪。 | [`SKILL.md`](./skills/ios-app-growth-developer/SKILL.md) |
| **G18** | `google-analytics-admin-api-basics` | `google-official` | **Google Analytics Admin API 基础**：通过 Admin API 管理 GA 账户与媒体资源、数据流、自定义维度、转化事件与数据保留设置。 | [`SKILL.md`](./skills/google-analytics-admin-api-basics/SKILL.md) |
| **G19** | `google-analytics-data-api-basics` | `google-official` | **Google Analytics Data API 报表**：启用 Analytics Data API 并按维度 / 指标生成自定义报表，校验指标兼容性与 API 状态。 | [`SKILL.md`](./skills/google-analytics-data-api-basics/SKILL.md) |
| **G20** | `finding-google-skills` | `google-official` | **Google 技能目录导航**：按需从 Google 官方技能目录加载技术选型与搭建指引（服务托管、数据库、存储、消息等）。 | [`SKILL.md`](./skills/finding-google-skills/SKILL.md) |
| **G21** | `gerrit-code-review` | `google-official` | **Gerrit 代码评审**：通过 HTTPS REST API 读取与管理 Gerrit 变更、diff、行内评论、评审人、标签投票与 cherry-pick。 | [`SKILL.md`](./skills/gerrit-code-review/SKILL.md) |
| **G22** | `migrate-to-rust` | `google-official` | **代码库迁移至安全 Rust**：分析 C++ / Fortran / Java / Python / C / Shell 遗留代码库并规划迁移到 100% Safe Rust 架构。 | [`SKILL.md`](./skills/migrate-to-rust/SKILL.md) |
| **G23** | `retrieving-developer-knowledge` | `google-official` | **Google 开发者文档检索**：检索并综合 Google Cloud、Gemini、Android、Chrome、Flutter、Go、Firebase 官方开发者文档。 | [`SKILL.md`](./skills/retrieving-developer-knowledge/SKILL.md) |
| **G24** | `dpop-adoption` | `google-official` | **OAuth DPoP 发送方约束**：实现与调试 OAuth 2.0 DPoP（RFC 9449）刷新令牌发送方约束，覆盖 WebCrypto / Node.js / 浏览器。 | [`SKILL.md`](./skills/dpop-adoption/SKILL.md) |
| **G25** | `sign-in-with-google-web` | `google-official` | **Sign in with Google 网页接入**：在 Web 架构中接入 Google Identity Services，实现登录按钮、One Tap 与 FedCM。 | [`SKILL.md`](./skills/sign-in-with-google-web/SKILL.md) |
| **G26** | `litert-google-tensor` | `google-official` | **LiteRT 模型编译至 Google Tensor**：在 Linux x86_64 或 Colab 上把 .tflite 模型提前编译到 Google Tensor G5/G6 TPU 并用 benchmark_model 评测。 | [`SKILL.md`](./skills/litert-google-tensor/SKILL.md) |
| **G27** | `gemini-api-cli` | `google-official` | **Gemini API 命令行**：在 shell 中调用 gemini-api：图像 / 语音 / 音乐 / 视频生成、文件与 YouTube 分析、转写、Deep Research 与沙箱代理。 | [`SKILL.md`](./skills/gemini-api-cli/SKILL.md) |
| **G28** | `gemini-api-dev` | `google-official` | **Gemini API 开发**：调用 Gemini API 做文本生成、多轮对话、多模态理解、图像 / 视频生成、语音转写与合成、函数调用与结构化输出。 | [`SKILL.md`](./skills/gemini-api-dev/SKILL.md) |
| **G29** | `gemini-live-api-dev` | `google-official` | **Gemini Live API 实时流开发**：构建基于 WebSocket 的实时双向音视频 / 文本流应用，覆盖 VAD、上下文更新与 Live 模型迁移。 | [`SKILL.md`](./skills/gemini-live-api-dev/SKILL.md) |
| **G30** | `gemini-omni-flash-api` | `google-official` | **Gemini Omni Flash 视频生成**：用 google-genai SDK 调用 Gemini Omni 1.2 Flash 做文生视频、参考图 / 视频生成、首尾帧过渡与视频续写。 | [`SKILL.md`](./skills/gemini-omni-flash-api/SKILL.md) |
| **G31** | `genie-4-live-world` | `google-official` | **Genie 4 实时交互世界**：通过 Live Interactions API（WebRTC / WebSocket）用 Genie 4 构建实时交互世界生成与模拟应用。 | [`SKILL.md`](./skills/genie-4-live-world/SKILL.md) |
| **G32** | `meridian-doc-consultant` | `google-official` | **Google Meridian 官方文档顾问**：基于官方 Documentation Map 检索并解答 Meridian MMM 与 GeoX 地理实验的概念、参数、先验与最佳实践（直读 developers.google.com/meridian .md 文档并引用出处）。 | [`SKILL.md`](./skills/meridian-doc-consultant/SKILL.md) |
| **G33** | `meridian-model-building` | `google-official` | **Google Meridian MMM 建模全流程**：交互式引导完成 Meridian 营销组合建模：CSV 格式校验与列映射、ModelSpec 配置、EDA 报告、MCMC 采样拟合与 meridian_model.binpb 保存。 | [`SKILL.md`](./skills/meridian-model-building/SKILL.md) |
| **G34** | `meridian-result-visualization` | `google-official` | **Google Meridian 模型结果可视化与健康诊断**：加载已拟合的 Meridian 模型（.binpb），生成 Model Results Summary 报告与 ModelReviewer 模型健康度/R-hat 诊断 HTML。 | [`SKILL.md`](./skills/meridian-result-visualization/SKILL.md) |
| **G35** | `meridian-budget-optimization` | `google-official` | **Google Meridian 广告预算优化**：基于已拟合 Meridian 模型运行固定预算最优分配或目标 ROI/mROI 弹性预算场景，支持渠道增减幅约束与最优频次优化。 | [`SKILL.md`](./skills/meridian-budget-optimization/SKILL.md) |
| **G36** | `meridian-scenario-planner` | `google-official` | **Google Meridian 情景规划与 Looker Studio 导出**：从已拟合 Meridian 模型生成 Scenario Planner 预算网格 proto 数据（.binpb），用于无缝交接 Colab 与 Looker Studio 看板。 | [`SKILL.md`](./skills/meridian-scenario-planner/SKILL.md) |

---

## 三、五大本地平台同步策略与公有仓安全红线

本次最初从本机 **Codex / Google Antigravity / Kimi / WorkBuddy / Hermes** 共盘点出 475 个去重前技能，经分级去重、实用价值筛选与公有仓安全审计后精选 **62 项高频实用技能** 入库（覆盖五大平台：Codex 9、Antigravity 24、Kimi 4、WorkBuddy 40、Hermes 32，含跨平台共享项），随后将全部设计类技能独立拆出至 `holz2022/web-design-sucaiku`，本仓专注保留 **52 项精选运营与研发技能 + 15 项自研核心 = 67 项**，并主动拦截以下四类不适合公有云仓的内容：
1. **企业专有/客户私密技能（已拦截 8 项）**：含内部域名、企业报价模板、私有 CMS 定制与特定客户站点硬编码的技能严禁上传公开仓。
2. **第三方空壳插件与越狱类技能（已拦截 45+ 项）**：如依赖未授权外部服务的 Rube/Composio 空壳包装、模型越狱类及反检测绕过脚本。
3. **单平台强耦合内部组件**：仅在单一客户端桌面宿主内生效的私有插件（如桌面宠物、宿主 UI 内部绑定等）。
4. **生活娱乐或与自研核心重复的低噪点技能**：保持全库高信噪比，让终端 AI 每次加载都能精准命中业务与研发提效规则。

## 四、后续持续同步新 Skill 到本仓库的规范
1. **目录规范**：新建 `skills/<小写连字符英文目录名>/SKILL.md`（可附同级 `references/`、`scripts/`）。
2. **元数据强制字段**：YAML Frontmatter 内 `name` 必须与文件夹名完全一致，`description` 写清功能与触发场景。
3. **公有仓安全脱敏**：严禁包含 API 密钥、本机绝对文件路径或保密业务数据，同步前必须跑通 `node scripts/validate_repo.mjs`。
4. **同步六大入口**：新增技能后同步登记至 `.claude-plugin/marketplace.json`、`registry.json`、`llms.txt`、`llms-full.txt`、`README.md` 与 `index.html`。
