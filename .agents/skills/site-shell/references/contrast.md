---
name: contrast
description: 业务层文字色配对规则：画布、表面填充、状态填充、独立语义前景与代码块各自读哪个前景色。写或改站点外壳、页面、demo、样式的任何 class 串（app/components、app/routes、app/demos、app/styles）前调用。
---

# 业务层文字色配对（app/components · app/routes · app/demos · app/styles）

1. 画布与浮层：`bg-background`、透明背景与 `bg-background` 上的正文、次要文字、说明、占位文字、图标一律读 `foreground`；层级靠字号、字重与间距表达，不把 `muted-foreground` 当通用弱化文字色。
2. 表面填充：实际铺 `bg-muted`（含方案渐变填充）的容器必须显式或经父容器继承 `muted-foreground`；嵌套换回 `bg-background` 或透明背景时必须重新继承或显式改回 `foreground`。
3. 状态填充：`bg-primary` / `bg-accent` / `bg-<status>` 及其 `-hover` 悬停态分别配 `text-primary-foreground` / `text-accent-foreground` / `text-<status>-foreground`；换背景档就在同串写上新档的配对前景（`hover:bg-accent` 带 `hover:text-accent-foreground`）——同一枚 `-foreground` 对静置背景与 `-hover` 两档都过 AA，日/夜两档不必再切文字色，成套律由令牌层保证（`.agents/docs/blueprints/app/ui/schemes/elevation.md`「选色与配对律」第 2 条）。
4. 独立语义前景：不落在对应状态块内的文字、图标与边框统一挂 `text-<status>-independent` / `border-<status>-independent`；该角色是状态令牌的机制别名，不占色板槽位，由各方案按实际背景取值（minimal / flat-minimal / neo-brutalist 夜档读 `<status>-hover`、neon-gradient 夜档读 `<status>`、日档读同族 800 档字面，见 `.agents/docs/schemes.md`「词表」第 3 / 4 条）。状态块内文字仍只用 `text-<status>-foreground`。
5. 删除槽位：业务层不使用已删除的 `text-on-surface`；表面文字统一写 `text-muted-foreground`。
6. 代码块：Shiki 代码本身继续读亮暗主题；行号与普通注释读 `foreground`，增删行的 `+` / `-` 读 `success` / `destructive`，不用表面文字色或状态前景色直接落在画布上。neon-gradient 背景三档随日/夜分档（`.agents/docs/schemes.md`「逐案签名」第 4 条），代码车道与其它方案一样按 `.dark` 类走共享 `app/styles/shiki.css`，站点层入口不再强制钉暗档。
7. 外壳与工具页：文档跳转链接聚焦时铺 `bg-muted` 必须配 `text-muted-foreground`；HomeShell 页脚根与子文字都读 `muted-foreground`，hover 不切回画布白字；颜色工具的画布标签与说明读 `foreground`，结果条整条铺 `bg-muted text-muted-foreground`，条内按钮保留自己的背景与前景配对。
8. 校验：neon-gradient 背景分档 + 品牌语义单档（`.agents/docs/schemes.md`「逐案签名」第 4 条）必须达到 WCAG 2.2 AA——正文至少 4.5:1，大字至少 3:1，必要图标至少 3:1；同一页面同时检查静置、hover、选中与焦点态。
9. 底档分派（正本判据 `.agents/docs/blueprints/app/ui/schemes/elevation.md`「两层底色」与「归属判据」）：壳层常驻大面积（顶栏、侧栏、页脚、分区带）留 `bg-muted`——它的职责是隐退，不是承载阅读内容；文档页阅读画布 `main` 挂 `bg-background` 平涂（底档仍是 `background`、6:3:1 不变；2026-12-07 `docs-grid` 方格底纹整体撤销）；嵌在正文里承载文字与控件的容器（面板、结果区、示例框）挂 `bg-background`、Card 挂 `bg-card`（shadcn 别名槽，默认与画布同值）；输入壳与其内输入、值区、多行域同挂 `bg-background`（井档已撤销，用户定 2026-11-25，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`）；轨道族（进度底、Slider 槽、Switch 轨、Toc / FloatingToc 线、Steps 连线）自 2026-12-10 方案 B 起不再镂空透出 `muted`、改读从画布派生的 `bg-track`（线状靠明度差、面状叠 `shadow-track` 上缘暗影；不设 3:1 底色对比，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`「轨道车道」）；Popover / Dialog 面板及其内默认组件一律 `popover`（shadcn 别名槽，默认与画布同值），不在面板内铺 `muted`。逐处按「这块是基底还是阅读画布」二分，不看视觉习惯；改档时同步文字配对（第 1 / 2 条），亮暗两档各测一次对比（neon-gradient 背景两档各测一次，品牌与语义同值只测一遍）。

