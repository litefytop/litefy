# 指南页 Hero 区（app/components/guide-hero.tsx · GuideHero）

做什么：指南页（介绍、安装、图标库、智能体接入、动画与系统设置）开篇的图文 Hero 带——眉标、大标题、一句导语、可选行动链接、指标行与右侧视觉插槽；整块是脱离 `.typography` 长文排版的独立岛（根挂 `not-typography`）。

## 组合

- [site-skin](./site-skin.md) — 使用 `useSiteSkin()` 取 `buttonVariants`、`cn`
- [icons](./icons.md) — 使用 `ArrowRight`

## 步骤

- 层：界面域·壳层（嵌在指南正文的版式件，随所在页一起双语验收）；MDX 注册见 [mdx](./mdx.md)。
- props：`eyebrow`（必填）、`title`（必填，ReactNode）、`lede`、`actions?: { label, href, variant?: "primary" | "outline" }[]`、`stats?: { value, label }[]`、`visual?: ReactNode`、`children?: ReactNode`（`children` 与 `visual` 同作右栏视觉插槽，`visual` 优先）。
- 外框：`card` 圆角描边卡，`relative my-6 overflow-hidden bg-card text-card-fg`；有视觉插槽时 `md` 以上两列 `minmax(0,1.15fr) / minmax(0,0.85fr)` 居中对齐，无视觉时单列。
- 左栏：`typo-overline text-primary-independent` 眉标 → `typo-headline` 标题（`<h2>`，页面 h1 归 `DocsArticle`，不抢文章目录）→ `max-w-[36em] typo-secondary` 导语 → 行动行：以 `/` 起头的站内 href 走 `Link` 并经 `toSchemeHref(pathname, href)` 保留当前皮肤前缀，`#` 锚点走原生 `<a>`，外观取 `buttonVariants.primary` / `buttonVariants.outline`，主按钮尾挂 `ArrowRight` → 指标行 `<dl>`（`border-t` 分隔、流式换行）：`dt` 用 `typo-h2` 显示数值，`dd` 用 `text-xs typo-secondary` 显示说明。
- 右栏：原样渲染视觉插槽（介绍页以 children 传 `<LayerDiagram />`），自身不包第二层面板。
- 文案全部由 MDX 传入，组件不内置语言分支。