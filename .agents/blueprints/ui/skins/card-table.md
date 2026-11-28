# CardTable 皮肤（app/ui/skins/card-table.tsx）

1. 根 `ul`：结构车道 `w-full min-w-0` + `flex flex-col`；卡间纵向留白 `gap-5`（卡内距 p-4 之上至少一档，层级差律见 skin-rules 第 13 条第 1 款）；卡各带独立投影，留白即断开相连（skin-rules 第 18 条）；根不设背景、边框与阴影——结构件不占面。
2. 卡 `li`：形态复用引用 `cardClasses`（Card 成品面：`bg-accent` + `text-accent-fg` + `border-frame` 边 + `shadow-block` + `rounded-lg`）叠加自有排布 `flex flex-col gap-3 p-4`（card 一族内距固定档，skin-rules 第 13 条第 2 款）；静态卡禁 hover（skin-rules 第 7 条）。
3. 卡头 `title`：`block text-sm/5 control-label`——与 PreviewCard 标题同声（control-label 强调档）；不截断不省略，长标题自然换行。
4. 明细区 `body`：`flex flex-col`，行式节奏——字段行间由分隔线承担（skin-rules 第 12 条），不插 `gap-y`。
5. 字段行 `field`：`flex items-baseline justify-between gap-x-3 py-1 not-last:border-b-hair`——标签左、值右同行（对齐表格行的读法）；值自然换行不截断（operable 第 26 条：截断必须有可见替代）。
6. 字段标签 `fieldLabel`：`shrink-0 text-xs leading-4`——与值的层级差靠字号档，不靠灰字弱化（方案 design.md：accent 面上的文字色统一 `accent-fg`，禁透明度弱化）。
7. 字段值 `fieldValue`：`min-w-0 break-words text-right text-sm leading-5`。
8. 空态 `empty`：`py-6 text-center text-foreground`——落画布面读画布正文色，与 Table 空态同声。
9. 专属令牌：无。

10. `classNames` 无 `root` 槽——根与 `className` 落同一元素，root 槽冗余，骨架与皮肤均不设。
