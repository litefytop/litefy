# 展示页悬浮回顶（app/components/showcase-back-to-top.tsx）

做什么：展示页悬浮回顶——三条预设 showcase 裸页的悬浮回顶钮。

## 组合

- [use-motion-preference](../ui/utils/use-motion-preference.md) — 使用其 `useMotionPreference`

## 步骤

- 层：界面域·交互件。页头、页脚归 `.agents/skills/write-site-shell/references/showcase-shared.md`；按钮观感全归皮肤（`app/ui/skins/button.md`），本件只做挂载位置、出现条件与回顶动作。
- 单钮：展示页只挂这一枚悬浮件。不做回底，不接文档的 `FloatingNav`（那件绑 page-tree、前后页与 `Ctrl+↑↓←→`，属文档壳，见 `docs-shell.md`）。
- 观感：`Button` 皮肤 `data-variant="outline"`、无 children——纯图标契约由皮肤自答 `pure-icon`，禁手写 `px-0` / `aspect-square`（`app/ui/skins/button.md` 第 2 条）；图标 `ChevronUp`，`aria-label` / `title` =「回到顶部」/ `Back to top`；叠 `shadow-elevated`，圆角随车道令牌。
- 出现条件：窗口滚动过一屏（`scrollY > innerHeight * 0.9`）才渲染，回顶后自行消失；`scroll` 监听 `passive`，卸载即解绑。
- 位置：`fixed end-4 bottom-4`（`md` 起 `end-6 bottom-6`），`z-40`；窄档同样挂载。
- 回顶：`window.scrollTo` 平滑回顶，减动效（`useMotionPreference().reduced`）时改 `auto`；不改 URL、不动 hash。
- 文案：`LABELS` 字典按 `lang` 索引（`app/lib/i18n.md` 第 8 条），组件吃 `lang` prop。