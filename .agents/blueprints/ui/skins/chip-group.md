# ChipGroup 皮肤（app/ui/skins/chip-group.tsx）

1. 度量双轨：屏上一行 + 屏外测量副本（`-top-[9999px] -left-[9999px]`、`pointer-events-none`）——副本供溢出测量，必须与行同款排版，chip 外观经 `classNames.chip` 同时发给两轨；行只补收口的 `max-w-full overflow-hidden`。
2. Chip 槽：`min-h-5` 小条，`rounded-sm` 圆角 + `border-control` 边宽档 + `px-2` 内边距，`text-xs` + `leading-4`（≤ 正文档——表格状态场景比 `text-sm` 正文小一档，用户定 2026-11-27），不换行；不挂任何 label 排版项——chip 不属 label 体系，自有风格，外部也不得覆写字号（禁 `text-label` 一类档外覆写，用户定 2026-11-27）；基础底色 `bg-background` 配 `text-foreground` 文字色（Chip 归 background——它是可点可删的控件面，不是承载内容的muted，见 `ui/schemes/elevation.md`）。链接 / 按钮形态不抬高：chip 恒为 chip 尺寸（用户定 2026-11-27），可点形态统一走「text 按钮套 chip」组合（见 `ui/skins/button.md` 第 6 条）。
3. 变体纯皮肤态、JS 选择（button 范式，用户定 2026-11-23）：皮肤层定义 `chipVariants` 映射（surface / primary / outline / success / warning / destructive / info，各一条扁平类串——背景档 + 配对 `*-foreground` 文字色），skin wrapper 经 `pickVariant` 读组级 `data-variant` 取键、选 `chipVariants[key]` 一条并入 chip 槽发给所有 chip（默认 surface）。变体不是逻辑状态：不挂 data 属性做样式门控、不在 class 枚举 `data-[variant=...]`；骨架 `ChipItem` 不含 variant，变体不进骨架接口。
4. 溢出槽（more）：`inline-flex shrink-0`，装载省略 chip——同一 chip 类叠 `max-w-40` 截断。
5. 专属令牌：无。
