# Select 壳体槽（app/ui/skins/select-shell.ts）

1. 职责：Select 与 NativeSelect 两套皮肤共用的**壳体三槽**——`field`（外框）、`suffix`（箭头覆层盒）、`chevron`（箭头本体）。只放三槽与两档尺寸常量，不放触发钮、不放面板、不放选项行（那些归 select.md）；`native-select` 因"原生 select 无面板"只取这三槽，避免为三个槽整包拉入 `select.tsx` + `listbox` + 浮层定位（约 30KB 陪跑，用户定 2026-12-11）。
2. `selectShellSlots({ disabled, size })` 是唯一入口：返回 `{ field, suffix, chevron }`，`size` 两档 `"regular"`（默认）/ `"compact"`。
3. `field`：`fieldClassesByState(disabled, "keyboard")` 打底——键盘环车道（用户定 2026-12-11，律见 skins/field.md 第 2 条：`has-[:focus-visible]:focus-ring` 只认键盘，鼠标点开不出环；破坏性环同车道自答），不再吃 `focus-within` 洪泛环；compact 叠 `min-h-7 h-7 rounded-none border-hair bg-background shadow-frame`（28px 无圆角档，着装对齐 data-table `panelInput`）。
4. 展开态（用户定 2026-12-11）：可用态补 `cursor-pointer has-[[data-open]]:border-primary`——`data-open` 由触发钮在面板打开期间自带，`:has()` 读属性存在即可，骨架不另发壳层属性；描边转 `primary` 是"已展开"的唯一壳体信号。NativeSelect 无 `data-open`，该变体恒不命中。
5. `suffix`：`pointer-events-none absolute inset-y-0 end-0` 覆层，`min-h/min-w = var(--height-field)`、`px-3`；compact 改 `min-w-7 px-2`（覆层盒不吃 44 档，28px 壳由 `inset-y-0` 自撑）。点击必须穿透到触发件，流内盒子是死区。
6. `chevron`：`size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180 data-[open=true]:text-primary`，静置继承 `foreground`（展开时与壳体描边同色）。
7. 尺寸常量 `selectSizes`/`SelectSize` 的归属不变（`select.md` 第 10 条），本模块只按 `size` 派生类串，不新增档位。
8. 专属令牌：无。
