---
name: handcrafted-web-design
description: 资深前端工程师级网页设计与高质感构建技能，彻底消除“人工智能模板味（AI Slop）”。当用户要求设计、编写、重构或优化官网、着陆页、产品展示页、作品集或企业独立站时强制触发。自动联动开源素材库 `holz2022/web-design-sucaiku` 的 8 大流派色板、非对称网格、零依赖 CDN 代码底座与手搓工程戒律。
---

# 资深前端“手搓感”网页构建技能 (`handcrafted-web-design`)

本技能用于让任何 AI 产出的网页**一眼像十年资深 Web 前端工程师逐像素手写打磨，而非 AI 生成的套路化“紫蓝发光三栏模板”**。

---

## 第一步：前置强制检索（未查先写视为违规）

在输出任何 HTML / CSS / React 页面代码之前，先联网读取主设计素材库的单链全量手册与手搓戒律：
1. **单链全量设计词典**：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/llms-full.txt`
2. **手搓工程戒律书**：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/16_handcrafted_craft_protocol.md`
3. 按业务场景可选读对应骨架样板：
   - 极简去炫技手搓标杆：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/04-handcrafted-editorial-atelier.html`
   - 工业装备 / B2B 官网：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/01-industrial-swiss-b2b.html`
   - 科技软件 / SaaS 旗舰：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/02-dark-studio-saas.html`
   - 温润出版 / 高定品牌长卷：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/templates/03-warm-editorial-story.html`

---

## 第二步：先输出简明《设计决策确认单》，锁定四项约束

1. **选定唯一美学流派 (`data-archetype`)**：在 8 套预设流派中只选 1 套，严禁混搭：
   `swiss-print` / `dark-studio` / `warm-editorial` / `forest-atelier` / `bauhaus-poster` / `ocean-glass` / `crt-telemetry` / `chrome-y2k`
2. **选定反常规版式节奏**：相邻两屏严禁连续使用相同栏数（交替运用全宽通栏、1.15fr/0.85fr 非对称分栏、1px 暴露结构网格、粘性左文右表）。
3. **锁定特效预算 = 1**：整页最多启用 **1 处** 抢眼动态焦点（如首屏 WebGL2 着色器或粒子网）；其余 80% 区域必须退回克制的 1px 细分隔线、准确留白反差与清晰排印。
4. **中文与西文排印校准**：中文正文 `16-17px` 配 `line-height: 1.72-1.85`；中文标题严禁强拉过宽字距；所有指标数字、报价、温度与尺寸强制启用 `font-variant-numeric: tabular-nums`。

---

## 第三步：三条绝不触碰的“反人工智能味”红线

1. **禁止 AI 八股文假大空文案**：
   - 严禁出现：“重塑未来”、“赋能”、“下一代”、“一站式”、“极致体验”、“颠覆性”、“科技感”、“Empower / Seamless / Next-gen”。
   - 必须改写为带有**真实物理公差、材质标号、响应毫秒数、工时实测数据或坦诚工艺约束**的人话。
2. **禁止全站套进圆角卡片盒子（去盒子化原则）**：
   - 至少 60% 以上的文案与数据直接落在页面底色或 `1px` 分隔线上，避免“左中右三张圆角小卡片里各配一枚闪电/火箭图标”。
   - 对于硬件、机械或系统架构页，优先手绘干净的 **SVG 正交工程线框示意图**（带虚线尺寸与部件交互高亮）代替装饰性小图标。
3. **禁止死组件与廉价弹窗动画**：
   - 规格表或列表应尽量配备真实可工作的**JS 分类筛选或一键复制状态反馈（显示已复制 1.5s 后复位）**；
   - 弹窗动画从 `scale(0.96)` 起步，严禁 `scale(0)` 与 `transition: all`，所有动效包裹 `@media (prefers-reduced-motion: reduce)`。

---

## 第四步：优先挂载现成零依赖 CDN 底座

静态 HTML / CMS 项目直接引入以下开源加速文件（`jsDelivr @main`）：
- `snippets/design-tokens.css`（字体栈、流体字号、`linear()` 弹簧、切角遮罩）
- `snippets/backgrounds.css`（网格、点阵、光斑与 12 款纯 CSS 几何底纹）
- `snippets/bento-layouts.css`（12 列不对称网格、1px 矩阵、Sticky 分栏、规格列表）
- `snippets/modern-css-fx.css`（8 大流派主题、Scroll-Driven、View Transitions、`@starting-style`）
- `snippets/ui-components.css`（硬件窗、对比滑块、Dock、Grid 手风琴、定价双卡、时间轴、终端卡）
- 按需挂载 `motion-utils.js` / `shader-canvas.js` / `creative-blocks.js`

---

## 交付前终审（必须逐项过检）
- [ ] 全页动态焦点是否不超过 1 项，无紫粉光晕堆砌？
- [ ] 所有数字/价格/型号对齐是否开启 `tabular-nums` 且键盘焦点 `:focus-visible` 清晰可见？
- [ ] 文案是否已彻底清零“重塑/赋能/下一代”等空话并替换成具体参数事实？
- [ ] 移动端（`375px`）是否存在横向溢出？
