# Field 骨架（app/ui/components/field.tsx）

- 职责：字段框——fieldset 式描边外壳（用户定 2026-12-09：字段是字段、叫 Field，类似 fieldset；`FieldProps extends GroupProps`，Group 是 Field 的子集）。六个字段控件（input / textarea / password / number-field / select / multi-select）装配本组件，不再复用 Group；浮动标签浮起后垂直居中嵌进上边线（MUI outlined 式 notch，几何见 `skins/field.md`）。
- 空态文案唯一来源是 `label`（用户定 2026-12-09）：字段控件一律不接受 `placeholder`，标签未浮起时落回值线充任空态文案，浮起后值区不再有第二份提示文字。
- 单件组件：只导出 `Field` + `FieldProps`。

## 结构 / 槽位

- 根节点 `div role="group"`：`relative` 定位锚点由根承担，label 浮层与前后缀相对根布局；`role` 可被消费方覆盖（`{...props}` 在 `role` 之后展开）。
- 槽位：`prefix` / `label` / `suffix`（ReactNode，空值不渲染）+ `children`（值区，原样直渲、不额外包 DOM）。
- 渲染顺序：`label` 浮层 → `prefix` → `children` → `suffix`。
- 根上发 `data-float` / `data-labeled` / `data-invalid` / `data-disabled`；子槽只透传 `classNames` / `styles`，骨架不替皮肤写样式。
- `classNames` / `styles` 槽：`label / prefix / suffix`。

## 行为 / 状态

- `data-float` 唯一真值源：`Boolean(label) && (Boolean(prefix) || focused || localFocused || filled)`——有前缀、受控聚焦、根内聚焦捕获、已有内容任一成立即 `up`；全假为 `down`（标签落回值线，充任空态文案）。皮肤不用 `:placeholder-shown` / `:focus` 兄弟选择器另算悬浮。
- `localFocused`：`onFocusCapture` / `onBlurCapture` 在根上维护内部聚焦态，覆盖值区与前后缀内任意可聚焦件；外部传入的同名回调先执行。
- `filled` / `focused` / `invalid` / `disabled` 由宿主控件计算传入。
- `label` 无独立文本副本 prop：需要屏幕阅读器可读名时由宿主控件保证（如 Select 触发钮 `aria-label`）。

## 外观（归皮肤）

- 见 `skins/field.md`：描边 + 透明面 + 三槽布局 + MUI 式边线 notch 浮层标签；浮动标签类串由宿主皮肤经 `fieldClassNames.label` / `classNames.label` 注入。
