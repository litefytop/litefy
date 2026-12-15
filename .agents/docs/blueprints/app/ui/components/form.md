# Form 骨架（app/ui/components/form.tsx）

做什么：表单容器 + 字段行为同住一个模块——容器负责取值、提交门禁、重置与字段校验编排；`FormField` 只做校验登记、值监听与产出 `{ invalid, error }` 两个普通 props（用户定 2026-12-15）。字段的排版（label / 描述 / 错误覆层）住在 [field](./field.md) 的 `FieldShell`，由控件自己渲染，因此控件不认表单、不 import 本模块。

## 组合

- [button](./button.md) — 使用其 `Button`
- [use-spin](../utils/use-spin.md) — 使用其 `useSpin`

## 步骤

### 行为 / 状态

- 导出 `Form`、`FormSubmit`、`FormContext`、`FormField`；类型 `FormValues`（`Record<string, string | string[]>`）、`FormRef`、`FormValue`、`FormElement`、`FieldApi`、`FieldValidateResult`、`FieldState`、`FormFieldProps`。`FormField` 是调用方显式书写的公共 API（桶导出含它）——不写它控件照样可用，只是没有校验
- 提交走原生 `<form onSubmit>` + `React.useTransition`：`preventDefault` 后取 FormData，在 transition 内执行全部已注册字段（FormField）的 validate——全过才调用消费者 `onSubmit(values)`（返回 `Promise<boolean>`）；不使用 `action` 属性 / `useActionState`，避免 React 19 在 action 执行前自动重置非受控字段。只有 `onSubmit` 返回 `true` 且 `autoReset`（默认 true）时才调用 `reset()`；任一字段失败、`onSubmit` 返回 false 或抛错（`console.error`）时保留全部输入值。`isPending` 取自 transition，驱动 `FormSubmit` 禁用与加载态
- 上下文只下发三样：`isPending`、`registerField(name, api)`、`unregisterField(name)`，`api = { validate(value) → { ok, message, markInvalid }, setError({ text, markInvalid } | null) }`，由 FormField 实现并随其生命周期注册；`<form>` 恒发 `noValidate`（原生约束校验会抢在字段门禁前拦截提交）
- 取值：`<form>` 的 FormData，同名多值合并为 `string[]`（`processFormData`）；容器不缓存字段值，也不维护元素注册表——控件的值是 DOM 与 React 状态自己的事，容器只在提交那一刻读 FormData
- `ref` 暴露 `setValues` / `reset` / `submit`。`setValues` 按 `name` 从 `form.elements` 找控件：数组值对同名的 checkbox 勾选态逐个 `click()`、标量值对 radio 按值 `click()`、其余控件经原生 value setter 写入后派发 `input` + `change`；禁用控件与未变化的值不动。`reset` 调 `form.reset()` 并触发 `onReset`（非受控勾选 / 单选组各自监听所在表单的 `reset` 事件把内部状态拉回初始值）；`submit` 调 `requestSubmit()`
- `FormSubmit`：`Button type="submit"`，`disabled` 与 `status.active` 跟随 `isPending`，`loadingIcon` 换默认图标，其余 props 透传
- 宽度对齐（用户定 2026-12-01 定稿）：字段控件与按钮保持字段车道同值上限 20rem（skin-rules 16.2），Field chrome root（`fieldChromeClasses.root`）同值上限——字段行、控件、按钮三者同宽对齐。`<form>` 元素 `w-full` 不设上限（结构车道），宽度权威在 body 网格列轨：`columns`（默认 1）经内联 `gridTemplateColumns: repeat(columns, minmax(0, 20rem))` 定轨——列轨与字段车道同值，窄容器随 minmax(0,·) 收缩，列组由皮肤 `justify-center` 居中（用户定 2026-12-01：body 是 grid、列宽与 input 上限一致、header/footer 槽分离按钮）
- 结构槽位：`header` / `footer` 槽渲染在 body 网格之外（`data-form-header` / `data-form-footer` 容器）——按钮放 footer，不与字段争列（按钮混在 body 网格里会被单个列轨挤压，用户定 2026-12-01）；`classNames?: { header; body; footer }` 供皮肤注入槽位默认类（header/footer 默认居中，用户定 2026-12-01）；body 恒渲染（`data-form-body` + `data-form-columns`）
- 槽位：`className` 直传 `<form>`；结构槽 header / body / footer 见上——骨架只出结构 div 与 data 属性 + 内联列轨模板，display:grid / gap / 居中等视觉类归皮肤

### FormField

- render-prop：`children(field: FieldState)` 只交出 `{ invalid, error }` 两个普通 props——没有 id、没有 label 节点、没有 describedBy：这些归控件自己（`useFieldIds` + `FieldShell`）。调用方写法 `<FormField name="title" validate={…}>{(field) => <Input name="title" label="Title" {...field} />}</FormField>`
- 外壳只有一层裸 div（挂 ref 与 blur 捕获），不渲染任何字段 UI、不带 classNames / styles props；label / 描述 / 错误覆层全部由控件的 `FieldShell` 画（[field](./field.md)）
- 校验触发：`validateTrigger` 取 `"submit"`（默认）/ `"change"` / `"blur"`；`change` 与 `blur` 在本层监听子树的原生 `input` / `change` 事件读取控件值，已有错误时也随输入重跑（改到合法即消错）
- 错误文案：`error` 只在 `markInvalid` 为真时交给控件；`markInvalid` 为假（无文案标红）只给 `invalid`。聚焦期间隐藏文案的判定在 `FieldShell`（它自己维护聚焦态）
- 值读取：ref 上 `querySelector("input, select, textarea")` 取第一个原生控件——自定义控件的隐藏 input 因此在同一套逻辑里可用