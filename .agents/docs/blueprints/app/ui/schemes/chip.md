# Chip 标签（app/ui/schemes/base.css 的 `@utility chip`）

1. 定位：纯样式类——无组件、无导出、无安装、无 registry 条目，类名即约定（同 `kbd` 先例），标签语义由消费方书写的原生元素（`span` / `a`）自带；跨组件复用（chip-group 的 chip 槽、展示卡标签、外观面板预览、flat / neon 示例页、app-gallery 与 download-list 模板），按 `.agents/docs/blueprints/app/ui/schemes/base.md` 职责 7 的跨组件判据进共享 `base.css`。
2. 形态：单行标签壳——`inline-flex` + `items-center`、`min-h-5` 定高、`gap-1` 内件距、`px-2` 横向内距、`rounded-sm`（小尺寸控制件读圆角阶梯，见 `.agents/docs/schemes.md`「圆角」第 6 条）、`border: var(--border-width-control) solid var(--color-border)`、`text-xs` + `leading-4` 排版、`whitespace-nowrap`、`text-decoration-line: none`。
3. 排版：chip 自带 `text-xs`，一律比 `text-sm` 正文小一档（表格状态场景的定档，用户定 2026-11-27）；不属 label 体系、不挂 `control-label` / `text-label` 一类档外排版，外部也不得覆写字号（用户定 2026-11-27）。
4. 配色不进 utility：七档配方由消费方类串给出——surface `bg-background text-foreground`（Chip 归 background 车道：它是可点可删的控件面，不是承载内容的 muted，见 `.agents/docs/blueprints/app/ui/schemes/elevation.md`）、primary / success / warning / destructive / info 各配同族 `*-foreground`、outline `bg-transparent text-foreground`；配方正本表在 `content/docs/utility/chip.zh.mdx`。可点标签统一走「text 按钮套 chip」组合（`.agents/docs/blueprints/app/ui/skins/button.md` 第 7 条），chip 恒为 chip 尺寸、链接 / 按钮形态不抬高（用户定 2026-11-27）。
5. 截断：chip 本体不设宽度上限；chip-group 的 chip 槽自行叠 `max-w-40 shrink-0 overflow-hidden text-ellipsis`（`.agents/docs/blueprints/app/ui/skins/chip-group.md` 第 2 条）。
6. 专属令牌：无。
