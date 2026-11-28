# CheckboxCard 皮肤（app/ui/skins/checkbox-card.tsx）

1. 卡片根（label）：引用 cardClasses 卡面形态（rounded-lg bg-accent text-accent-fg border-frame border-border shadow-block）叠布局与交互态——`flex w-full min-w-0 max-w-[24rem] items-start gap-x-4 p-4 text-left select-none cursor-pointer motion-frame`；hover 仅 `lift`（不换阴影档，避开选中环变体同串竞争）；`active:crush` 按压；`has-[:focus-visible]:focus-ring` 焦点环挂在整卡（indicator 不再自挂环，卡内指示框串去焦点环变体）；选中 `has-[:checked]:shadow-checked`（画布色间隙 + 主色外环，替换静置 shadow-block——选中环语言与 Checkbox 指示框 / ColorSwatch 同源）；文字色随卡面 accent-fg 不换档。
2. 指示框与图标：input / icon 复用 checkboxPartClasses；indicator 用卡内变体（与 checkboxPartClasses.indicator 同串、去 `has-[:focus-visible]:focus-ring`，焦点环由整卡承担）；禁用态 indicator / input 换 checkboxDisabledPartClasses 对应项。
3. 内容列（content）：`flex min-w-0 flex-col gap-1`；title `text-sm leading-5 font-field`；description `text-xs leading-4`（继承卡面文字色）。
4. 禁用：整卡切禁用串——根保留卡面结构换 `bg-disabled text-disabled-fg cursor-not-allowed`，不挂 hover / active / focus 变体；禁用不换阴影。
5. CheckboxCardGroup：根 `flex flex-col gap-y-5`（卡面自带阴影，堆叠留白分隔，间距档压过卡内 padding 一档）；组标签 `block w-full ps-2 select-none text-sm control-label`，与首卡间距由根 gap 承担；消费方可经 className 换 grid 多列。
6. 覆盖折入：消费方 className 经骨架并入 label 槽（骨架把 className 追加到 classNames.label），皮肤不做 cn 折叠，禁用换串只在 mergeSlots 层完成。专属令牌：无。
