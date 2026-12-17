# Meter 皮肤（app/ui/skins/meter.tsx）

做什么：Meter 皮肤——连续条量具（模仿原生 meter 形态，与 Progress 拉开——量具是区间读数、Progress 是任务进度），单形态无变体。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [meter](../components/meter.md) — 使用其 `Meter`、`MeterProps`

## 步骤

- 定位：同「做什么」。
- 结构（读数与轨道同轴——slider 文字槽车道）：根 `flex w-full items-center gap-2`；轨道（`track` 槽）`grow min-w-0 h-2 rounded-pill bg-track shadow-track overflow-hidden`（读 `--track` + `shadow-track`，见 `schemes/elevation.md`「轨道车道」）；指示条（`fill` 槽）`h-full rounded-pill` + 宽度过渡 `duration-md`；读数（`value` 槽）`shrink-0 whitespace-nowrap text-xs tabular-nums text-foreground`（`aria-hidden`——值由 `role="meter"` + `aria-valuenow` 表达），内容为原始读数（非百分比）。禁用态轨道整条换 `bg-disabled`、不叠 `shadow-track`。
- 颜色通道（禁动态改令牌值）：废 `--litefy-arc` / `--litefy-arc-fill` 别名设值；根挂 `group/meter`，填充条直接门控颜色工具类——缺省 `bg-success`，`group-data-[zone=warning]/meter` → `bg-warning`、`group-data-[zone=destructive]/meter` → `bg-destructive`。对 `track` 亮档不足 3:1 是既接受项；填充图由颜色工具类内置（`@utility bg-*` 已带 `background-image: var(--fill-*, none)`），纯色案答 `none` 自动回落、渐变案随族渐变。
- 专属令牌：无（弧色 / 填充图别名通道已废）。