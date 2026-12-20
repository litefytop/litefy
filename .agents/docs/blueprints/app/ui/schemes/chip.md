# Chip 标签（app/ui/schemes/base.css 的 `@utility chip`）

1. 定位：纯样式类——无组件、无导出、无安装、无 registry 条目，类名即约定；标签语义由消费方原生元素（`span` / `a`）自带。跨组件复用（chip-group 的 chip 槽、展示卡标签、外观面板预览、flat / neon 示例页、app-gallery 与 download-list 模板），按 `base.md` 职责 7 的跨组件判据进共享 `base.css`。
2. 形态：单行标签壳——`inline-flex items-center`、`min-h-5` 定高、`gap-1` 内件距、`px-2` 横向内距、`rounded-sm`（圆角阶梯，见 `schemes.md`「圆角」第 6 条）、`border: var(--border-width-control) solid var(--color-border)`、`text-xs` + `leading-4`、`whitespace-nowrap`、`text-decoration-line: none`。
3. 排版：自带 `text-xs`（比 `text-sm` 正文小一档）；不属 label 体系，不挂 `font-label tracking-label case-label` / `text-label` 一类档外排版，外部不得覆写字号。
4. 配色不进 utility：七档配方由消费方类串给出——surface `bg-background text-foreground`（Chip 归 background 车道：可点可删的控件面，见 `elevation.md`）、primary / success / warning / destructive / info 各配同族 `*-foreground`、outline `bg-transparent text-foreground`；配方正本表在 `content/docs/utility/chip.zh.mdx`。可点标签走「text 按钮套 chip」（`skins/button.md` 第 7 条），chip 恒为 chip 尺寸、链接 / 按钮形态不抬高。
5. 截断：chip 本体不设宽度上限；chip-group 的 chip 槽自行叠 `max-w-40 shrink-0 overflow-hidden text-ellipsis`（`skins/chip-group.md` 第 2 条）。
6. 专属令牌：无。