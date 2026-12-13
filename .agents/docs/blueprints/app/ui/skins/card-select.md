# CardSelect 皮肤（app/ui/skins/card-select.tsx）

做什么：CardSelect 皮肤——卡面 = `card` 类（结构框：rounded-lg、发丝描边、块阴影）+ `bg-card text-card-foreground` 配色组合，叠布局与交互态——`flex w-full min-w-0 max-w-[24rem] items-start gap-x-4 p-4 text-left select-none cursor-pointer motion-frame`；hover 仅 `lift`（不换阴影档，避开选中环变体同串竞争）；`active:crush` 按压；`has-[:focus-visible]:focus-ring-halo` 焦点环挂在整卡（状态环让位档，见 `.agents/docs/schemes.md`「共享角色类」第 6 条：卡片选中环 `shadow-checked` 占卡边 0–4px 足迹，焦点环外移到 6px 起的带、只画 outline，选中与聚焦两层共存；indicator 不自挂环，卡内指示器串去焦点环变体）；选中 `has-[:checked]:shadow-checked`（画布色间隙 + 主色外环，替换静置块阴影——选中环语言与 Checkbox 指示框 / ColorSwatch 同源）；文字色随卡面不换档；single 与 multiple 共用同一卡面串。

## 组合

- [card-select](../components/card-select.md) — 使用其 `CardSelect`、`CardSelectGroup`、`CardSelectClassNames`、`CardSelectGroupProps` 等
- [checkbox](./checkbox.md) — 使用其 `checkboxDisabledPartClasses`、`checkboxPartClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [radio](./radio.md) — 使用其 `radioDisabledPartClasses`、`radioPartClasses`

## 步骤

1. 卡片根（label）：卡面 = `card` 类（结构框：rounded-lg、发丝描边、块阴影）+ `bg-card text-card-foreground` 配色组合，叠布局与交互态——`flex w-full min-w-0 max-w-[24rem] items-start gap-x-4 p-4 text-left select-none cursor-pointer motion-frame`；hover 仅 `lift`（不换阴影档，避开选中环变体同串竞争）；`active:crush` 按压；`has-[:focus-visible]:focus-ring-halo` 焦点环挂在整卡（状态环让位档，见 `.agents/docs/schemes.md`「共享角色类」第 6 条：卡片选中环 `shadow-checked` 占卡边 0–4px 足迹，焦点环外移到 6px 起的带、只画 outline，选中与聚焦两层共存；indicator 不自挂环，卡内指示器串去焦点环变体）；选中 `has-[:checked]:shadow-checked`（画布色间隙 + 主色外环，替换静置块阴影——选中环语言与 Checkbox 指示框 / ColorSwatch 同源）；文字色随卡面不换档；single 与 multiple 共用同一卡面串。
2. 指示器随 mode 分形：single 复用 radioPartClasses（input 圆环指示器、rounded-pill，选中 `has-[:checked]` 实心 primary（primary 深色档，solid 方案，用户定 2026-12-05）+ shadow-checked、免边框）；multiple 复用 checkboxPartClasses（input 方框指示器与 Check 图标、`data-selected` 选中态）；两者均与本体同串、去焦点环变体（焦点环由整卡承担）。
3. 指示器显隐（indicator prop，皮肤级，默认 true）：false 时指示器串换 `sr-only` 视觉隐藏——input 保持在可达布局内（标签点击、键盘焦点、`has-[:checked]` 取态均不受影响），选中态只由卡面边框阴影表达；禁用同串按禁用变体换。
4. 内容列（content）：`flex min-w-0 flex-col gap-1`；title `text-sm leading-5 font-field`；description `text-xs leading-4`（继承卡面文字色）。
5. 禁用：整卡切禁用串——根保留卡面结构换 `bg-disabled text-disabled-foreground cursor-not-allowed`，不挂 hover / active / focus 变体；禁用不换阴影；指示器与 input 换 radio / checkbox 各自禁用变体对应项。
6. CardSelectGroup：根 `flex flex-col gap-y-5`（卡面自带阴影，堆叠留白分隔，间距档压过卡内 padding 一档）；组标签 `block w-full ps-2 select-none text-sm control-label`，与首卡间距由根 gap 承担；消费方可经 className 换 grid 多列。
7. 覆盖折入：消费方 className 经骨架并入 label 槽（骨架把 className 追加到 classNames.label），皮肤不做 cn 折叠，禁用与显隐换串只在 mergeSlots 层完成。专属令牌：无。
