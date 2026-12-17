# Form 骨架（app/ui/components/form.tsx）

做什么：表单容器 + 字段行为同住一个模块——容器负责取值、提交门禁、重置与字段校验编排；`FormField` 只做校验登记、值监听并产出 `{ invalid, error }` 两个普通 props。字段排版（label / 描述 / 错误覆层）住 `field.md` 的 `FieldShell`，由控件自己渲染，控件不认表单、不 import 本模块。

## 组合

- [button](./button.md) — 使用其 `Button`
- [use-spin](../utils/use-spin.md) — 使用其 `useSpin`

## 步骤

### 行为 / 状态

- 导出 `Form`、`FormSubmit`、`FormContext`、`FormField`；类型 `FormValues`（`Record<string, string | string[]>`）、`FormRef`、`FormValue`、`FormElement`、`FieldApi`、`FieldValidateResult`、`FieldState`、`FormFieldProps`。`FormField` 是公共 API（桶导出含它）——不写它控件照样可用，只是无校验。
- 提交走原生 `<form onSubmit>` + `useTransition`：`preventDefault` 后取 FormData，在 transition 内执行全部已注册字段（FormField）的 validate——全过才调 `onSubmit(values)`（返回 `Promise<boolean>`）；不用 `action` / `useActionState`（避免 React 19 在 action 前自动重置非受控字段）。只有 `onSubmit` 返回 `true` 且 `autoReset`（默认 true）才 `reset()`；任一字段失败、返回 false 或抛错（`console.error`）保留全部输入值。`isPending` 取自 transition，驱动 `FormSubmit` 禁用与加载态。
- 上下文只下发三样：`isPending`、`registerField(name, api)`、`unregisterField(name)`，`api = { validate(value) → { ok, message, markInvalid }, setError({ text, markInvalid } | null) }`，由 FormField 实现并随生命周期注册；`<form>` 恒发 `noValidate`。
- 取值：`<form>` 的 FormData，同名多值合并为 `string[]`（`processFormData`）；容器不缓存字段值、不维护元素注册表，只在提交时读 FormData。
- `ref` 暴露 `setValues` / `reset` / `submit`。`setValues` 按 `name` 从 `form.elements` 找控件：数组值对同名 checkbox 勾选态逐个 `click()`、标量值对 radio 按值 `click()`、其余经原生 value setter 写入后派发 `input` + `change`；禁用控件与未变化值不动。`reset` 调 `form.reset()` 并触发 `onReset`（非受控勾选 / 单选组各自监听表单 `reset` 事件拉回初值）；`submit` 调 `requestSubmit()`。
- `FormSubmit`：`Button type="submit"`，`disabled` 与 `status.active` 跟随 `isPending`，`loadingIcon` 换默认图标，其余 props 透传。
- 宽度对齐：字段控件与按钮上限 20rem（skin-rules 16.2），Field chrome root（`fieldChromeClasses.root`）同值——字段行、控件、按钮同宽对齐。`<form>` `w-full` 不设上限，宽度权威在 body 网格列轨：`columns`（默认 1）经内联 `gridTemplateColumns: repeat(columns, minmax(0, 20rem))` 定轨，窄容器随 minmax(0, ·) 收缩，列组由皮肤 `justify-center` 居中。
- 结构槽位：`header` / `footer` 渲染在 body 网格之外（`data-form-header` / `data-form-footer`）——按钮放 footer，不与字段争列；`classNames?: { header; body; footer }` 供皮肤注入槽位默认类（header / footer 默认居中）；body 恒渲染（`data-form-body` + `data-form-columns`）。
- 槽位：`className` 直传 `<form>`；骨架只出结构 div 与 data 属性 + 内联列轨模板，display:grid / gap / 居中等视觉归皮肤。

### FormField

- render-prop：`children(field: FieldState)` 只交出 `{ invalid, error }` 两个普通 props（无 id、无 label 节点、无 describedBy——归控件自己）。写法：`<FormField name="title" validate={…}>{(field) => <Input name="title" label="Title" {...field} />}</FormField>`。
- 外壳只有一层裸 div（挂 ref 与 blur 捕获），不渲染字段 UI、无 classNames / styles；label / 描述 / 错误覆层由控件 `FieldShell` 画（`field.md`）。
- 校验触发：`validateTrigger` 取 `"submit"`（默认）/ `"change"` / `"blur"`；`change` 与 `blur` 在本层监听子树原生 `input` / `change` 读控件值，已有错误时随输入重跑（改到合法即消错）。
- 错误文案：`error` 只在 `markInvalid` 为真时交给控件；`markInvalid` 为假只给 `invalid`；聚焦期间隐藏文案的判定在 `FieldShell`。
- 值读取：ref 上 `querySelector("input, select, textarea")` 取第一个原生控件——自定义控件的隐藏 input 因此可用。