# 个人 AI 智能体技能军火库 (`holz2022/agent-skills`)

标准化、跨平台可安装及支持直链调用的个人 AI 能力技能仓（遵循开放式 `Agent Skills` 目录规范），与开源网页素材库 [`holz2022/web-design-sucaiku`](https://github.com/holz2022/web-design-sucaiku) 深度协同。

---

## 一、三类跨平台快速调用与安装方式

### 1. 给网页版对话大模型直接读取（无需装工具）
把单文件全能直读链接发给任意支持联网的聊天模型（Claude / ChatGPT / DeepSeek / Kimi / Gemini）：
- **单链全能技能手册**：`https://raw.githubusercontent.com/holz2022/agent-skills/main/llms-full.txt`
- **在线技能中心导航**：`https://holz2022.github.io/agent-skills/`

### 2. 给编程智能体一键安装（Claude Code / Cursor / Windsurf / Antigravity / Codex）
```bash
# 方式 A：通过标准 Skills CLI 直接从本 GitHub 仓库安装全部或指定技能
npx skills add holz2022/agent-skills

# 方式 B：克隆至本地全局技能目录
git clone https://github.com/holz2022/agent-skills.git
```

### 3. 单技能精确直读地址（全库 16 项核心实战协议 + 高星开源名录）
| 技能编号 | 技能标识 (`skills/...`) | 核心能力定位 | 直读地址 |
| :--- | :--- | :--- | :--- |
| **01** | `handcrafted-web-design` | 资深前端手搓质感网页设计（联动素材库、去 AI 味、特效预算=1） | [`SKILL.md`](./skills/handcrafted-web-design/SKILL.md) |
| **02** | `standalone-ui-blocks` | 不波及全站的高定独立界面组件与交互积木锻造 | [`SKILL.md`](./skills/standalone-ui-blocks/SKILL.md) |
| **03** | `b2b-seo-authority-writer` | 工业/外贸 B2B 高权重文章、规格页与专题枢纽页三模式生产系统 | [`SKILL.md`](./skills/b2b-seo-authority-writer/SKILL.md) |
| **04** | `semrush-fullstack-seo-audit` | 全栈 SEO 策略、防蚕食阈值校验、技术渲染与出海国际化审计 | [`SKILL.md`](./skills/semrush-fullstack-seo-audit/SKILL.md) |
| **05** | `google-search-algorithm-guide` | 谷歌官方 17 大排名系统、核心/反垃圾最新红线中文全解（带云端自动追更） | [`SKILL.md`](./skills/google-search-algorithm-guide/SKILL.md) |
| **06** | `global-ads-social-algorithms` | Facebook/Meta Ads (`Andromeda+GEM`)、IG (`Sends Per Reach`)、TikTok 三层 SEO、LinkedIn `360Brew` 与 Google Ads `AI Max/PMax` 实时算法追更 | [`SKILL.md`](./skills/global-ads-social-algorithms/SKILL.md) |
| **07** | `google-meta-ads-ops` | 谷歌 Ads 与 Meta/FB 全链路投流：否定词清单、QS/CTR/CVR/频次疲劳与杀停扩量判据 | [`SKILL.md`](./skills/google-meta-ads-ops/SKILL.md) |
| **08** | `shopify-store-cro-growth` | Shopify 独立站建站提速、技术 SEO、五秒 CRO 漏斗与 Shopping/Meta/TikTok 投流闭环 | [`SKILL.md`](./skills/shopify-store-cro-growth/SKILL.md) |
| **09** | `overseas-social-short-video` | X/LinkedIn/IG/TikTok/FB/YT 海外社媒运营与 Reels/Shorts 3秒钩子评分及 4秒节拍剧本 | [`SKILL.md`](./skills/overseas-social-short-video/SKILL.md) |
| **10** | `sales-client-negotiation` | B2B 外贸大客户谈判：战术共情、镜像4秒静默、Calibrated 提问、Ackerman 议价与开发信 | [`SKILL.md`](./skills/sales-client-negotiation/SKILL.md) |
| **11** | `engineering-team-leadership` | 团队管理与工程领导力：数量-质量双指标、TRM 委派与 1:1、容量门禁 Sprint 与 OKR 级联 | [`SKILL.md`](./skills/engineering-team-leadership/SKILL.md) |
| **12** | `hierarchical-kb-retriever` | 面向本地分层知识库、`data_structure.md` 与 PDF/Excel 的渐进检索 | [`SKILL.md`](./skills/hierarchical-kb-retriever/SKILL.md) |
| **13** | `surgical-scope-editor` | 外科手术式零扩散局部精确改写协议 | [`SKILL.md`](./skills/surgical-scope-editor/SKILL.md) |
| **14** | `autonomous-build-loop` | 四阶段工程执行闭环与禁用占位符完整交付准则 | [`SKILL.md`](./skills/autonomous-build-loop/SKILL.md) |
| **15** | `grill-before-build` | 复杂架构动工前深度决策分支盘问与防返工排雷 | [`SKILL.md`](./skills/grill-before-build/SKILL.md) |
| **16** | `script-engineering-tdd` | 写程序 TDD 红绿循环、根因先行排错、脚本防挂死编码规范与交付前新鲜实测门禁 | [`SKILL.md`](./skills/script-engineering-tdd/SKILL.md) |
| **名录** | `TOP_COMMUNITY_REPOS` | X 与 GitHub 实测高星开源技能大名录（精确星标与单行 `npx` 按需补充命令） | [`TOP_COMMUNITY_REPOS.md`](./TOP_COMMUNITY_REPOS.md) |
| **追更 1** | `google-official-updates` | 谷歌搜索官方状态仪表盘、搜索博客与上游高星仓库自动同步快照 | [`google-official-updates.md`](./skills/google-search-algorithm-guide/references/google-official-updates.md) |
| **追更 2** | `platform-live-updates` | Facebook/Meta、Instagram、Google Ads 官方博客与 API、TikTok/LinkedIn 行业监测自动同步快照 | [`platform-live-updates.md`](./skills/global-ads-social-algorithms/references/platform-live-updates.md) |

### 4. 终端每次拉新同步与“六大平台官方一更、账号自动跟进”机制
- **云端全自动同步**：仓库内置 GitHub Actions 定期工作流（[`.github/workflows/sync-platform-algorithms.yml`](./.github/workflows/sync-platform-algorithms.yml)），每周自动直连谷歌搜索官方状态仪表盘与博客、Google Ads 产品博客与 API 发布说明、Meta 工程博客与新闻室、Instagram 官方新闻专栏，并通过合规行业监测流追踪 TikTok / LinkedIn 最新变动；仅在上游有真实更新时自动提交至 `main` 分支（无变化零噪点提交）。
- **终端一键装/追新最新版**（每次开工前跑一句即可确保拿到六大平台最新规则）：
```bash
# 安装或覆盖更新全部技能（含谷歌搜索 + FB/IG/TikTok/LinkedIn/Google Ads 最新动态）
npx skills add holz2022/agent-skills

# 仅单独拉取或更新谷歌搜索算法 / 全平台社媒与广告算法技能
npx skills add holz2022/agent-skills --skill google-search-algorithm-guide
npx skills add holz2022/agent-skills --skill global-ads-social-algorithms

# 若你本地克隆了完整仓库，手动立刻触发全平台同步脚本检查今日最新动态
git pull && node scripts/sync_all_algorithms.mjs
```

---

## 二、后续持续同步新 Skill 到本仓库的规范

随时把本地或新收集到的实用技能同步进本仓库时，严格遵守 4 条标准：
1. **目录结构规范**：新建 `skills/<小写连字符英文目录名>/SKILL.md`（如有脚本或参考文档可放入同级 `scripts/`、`references/` 目录）。
2. **元数据强制字段**：文件顶部必须保留标准 YAML 前置声明，`name` 必须与所在文件夹名完全一致，`description` 需写清功能及所有触发关键词场景。
3. **公有仓安全脱敏原则**：因本仓库为 **Public**，同步前必须剥离一切真实服务器地址、API 密钥、密码、企业内部私有文件路径与保密客户数据；业务专有流程抽象成通用参数模板。
4. **同步更新全库入口**：新增技能后同步登记到 `.claude-plugin/marketplace.json`、`registry.json`、`llms.txt`、`llms-full.txt`、`README.md` 与 `index.html`。
