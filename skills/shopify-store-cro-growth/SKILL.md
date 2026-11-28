---
name: shopify-store-cro-growth
description: "Shopify 独立站全流程建站、主题性能与 Liquid 提速、技术 SEO（爬虫限制与 JSON-LD）、产品页与结账 CRO 转化率优化，以及 Google Merchant Center / Meta / TikTok 投流协同实战协议。当用户要求搭建 Shopify 独立站、诊断低转化高弃购率、做页面提速或打通独立站广告投放漏斗时触发。"
---

# Shopify 建站、转化率优化与投流增长全栈技能 (`shopify-store-cro-growth`)

整合高星跨境与 SEO 仓库（`AgriciDaniel/claude-seo` Shopify 专属审计、`coreyhaines31/marketingskills` CRO、`nexscope-ai/eCommerce-Skills`）实战准则，避免独立站做成“漂亮但零转化、慢如蜗牛、投流亏钱”的模板店。

---

## 一、Shopify 建站与架构工程铁律

1. **主题与性能红线（Speed First）**：
   - 优先使用 Shopify Online Store 2.0 原生简洁架构（如轻量 Dawn 架构扩展），首屏图片必须加 `fetchpriority="high"` 与明确宽高比，非首屏图片强制懒加载 (`loading="lazy"`)；
   - **App 臃肿熔断**：每个安装的应用平均向 storefront 注入外部 JS 脚本；核心转化前严禁堆积弹窗倒计时、悬浮聊天气泡、花哨雪花等重脚本插件；目标移动端 `LCP <= 2.5s`、`CLS <= 0.1`、`INP <= 200ms`；
   - 未用完的已卸载 App 遗留 Liquid 代码片 (`snippets/*.liquid` 与 `theme.liquid` 残余引入) 必须清理。
2. **Shopify 专属技术 SEO 与爬虫防坑**：
   - 官方未登录爬虫单页限流（无完整站点地图访问时仅能抓约 500 URL 级或易遭结账页拦截）；**必须校准 `/sitemap.xml` 与 `/robots.txt.liquid`**；
   - **Canonical 归一化防重**：确保产品页 `/collections/*/products/*` 内链统一定向主产品规范路径 `/products/*`，防止系列路径生成重复权重分散；
   - **结构化数据 (`JSON-LD`)**：产品页强制补齐 `Product` + `Offer`（price/currency/availability/SKU）+ `AggregateRating` + `BreadcrumbList`，确保在 Google Shopping 与富摘要正确抓取；
   - 结算路径 (`/checkouts/*`)、购物车 (`/cart`)、站内搜索结果页保持 `noindex`，不浪费抓取预算。

---

## 二、高转化独立站 CRO 五秒诊断漏斗（Baymard 对标）

平均行业弃购率接近 ~70%，优化按对收入直接贡献倒序推进（**价值清晰度 → 产品页信任 → 购物车摩擦 → 结账体验**）：

### 1. 首页与落地页五秒规则
- 访客必须在 5 秒内看懂三件事：**你卖什么 / 为谁解决什么具体问题 / 凭什么比亚马逊或竞品更好**；
- 付费流量的广告点击入口不得统一丢进杂乱首页，优先落地到**高相关性单品着陆页或痛点专题合集页**；
- CTA 按钮文字体现结果而非冰冷动作（用 `Shop the 2-Min Kit` / `Get 15% Off First Order` 替代干瘪 `Submit` / `Learn More`）。

### 2. 产品详情页 (`PDP`) 必备转化模块清单
- [ ] **首屏闭环（无需滚动即完成买单决策）**：主图实拍多角度/细节图 + 真实评分与评论数 + 一句话核心利益副标题 + 明确售价/规格选择器 + 清晰发货/预计到达时间 (`Ships within 24h`) + 高对比主加购按钮 (`Add to Cart`)；
- [ ] **透明总成本防惊吓**：提前在产品页与抽屉购物车显示免邮门槛进度条、明确退换货年限与真实质保条款（隐藏高额运费是结账弃单第一杀手）；
- [ ] **消除异议 FAQ & 对比表**：用 3-5 行直白问答解决尺码/材质/兼容/关税顾虑，并对比普通替代品差异；
- [ ] **禁止虚假紧迫感**：不用每刷新就重置的假 10 分钟倒计时或虚假“还剩 2 件”，用真实库存预警或真实截单发货倒计时（如当日发货截止时间）。

### 3. 购物车与结账流摩擦拆解
- 启用**侧边栏抽屉购物车 (`Slide-out Cart Drawer`)**，减少跳转打断；内置 1 步高相关低决策门槛加价购 (`Order Bump`，价格通常 `< 20%` 主品且一键加购)；
- 结账必须默认支持**免注册游客结账 (`Guest Checkout`)**，并在顶部显眼处放快捷支付按钮（Shop Pay / Apple Pay / Google Pay / PayPal / 本地 BNPL 分期）；
- 全站信任徽章只放到关键支付/承诺处，不堆砌花哨红绿贴纸。

---

## 三、Shopify 跨平台投流与 Feed 工程闭环

1. **Google Shopping & Performance Max (PMax)**：
   - **Feed 标题优化公式**（决定 80% Shopping 免费与付费自然匹配）：
     `品牌 + 核心品类词 + 关键属性（材质/功率/型号/颜色/尺寸） + 使用场景/人群`；
   - 为利润率差异大的 SKU 打 `custom_label_0..4`（高毛利畅销款 / 清仓款 / 低客单引流款），禁止把低毛利低客单滞销品全丢进同一 PMax 系列吸干预算；
   - GMC 诊断零容忍：GTIN/MPN 准确、落地页价格币种与 Feed 实时同步、退换货与配送政策页面全站一致。
2. **Meta (FB/IG) 与 TikTok 投流闭环**：
   - 通过官方渠道打通产品目录 (`Catalog`) 同步动态产品广告 (`DPA`)，同时必须启用 **Shopify 最大化数据共享 + 服务端 CAPI**，把 `ViewContent`、`AddToCart`、`InitiateCheckout`、`Purchase`（带订单价值、货币与哈希邮箱/手机号）传回回传；
   - 广告测试采用 **3 秒钩子 + 产品演示痛点 + 真人开箱 UGC + 落地页同源首屏** 四段对齐；
   - 同步配合 `google-meta-ads-ops` 中的创意疲劳阈值与留存邮件流（弃购 1h/24h/72h 三封挽回 + 首单后交叉复购序列）把单一流量 ROI 转化为站内 LTV。

---

## 四、排查低转化/高弃购的标准化诊断输出
当用户给出店面流量与表现数据时，按漏斗逐级计算流失瓶颈：
- **CTR 低** → 素材或受众问题（不改落地页，先换钩子）；
- **落地页跳出高 / Add-to-Cart `< 5%`** → 广告与落地页预期脱节、首屏太慢、价格/价值不匹配；
- **ATC 正常但 InitiateCheckout `< 40%` 或 Purchase 完成率极低** → 突然冒出高昂运费、缺本地支付方式、强制登录、或移动端表单报错。
明确按 `P0 立刻止血 / P1 一周内提转化 / P2 长期复购增长` 排优先级并给出可执行清单。
