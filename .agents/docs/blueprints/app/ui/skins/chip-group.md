# ChipGroup 皮肤（app/ui/skins/chip-group.tsx）

做什么：ChipGroup 皮肤——屏上一行 + 屏外测量副本（`-top-[9999px] -left-[9999px]`、`pointer-events-none`）——副本供溢出测量，必须与行同款排版，chip 外观经 `classNames.chip` 同时发给两轨；行只补收口的 `max-w-full overflow-hidden`。

## 组合

- [chip-group](../components/chip-group.md) — 使用其 `ChipGroup`、`ChipGroupProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 度量双轨：同「做什么」。
2. Chip 槽：共享 `chip` 类给形体与排版（`schemes/chip.md`），槽位再补三件——配色一档 `bg-background text-foreground`（Chip 归 background 车道，见 `schemes/elevation.md`）与溢出截断 `max-w-40 shrink-0 overflow-hidden text-ellipsis`；槽位不挂任何 label 排版项，外部不得覆写字号；可点形态不在此抬高（「text 按钮套 chip」见 `skins/button.md` 第 6 条）。
3. 组级配色：皮肤不读组级 `data-variant`、不做 JS 选键、不导出类常量；整组换色由消费方传 `classNames.chip` 的配色串（七档配方见 `content/docs/utility/chip.zh.mdx`）。
4. 溢出槽（more）：`inline-flex shrink-0`，同一 chip 类叠 `max-w-40` 截断，配色随消费方在 more 槽里自答。
5. 专属令牌：无。