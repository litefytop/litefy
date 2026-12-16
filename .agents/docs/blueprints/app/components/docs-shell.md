# 导航外壳（app/components/docs-shell.tsx 与 showcase 顶栏）

做什么：文档壳与首页/展示页共用导航外观；正文归 `content/guide.md`，总览与工具页归 `.agents/docs/blueprints/app/routes/`，外观面板归 `.agents/docs/blueprints/app/components/appearance-panel.md`，横幅归 `.agents/docs/blueprints/app/components/motion-preference-notice.md`。

## 组合

- [docs-article](./docs-article.md) — 使用其 `DocsArticle`
- [docs-search](./docs-search.md) — 使用其 `useSearchHotkey`、`DocsSearchDialog`
- [docs-sidebar](./docs-sidebar.md) — 使用其 `SidebarPanel`
- [home-shell](./home-shell.md) — 使用其 `HomeShell`
- [motion-preference-notice](./motion-preference-notice.md) — 使用其 `MotionPreferenceNotice`
- [shell-header](./shell-header.md) — 使用其 `ShellFloatingBar`

## 步骤

- 层：界面域·壳层——跨页常驻外观（侧栏面板、顶栏、移动端抽屉、页脚工具区、目录栏）。本文件是多文件壳层的**入口蓝图**：`docs-shell.tsx` 是门面与主壳，`docs-sidebar.md` / `shell-header.md` / `docs-article.md` / `home-shell.md` 各约束拆出的子件；职责、网格、滚动、文案等通用约定在本文件统一写，子件蓝图只写各自那份正本。
- 拆分结构（用户定 2026-12-11）：628 行的单文件按职责拆五份，`docs-shell.tsx` 只留 `TocHeading` 类型定义、三个组件的重导出（外部 import 路径不变）与 `DocsShell` 主壳本尊；`docs-sidebar.tsx` 装侧栏树与面板（`docs-sidebar.md`）、`shell-header.tsx` 装顶栏与悬浮工具组（`shell-header.md`）、`docs-article.tsx` 装正文壳（`docs-article.md`）、`home-shell.tsx` 装首页壳（`home-shell.md`）。门面重导出是兼容层，不是逻辑副本——任何子件的实现只在它自己的文件里，门面不重复定义。
- 目录轨常驻（用户定 2026-12-16）：`main` 右侧目录轨在 `xl` 以上恒定占位 `w-56`（`sticky top-8 hidden w-56 shrink-0 self-start xl:block`），无目录页也保留空轨——正文在有/无目录时位置不变（对齐 Radix / HeroUI 固定右列口径）；`xl` 以下目录轨整体隐藏，正文居中。
24. 文字色配对与壳面分档（`.agents/skills/site-shell/references/contrast.md`）：壳面分档（用户定 2026-12-05，2026-12-07 bar 面回调）——壳根铺 `bg-muted`（壳根不铺底纹，6:3:1 档位不变），bar 面（顶栏、侧栏）同铺 `muted`（顶栏由 ShellHeader 铺 `bg-muted`，sticky 仍实面遮挡 HomeShell 整页滚动的内容；侧栏面由 Sidebar 皮肤正本铺 `bg-muted`，桌面列与移动抽屉同构；showcase 顶栏与首页顶栏同构铺 `bg-muted`），页脚铺 `muted`，侧栏适配与搜索的 Group 连接钮组不设容器面（按钮 outline 自答 `bg-background`）；`main` 铺 `bg-background`，正文配对 `text-foreground` 不变；方案层承重面无底纹——文档画布底纹与方案底纹机制均已撤销（用户定 2026-12-07），大面积冲击感由强色块与硬阴影承担；bar 面与页脚的次级文字统一继承或显式挂 `text-muted-fg`，侧栏与顶栏 logo 的 `fill` 同读 `muted-fg`；按钮自己的前景色不得覆盖表面配对。正文画布上的描述、表头以外的次要文字与目录读 `foreground`；文档表头改实色 `bg-muted text-muted-fg`，不用半透明表面色配深字。侧栏内 Tree 的行、触发钮与分组标签由消费方覆盖为 `text-muted-fg`；激活行由皮肤自答——与 TOC 同律的「marker + 品牌文字」读法（不铺包裹底，激活行 `data-[active=true]:text-primary-independent`、hover 不洗底；用户定 2026-12-05，`.agents/docs/blueprints/app/ui/skins/tree.md`），子树轨道恢复：分枝容器画竖向轨道线、marker 骑轨点亮，顶层无枝线（用户定 2026-12-10），轨道读 `--track`，消费方不再覆盖激活色。
