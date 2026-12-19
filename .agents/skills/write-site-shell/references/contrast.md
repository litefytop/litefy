---
name: contrast
description: 业务层文字色配对规则：画布、表面填充、状态填充、独立语义前景与代码块各自读哪个前景色。写或改站点外壳、页面、demo、样式的任何 class 串（app/components、app/routes、app/demos、app/styles）前调用。
---

# 业务层文字色配对（app/components · app/routes · app/demos · app/styles）

1. 画布与浮层：`bg-background`、透明背景与 `bg-background` 上的正文、次要文字、说明、占位、图标一律读 `foreground`；层级靠字号、字重与间距，不把 `muted-fg` 当通用弱化文字色。
2. 表面填充：实际铺 `bg-muted`（含方案渐变填充）的容器必须显式或经父容器继承 `muted-fg`；嵌套换回 `bg-background` 或透明背景时重新继承或改回 `foreground`。
3. 状态填充：`bg-primary` / `bg-accent` / `bg-<status>` 及 `-hover` 分别配 `text-primary-fg` / `text-accent-fg` / `text-<status>-foreground`；换背景档就在同串写配对前景（`hover:bg-accent` 带 `hover:text-accent-fg`）。同一 `-foreground` 对静置与 `-hover` 档都过 AA，日 / 夜不必再切文字色（`blueprints/app/ui/schemes/elevation.md`「选色与配对律」第 2 条）。
4. 独立语义前景：不在状态块内的文字、图标与边框挂 `text-<status>-independent` / `border-<status>-independent`；它是状态令牌的机制别名，不占色板槽位，四案在 `:root` / `.dark` 直接给字面值（日档深色、夜档亮色，四案同一套，对各自画布 AA，见 `.agents/docs/schemes.md`「词表」第 3 / 4 条）。四案语义块同为软色块（日 50 底配 800 `-fg`、200 `-border`、400 `-fill`，夜 600/20 底配 300 `-fg`、900 `-border`、500 `-fill`），`-fg` 只准压在本族 `bg-<status>` / `bg-<status>-hover` 上，状态块描边与立条走 `border-<status>-border`，计量条 / 进度条填充、涨跌面积与柱、状态圆点等数据图形走 `bg-<status>-fill` / `fill-<status>-fill`（不得用软背景档当图形填充）；画布上的独立文字 / 图标 / 描边一律走 `-independent`。状态块内文字仍只用 `text-<status>-foreground`。
5. 已删槽位：业务层不用 `text-on-surface`；表面文字统一 `text-muted-fg`。
6. 代码块：Shiki 代码读亮暗主题；行号与普通注释读 `foreground`，增删行 `+` / `-` 读 `success` / `destructive`，不用表面文字色或状态前景色直接落画布。neon-gradient 背景三档随日 / 夜分档（`.agents/docs/schemes.md`「逐案签名」第 4 条），代码车道按 `.dark` 走共享 `app/styles/shiki.css`，站点入口不强制钉暗档。
7. 外壳与工具页：文档跳转链接聚焦铺 `bg-muted` 时配 `text-muted-fg`；HomeShell 页脚根与子文字都读 `muted-fg`，hover 不切回画布白字；颜色工具的画布标签与说明读 `foreground`，结果条整条 `bg-muted text-muted-fg`，条内按钮保留自己的背景 / 前景配对。
8. 校验：neon-gradient 背景分档 + 品牌语义单档（`.agents/docs/schemes.md`「逐案签名」第 4 条）必须达 WCAG 2.2 AA——正文 ≥ 4.5:1，大字 ≥ 3:1，必要图标 ≥ 3:1；同页检查静置、hover、选中与焦点态。
9. 底档分派（正本判据 `blueprints/app/ui/schemes/elevation.md`「两层底色」与「归属判据」）：
   - 壳层常驻大面积（顶栏、侧栏、页脚、分区带）→ `bg-muted`（职责是隐退，不承载阅读内容）
   - 文档页阅读画布 `main` → `bg-background` 平涂（底档仍是 `background`、6:3:1 不变；`docs-grid` 底纹已撤）
   - 嵌在正文承载文字与控件的容器（面板、结果区、示例框）→ `bg-background`；Card → `bg-card`（shadcn 别名槽，默认同画布值）
   - 输入壳与其内输入、值区、多行域 → `bg-background`
   - 轨道族（进度底、Slider 槽、Switch 轨、Toc / FloatingToc 线、Steps 连线）→ `bg-track`（从画布派生：线状靠明度差，面状叠 `shadow-track` 上缘暗影；不设 3:1 底色对比，见 `elevation.md`「轨道车道」）
   - Popover / Dialog 面板及默认内件 → `popover`（shadcn 别名槽，默认同画布值），面板内不铺 `muted`
   - 逐处按「基底还是阅读画布」二分，不看视觉习惯；改档同步文字配对（第 1 / 2 条），亮暗两档各测（neon-gradient 背景两档各测，品牌与语义同值只测一遍）。