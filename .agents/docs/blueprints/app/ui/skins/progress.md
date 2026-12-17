# Progress 皮肤（app/ui/skins/progress.tsx）

做什么：Progress 皮肤——读数与轨道同轴（slider 文字槽车道）：根 `group flex w-full min-w-0 items-center gap-2`，不设固定最小宽；轨道（`track` 槽）`grow min-w-0 h-2 rounded-pill bg-track shadow-track overflow-hidden`（8px 量具车道，见 `schemes/elevation.md`「轨道车道」）；读数（`value` 槽）`shrink-0 min-w-11 text-right whitespace-nowrap text-xs tabular-nums text-foreground`（`aria-hidden`——值由 `role="progressbar"` + `aria-valuenow` 表达；`min-w-11` 预留 `100%` 全宽、`text-right` 恒贴右缘，轨道宽度恒定）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [progress](../components/progress.md) — 使用其 `Progress`、`ProgressProps`

## 步骤

1. 形态：同「做什么」；禁用态轨道整条换 `bg-disabled`、不叠 `shadow-track`。
2. 填充条：`rounded-pill` + 门控颜色工具类（见 3）+ 宽度过渡 `duration-md`；无末端竖线。
3. 颜色通道（禁动态改令牌值）：废 `--litefy-arc` / `--litefy-arc-fill` 别名设值；根已有 `group`，填充条直接门控颜色工具类——缺省 `bg-primary`，`group-data-[abort=true]` → `bg-destructive`、`group-data-[complete=true]` → `bg-success`、`group-data-[paused=true]` → `bg-warning`，源序 abort > complete > paused；填充图由颜色工具类内置（`@utility bg-*` 已带 `background-image: var(--fill-*, none)`），纯色案答 `none` 自动回落；缺省档走 solid 方案，语义四态仍在 fill 方案随族渐变。剩余量 / 倒计时读数不进本组件（量具分档归 Meter）。
4. meter 档（`data-variant="meter"`）：轨道经 `group-data-[variant=meter]` 升 `h-3` + `border-frame` 描边；内联细条恒 `h-2`、meter 恒 `h-3`，两档高度都走数字乘道。
5. 专属令牌：无——`--litefy-percent` 为注册机制属性；弧色 / 填充图别名通道已废。