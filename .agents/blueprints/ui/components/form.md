# Form 骨架（app/ui/components/form.tsx）

- 职责：表单容器——收集原生控件值，串联提交、重置与字段校验门禁；字段机制与上下文拆到同族模块，容器不承载它们（用户定 2026-12-11：按需取件按层切，控件不再连带整个表单容器）。
- 三模块分工：
  - `app/ui/components/form-context.ts`：只放类型（`FormElement` / `FormValue` / `Setter` / `Entry` / `FieldApi` / `FormContextType`）与 `FormContext` 本体，无组件。checkbox / radio 等只要注册通道的控件引这里，不引容器。
  - `app/ui/components/form-field.tsx`（见 `form-field.md`）：`FormField` render-prop 与校验状态机；input / textarea / select / password / number-field / multi-select 引这里。
  - `app/ui/components/form.tsx`（本文件）：`Form`、`FormSubmit` 与取值 / 重置 / 提交编排；`FormField` 与字段类型在此转出，`@/ui/components/form` 的引用面保持不变。

## 行为 / 状态

- 导出 `Form`、`FormSubmit`、`FormContext`（转出）、`FormField`（转出）；类型 `FormValues`（`Record<string, string | string[]>`）、`FormRef`、`FieldApi`、`FieldValidateResult`、`FieldClassNames`、`FieldStyles`、`FieldRenderInfo`、`FormFieldProps`。桶导出为显式清单：只出 `Form` / `FormSubmit` / `FormContext` 与类型，`FormField` 是控件内部组装的机制，不暴露给消费者
- 提交走原生 `<form onSubmit>` + `React.useTransition`：`preventDefault` 后取 FormData，在 transition 内执行全部已注册字段（FormField）的 validate——全过才调用消费者 `onSubmit(values)`（返回 `Promise<boolean>`）；不使用 `action` 属性 / `useActionState`，避免 React 19 在 action 执行前自动重置非受控字段。只有 `onSubmit` 返回 `true` 且 `autoReset`（默认 true）时才调用 `reset()`；任一字段失败、`onSubmit` 返回 false 或抛错（`console.error`）时保留全部输入值。`isPending` 取自 transition，驱动 `FormSubmit` 禁用与加载态
- 字段注册：Context 下发 `registerField(name, api)` / `unregisterField(name)`，`api = { validate(value) → { ok, message, markInvalid }, setError({ text, markInvalid } | null) }`，由 FormField 实现并随其生命周期注册；`<form>` 恒发 `noValidate`（原生约束校验会抢在字段门禁前拦截提交）
- 取值：`<form>` 的 FormData，同名多值合并为 `string[]`（`processFormData`）；已注册 setter 的字段以其内部值为准覆盖 FormData（数组逐条 append）
- 注册表按 `name` 存 `{ elements[], setter }`，同名多控件（radio / checkbox）共存；`register` / `unregister` 经 Context 下发
- `ref` 暴露 `setValues` / `reset` / `submit`：`setValues` 合并进内部 `formValues` 并回写控件——setter 优先，否则 checkbox 按集合 `click()`、radio 按值 `click()`、其余经原生 value setter 写入后派发 input + change；`reset` 调 `form.reset()`、setter 传 `null`、清空 formValues 并触发 `onReset`；`submit` 调 `requestSubmit()`
- `FormSubmit`：`Button type="submit"`，`disabled` 与 `loadingConfig.loading` 跟随 `isPending`，`loadingIcon` 换默认图标，其余 props 透传
- 宽度对齐（用户定 2026-12-01 定稿）：字段控件与按钮保持字段车道同值上限 20rem（skin-rules 16.2），Field chrome root（`fieldChromeClasses.root`）同值上限——字段行、控件、按钮三者同宽对齐。`<form>` 元素 `w-full` 不设上限（结构车道），宽度权威在 body 网格列轨：`columns`（默认 1）经内联 `gridTemplateColumns: repeat(columns, minmax(0, 20rem))` 定轨——列轨与字段车道同值，窄容器随 minmax(0,·) 收缩，列组由皮肤 `justify-center` 居中（用户定 2026-12-01：body 是 grid、列宽与 input 上限一致、header/footer 槽分离按钮）
- 结构槽位：`header` / `footer` 槽渲染在 body 网格之外（`data-form-header` / `data-form-footer` 容器）——按钮放 footer，不与字段争列（按钮混在 body 网格里会被单个列轨挤压，用户定 2026-12-01）；`classNames?: { header; body; footer }` 供皮肤注入槽位默认类（header/footer 默认居中，用户定 2026-12-01）；body 恒渲染（`data-form-body` + `data-form-columns`）
- 槽位：`className` 直传 `<form>`；结构槽 header / body / footer 见上——骨架只出结构 div 与 data 属性 + 内联列轨模板，display:grid / gap / 居中等视觉类归皮肤
