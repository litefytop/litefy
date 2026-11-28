# RadioCardGroup 皮肤（app/ui/skins/radio-card.tsx）

- 单选只有组：皮肤只出 RadioCardGroup，卡面类串经 options 映射与 common 兜底下发，无独立单卡皮肤入口。

1. 卡片根（label）：引用 cardClasses 卡面形态叠布局与交互态，与 CheckboxCard 皮肤同一套——`flex w-full min-w-0 max-w-[24rem] items-start gap-x-4 p-4 text-left select-none cursor-pointer motion-frame`、hover 仅 `lift`、`active:crush`、`has-[:focus-visible]:focus-ring` 焦点环挂在整卡、选中 `has-[:checked]:shadow-checked`（替换静置 shadow-block，选中环语言同源）；文字色随卡面 accent-fg 不换档。
2. 圆环指示：input 复用 radioPartClasses.input；indicator 用卡内变体（与 radioPartClasses.indicator 同串、去 `has-[:focus-visible]:focus-ring`，焦点环由整卡承担）——空心 accent 圆环 + shadow-unchecked，选中 `has-[:checked]` 实心 primary-solid + shadow-checked、免边框；禁用换 radioDisabledPartClasses 对应项。
3. 内容列（content）：`flex min-w-0 flex-col gap-1`；title `text-sm leading-5 font-field`；description `text-xs leading-4`（继承卡面文字色）。
4. 禁用：整卡切禁用串（bg-disabled / text-disabled-fg / cursor-not-allowed），不挂 hover / active / focus 变体，不换阴影。
5. RadioCardGroup：根 `flex flex-col gap-y-5`；组标签 `block w-full ps-2 select-none text-sm control-label`；消费方可经 className 换 grid 多列。
6. 覆盖折入：消费方 className 经骨架并入 label 槽（骨架把 className 追加到 classNames.label），皮肤不做 cn 折叠，禁用换串只在 mergeSlots 层完成。专属令牌：无。
