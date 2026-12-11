# Select 壳体槽（app/ui/skins/select-shell.ts）

1. 职责：Select 与 NativeSelect 两套皮肤共用的**壳体三槽**——`field`（外框）、`suffix`（箭头覆层盒）、`chevron`（箭头本体）。只放三槽与两档尺寸常量，不放触发钮、不放面板、不放选项行（那些归 select.md）；`native-select` 因"原生 select 无面板"只取这三槽，避免为三个槽整包拉入 `select.tsx` + `listbox` + 浮层定位（约 30KB 陪跑，用户定 2026-12-11）。
2. `selectShellSlots({ disabled, size })` 是唯一入口：返回 `{ field, suffix, chevron }`，`size` 两档 `"regular"`（默认）/ `"compact"`。
3. `field`：`fieldClassesByState(disabled)` 打底（描边 + 透明面 + `focus-within:focus-ring`，律见 skins/field.md）；compact 叠 `min-h-7 h-7 rounded-none border-hair bg-background shadow-frame`（28px 无圆角档，着装对齐 data-table `panelInput`）；可用态补 `cursor-pointer`。
4. `suffix`：`pointer-events-none absolute inset-y-0 end-0` 覆层，`min-h/min-w = var(--height-field)`、`px-3`；compact 改 `min-w-7 px-2`（覆层盒不吃 44 档，28px 壳由 `inset-y-0` 自撑）。点击必须穿透到触发件，流内盒子是死区。
5. `chevron`：`size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180`，颜色继承 `foreground`。
6. 尺寸常量 `selectSizes`/`SelectSize` 的归属不变（`select.md` 第 10 条），本模块只按 `size` 派生类串，不新增档位。
7. 专属令牌：无。
