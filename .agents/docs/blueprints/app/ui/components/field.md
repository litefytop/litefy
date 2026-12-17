# Field 骨架（app/ui/components/field.tsx）

做什么：字段壳——`Field` 是 fieldset 式描边外壳（`FieldProps extends GroupProps`），`FieldShell` 在其上补齐 label 元素 / 描述行 / 错误覆层 / 无障碍 id 的完整字段排版。七个字段控件（input / textarea / password / number-field / select / multi-select / cascader）只装配本模块，永不 import `./form`：校验状态由 `FormField` 经 render-prop 落成 `invalid` / `error` 两个普通 props。浮动标签浮起后垂直居中嵌进上边线（MUI outlined 式 notch，几何见 `skins/field.md`）。

## 步骤

### 结构 / 槽位

- 根节点 `div role="group"`：`relative` 定位锚点由根承担，label 浮层与前后缀相对根布局；`role` 可被消费方覆盖（`{...props}` 在 `role` 之后展开）。
- 槽位：`prefix` / `label` / `suffix`（ReactNode，空值不渲染）+ `children`（值区，原样直渲、不额外包 DOM）。
- 渲染顺序：`label` 浮层 → `prefix` → `children` → `suffix`。
- 根上发 `data-float` / `data-labeled` / `data-invalid` / `data-disabled`；子槽只透传 `classNames` / `styles`，骨架不替皮肤写样式。
- `classNames` / `styles` 槽：`label / prefix / suffix`。

### 行为 / 状态

- `data-float` 唯一真值源：`Boolean(label) && (Boolean(prefix) || focused || localFocused || filled)`——任一成立即 `up`；全假为 `down`（标签落回值线充当空态文案）；皮肤不用 `:placeholder-shown` / `:focus` 另算。
- `localFocused`：`onFocusCapture` / `onBlurCapture` 在根上维护内部聚焦态，覆盖值区与前后缀内任意可聚焦件；外部同名回调先执行。
- `filled` / `focused` / `invalid` / `disabled` 由宿主控件计算传入。
- `label` 无独立文本副本 prop：屏幕阅读器可读名由宿主控件保证（如 Select 触发钮 `aria-label`）。

### 字段壳 FieldShell / useFieldIds

- `useFieldIds(id?)`：`{ id, labelId, hintId, alertId }` 一组 id 由控件自己算（`id` 缺省取 `useId`）——label 的 `htmlFor`、控件 `id`、`aria-describedby` 指向同一根。
- `FieldShell` 结构：`<div data-invalid>`（`fieldClassNames.root`）→ `<div data-field-control>`（`fieldClassNames.control`）→ `Field`（值区之后挂错误覆层）→ 描述行 `<small>`；`data-invalid` 与 `fieldChromeClasses` 三槽由它统管。
- 内部拼 label 节点：`<label id={labelId} htmlFor={htmlFor} className={fieldClassNames?.label}>{label}{required && *}</label>`，作为 `Field.label` 传入；有 label 时把 `Field` 自身 `classNames.label` 置空。
- 错误覆层：`role="alert"` + `id={alertId}`，作为 `Field` 的最后一个孩子渲染——`absolute inset-0` 锚进字段根，整面盖住值区；不能落在 `Field` 外面当兄弟节点（否则 `inset-0` 漂到远处定位祖先）；`showError = Boolean(error) && invalid && !focused`（聚焦期间 `aria-hidden` + `data-error` 关掉展开动画）；聚焦态在壳根捕获，与 `Field` 内部聚焦态各记一份。
- 描述行：`<small id={hintId} aria-live="polite">`，文案即 `description` prop。
- 纯展示：不做校验、不认识表单、不读 FormData；`invalid` / `error` 是普通 props。

### 外观（归皮肤）

- 见 `skins/field.md`：描边 + 透明面 + 三槽布局 + MUI 式边线 notch 浮层标签；浮动标签类串由宿主皮肤经 `fieldClassNames.label` / `classNames.label` 注入。