# Chart 皮肤（app/ui/skins/chart.tsx）

1. 组合（自上而下）：toolbar（工具栏，根内第一行）+ body（relative 定位上下文）+ canvasWrap（透明画布不铺底色，底色由消费方背景承担，见 use-chart-palette.md）+ canvas + tooltip 五槽位（容器 / 标题 / 行 / 色块 / 数值）→ 图例（`classNames.legend` 接 `ChartLegend` 皮肤，`legendPlacement` top 时紧随工具栏、bottom 时在画布下方）。工具栏样式：`flex items-center justify-end gap-1 mb-1`，右对齐贴图表上缘；按钮为小号图标钮（`h-7 w-7` 圆角、`border-border` 细边框、`text-foreground`，未按住时 hover 吃 `accent` 悬停态、门控在 `not-aria-pressed:` 上），平移按钮激活态走 `aria-pressed:bg-primary aria-pressed:text-primary-foreground`（与 skins/toggle.tsx 同款令牌，solid 方案），激活态不响应 hover（2026-12-07 用户裁定）。canvas 光标随模式切换：zoom 模式 `cursor-crosshair`，pan 模式 `cursor-grab`——骨架以 `data-mode` 属性暴露当前模式，皮肤用 `data-[mode=pan]:cursor-grab` 表达；tooltip 与图例样式不变。
2. 绘色机制：canvas 像素由 JS 色板绘制——默认 fixed 模式前 8 色从固定 Tailwind 色板按序抽取（浅底 300 档、深底 200 档——语义同款档位，明暗由根元素 dark 类判定），超出 8 色以 `--primary` 色相按黄金角续接；色板不强制对底 ≥3:1（量具类不强制 1:3，用户定则；见 use-chart-palette.md）；tooltip 色块与画布序列同源（同一色板值内联）。DOM 零件不自行持色值，运行期数据色是外观通道的已注明例外。
3. 模式开关：`--chart-palette-mode`（`fixed` | `mono`）由消费者经内联样式设置、JS 读取，皮肤不经手。
4. 卡面开关：`framed: boolean`（皮肤层自有 prop，非骨架 ChartProps 成员，默认 false）——true 时根元素叠卡面规格 `rounded-lg bg-background text-foreground border-frame border-border shadow-block p-3`（与 skins/card.tsx `cardClasses` 同源，独立区块卡），供直接放在页面画布上的图表托起注意力；嵌入已有卡片/面板容器时保持 false，避免双层卡面。
5. 专属令牌：无（色板为运行期派生，非色板槽位）。
