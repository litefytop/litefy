# ThoughtLine 骨架（app/ui/components/thought-line.tsx）

做什么：AI 思考过程行——思考中是「呼吸图标 + 工作文案 + 实时秒表」，过程步骤在行下逐条附加；结束后整行一拍定格为「完成文案 + 冻结秒表」，步骤折叠收进行内。

## 组合

- [lattice-loader](./lattice-loader.md) — 使用其 `LatticeLoader`、`LatticeLoaderClassNames`

## 步骤

1. Props：`working?: boolean`（默认 `true`；再次置 `true` 重开秒表并展开）、`label?: string`（默认 `"Thinking…"`）、`doneLabel?: string`（默认空——有秒表时补为 `Thought for`，无秒表且为空用 `Done thinking`）、`glyph?: "lattice" | "sparkle" | "dot" | "none" | React.ReactNode`（默认 `"lattice"`；`"lattice"` 组合 LatticeLoader——思考中渲染波形、定格渲染对勾）、`latticeClassNames?: LatticeLoaderClassNames`（直通其 `classNames`；`classNames.lattice` 只着装加载器根）、`steps?: string[]`（追加式轨迹：末条进行中，其余已完成）、`collapsible?: boolean`（默认 `true`，行成为轨迹开关）、`collapseOnSettle?: boolean`（默认 `true`）、`settleAfter?: number`（秒；0 = 等 `working` 翻 `false`）、`elapsed?: number`（受控秒数，传入则内部时钟不跑）、`showTimer?: boolean`（默认 `true`）、`renderLabel?: (text: string, working: boolean) => React.ReactNode`、`onSettle?: (seconds: number) => void`（每次定格回调一次）、`className` / `classNames`（`line` / `glyph` / `body` / `label` / `lattice` / `timer` / `chevron` / `steps` / `stepsShell` / `step` / `stepMarker` 槽）/ `style`，其余 `div` 属性透传。
2. 结构：根 `div[data-working][data-collapsible][data-open]` → 行件（`collapsible` 且有步骤时为 `button[type=button][aria-expanded][aria-controls]`，否则 `div`）内依序 glyph 槽、body 槽（`relative` 叠放锚——label 槽（`aria-live="polite"`）、完成文案直渲（皮肤经 `renderLabel` 包装成与 label 同格叠放交叉淡变）、timer 槽）、chevron 槽（`collapsible` 且有步骤才渲染）→ 步骤列表 `ul[id][data-open]` > 折叠壳 `div[stepsShell 槽]`（0fr 折叠技巧的直接 grid 子项，皮肤挂 `min-h-0 overflow-hidden`）> `li`（`stepMarker` 槽 + 文案；已完成 marker 为内置 `Check`，进行中为空 `span[data-current=true]`）。
3. 行为：内部时钟以 100ms 粒度累计秒数（`elapsed` 受控不跑，仅 `working` 时计时）；定格触发 = `working` 翻 `false` 或 `settleAfter` 到点，`onSettle` 带冻结秒数回调一次；`collapseOnSettle` 时列表 `data-open` 翻 `false`；`collapsible` 时行件切换 `data-open`；`working` 重新为 `true` 时秒表归零重跑、列表展开。
4. 外观交给皮肤：呼吸、扫光、定格淡变、步骤显隐与折叠全由皮肤按 `data-working` / `data-open` 表达；骨架零样式 class；图标只用库内置图标（sparkle = 内置星形，chevron = `ChevronDown`）。