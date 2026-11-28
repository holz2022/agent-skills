---
name: standalone-ui-blocks
description: 高定独立网页组件与局部交互积木锻造技能。当用户明确只需要制作单个独立页面组件或局部功能板块（如导航栏、定价切换卡片、折叠问答手风琴、前后对比拖拽滑块、产品参数筛选表、硬件浏览器外框、交互式工程图解或模态弹窗）时触发，严禁擅自扩写无关整站。
---

# 独立高定网页组件积木技能 (`standalone-ui-blocks`)

专为“**不重构整站，仅精准构建某一个高品质组件或功能模块**”而设计，直接复用 `holz2022/web-design-sucaiku` 中经过验证的零依赖 CSS/ES Module 原语。

---

## 第一步：按需求从组件目录精准选型

先查阅最新机器可读清单或组件烹饪手册：
- 机器结构词典：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/registry.json`
- 独立组件代码配方：`https://raw.githubusercontent.com/holz2022/web-design-sucaiku/main/14_component_blocks_cookbook.md`

### 常用高定积木映射表

| 目标组件需求 | 选用原语 / 样式类 | 关键工程特征 |
| :--- | :--- | :--- |
| **苹果邻近放大停靠导航坞** | `.ui-dock` + `.ui-dock-item` | 零 JS 纯 CSS `:has()` 邻近图标物理缩放 + 浮动标签 |
| **零脚本丝滑展开问答 / 手风琴** | `.ui-accordion` + `<details>` | CSS Grid `0fr -> 1fr` 行高插值 + 旋转十字号 |
| **月付 / 年付（或单台 / 整线）定价切换** | `.ui-segmented` + `.ui-pricing-grid` | `tabular-nums` 等宽防抖切换 + 主推卡可配 `.fx-border-beam` |
| **改造前后拖拽对比视窗** | `.ui-compare` + `initCompareSlider()` | `setPointerCapture` 流畅拖拽 `clip-path` 分屏比对 |
| **硬件软件样机窗 / 数据走势区** | `.ui-browser-frame` + 矢量面积图 | 带真实窗口顶栏与精准渐变填充曲线 SVG |
| **交互步骤 / 交付流程时间轴** | `.ui-timeline` + `.ui-timeline-step` | 垂直导轨连接等宽序号标签 |
| **可筛选与一键复制的工程规格表** | `data-filter` 过滤 + `data-sku` 复制 | 点击按钮实时过滤行，点击型号显示“已复制”1.5s 状态反馈 |
| **交互式正交部件剖面示意图** | 内联 SVG + `[data-part]` 双向悬停 | 鼠标悬停图上标号或下方条目，两侧同步高亮对应构件 |

---

## 第二步：独立交付与隔离规则

1. **宿主兼容性**：组件样式必须通过 CSS 变量（`--fx-bg`, `--fx-surface`, `--fx-ink`, `--fx-hairline`, `--fx-accent`, `--fx-radius`）自适应宿主站点的浅色/暗黑模式或 `data-archetype`，若不依赖外部 CDN 则将最小必要样式内联并包裹作用域前缀（避免污染全局 `*` 或 `body`）。
2. **禁止越权改写**：当用户仅要求生成或插入某个组件模块时，只输出或修改目标组件代码与必需调用，绝不擅自重写宿主页面其他无关区域。
3. **无障碍与减弱动效**：交互按钮须具备明确 `aria-pressed` / `aria-selected` / `:focus-visible` 焦点环，且所有关键帧/过渡均遵守 `@media (prefers-reduced-motion: reduce)`。
