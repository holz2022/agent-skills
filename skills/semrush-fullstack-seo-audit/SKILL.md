---
name: semrush-fullstack-seo-audit
description: 全栈搜索引擎优化策略、站点架构审计与出海国际化 SEO 决策技能。当用户需要规划网站目录层级与内链拓扑 (Topic Cluster)、排查谷歌未收录或展示暴跌原因、治理关键词蚕食 (Cannibalization)、配置多语言 hreflang 或审计核心网页性能指标 (CWV) 与结构化数据时使用。
---

# 全栈 SEO 决策与技术审计技能 (`semrush-fullstack-seo-audit`)

面向独立站运营负责人与全栈开发工程师，按“意图审计 → 拓扑隔离 → 渲染与技术基线 → 国际化闭环”四层漏斗精准排查和设计站点搜索架构。

---

## 一、四维搜索意图分类与防蚕食规则

1. **意图分层路由**：严格区分 `Informational`（信息教程，匹配博客指南）、`Commercial`（横评榜单，匹配专题对比）、`Transactional`（规格报价，匹配 PDP 产品页）与 `Navigational`（品牌/型号直达）。
2. **关键词防蚕食阈值 (Cannibalization Guard)**：
   - 对比两个候选词 A 与 B 的 SERP 前 10 名重合率：$\text{Overlap} = \frac{|\text{Top10}(K_A) \cap \text{Top10}(K_B)|}{10}$。
   - 当重合度 $\ge 0.6$（即有 6 个以上相同竞品网址同时排名这两词）时，**严禁拆分成两个独立页面**，必须合并入同一核心权威页（Canonical URL）并用 H2 子章节承接。

---

## 二、Pillar-Cluster 有向无环内链拓扑

- 建立清晰的 **枢纽专题页 (Pillar) ↔ 细分长尾页/产品页 (Cluster)** 双向闭环：
  - 所有细分产品页与长尾指南必须在正文自然处通过描述性锚文本（非“点击这里”）链回所属枢纽专题；
  - 枢纽页必须在对应选型段落下链往重点子页面；
  - 新页面发布不得成为零入链孤岛页（Orphan Page），面包屑导航与上下文内链协同注入权重。

---

## 三、技术渲染与抓取预算审计清单

1. **两阶段渲染与直出原则 (SSR / SSG First)**：核心标题、规格参数表与正文锚链接必须随首波静态响应（HTTP 200 HTML）直接吐出，禁止将核心文本与内链锁死在客户端异步 JS 接口中等待二次渲染队列。
2. **抓取预算损耗清理**：
   - 消灭全站 `404`/`5xx` 死链与多跳重定向链（禁止 `A -> B -> C`，统一一步直达 301）；
   - 通过 `robots.txt` 与参数规范化避免站内筛选/排序/分页衍生出海量低价值重复抓取 URL；
   - 每个公开页面自引用 `rel="canonical"`。
3. **Core Web Vitals 工程基线**：
   - `LCP <= 2.5s`（首屏图预加载、禁止首屏懒加载、图像 WebP/AVIF 压缩）；
   - `INP <= 200ms`（拆分主线程长任务、无阻塞第三方脚本）；
   - `CLS <= 0.1`（所有 `<img>`、`<video>` 及广告/表单容器显式预设宽高或 `aspect-ratio`）。
4. **结构化数据 (`JSON-LD`) 必备类型**：按页面角色准确部署 `Organization`、`BreadcrumbList`、`Product`（含真实报价/型号/认证属性）、`Article` 与 `FAQPage`。

---

## 四、多语言出海国际化与本地化规范

- **URL 结构优选子目录**：优先采用 `example.com/es/`、`example.com/de/` 集中继承主域名权重，除非业务完全独立分拆运营。
- **`hreflang` 全对称闭环校验**：多语种互指必须 100% 双向闭合且含自引用标签，同时部署 `x-default` 全球默认回退路由；若页面被 `noindex` 或重定向，禁止对其声明 `hreflang`。
- **本地化 NAP 一致性**：公司名（Name）、实体厂址（Address）、电话（Phone）在页脚、`Organization` 结构化数据与第三方商业名录上保持逐字符一致。
