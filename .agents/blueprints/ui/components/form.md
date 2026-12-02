# Form 骨架（app/ui/components/form.tsx）

- 职责：表单容器 + 字段机制：收集原生控件值，串联提交、重置与字段校验门禁；字段机制（Field render-prop、布局解析、校验状态机）随本文件承载，不存在独立 field 模块——控件直接对接 Form。

## 行为 / 状态

- 导出 `Form`、`FormSubmit`、`FormContext`、`Field`、`useFieldLabelLayout`；类型 `FormValues`（`Record<string, string | string[]>`）、`FormRef`、`FieldApi`、`FieldValidateResult`、`FieldClassNames`、`FieldLabelLayout`。桶导出为显式清单：只出 `Form` / `FormSubmit` / `FormContext` 与类型，`Field` 与 `useFieldLabelLayout` 是控件内部组装的机制，不暴露给消费者
- 提交走原生 `<form onSubmit>` + `React.useTransition`：`preventDefault` 后取 FormData，在 transition 内执行全部已注册字段（Field）的 validate——全过才调用消费者 `onSubmit(values)`（返回 `Promise<boolean>`）；不使用 `action` 属性 / `useActionState`，避免 React 19 在 action 执行前自动重置非受控字段。只有 `onSubmit` 返回 `true` 且 `autoReset`（默认 true）时才调用 `reset()`；任一字段失败、`onSubmit` 返回 false 或抛错（`console.error`）时保留全部输入值。`isPending` 取自 transition，驱动 `FormSubmit` 禁用与加载态
- 字段注册：Context 下发 `registerField(name, api)` / `unregisterField(name)`，`api = { validate(value) → { ok, message, markInvalid }, setError({ text, markInvalid } | null) }`，由 Field 实现并随其生命周期注册；`<form>` 恒发 `noValidate`（原生约束校验会抢在字段门禁前拦截提交）
- 取值：`<form>` 的 FormData，同名多值合并为 `string[]`（`processFormData`）；已注册 setter 的字段以其内部值为准覆盖 FormData（数组逐条 append）
- 注册表按 `name` 存 `{ elements[], setter }`，同名多控件（radio / checkbox）共存；`register` / `unregister` 经 Context 下发
- `ref` 暴露 `setValues` / `reset` / `submit`：`setValues` 合并进内部 `formValues` 并回写控件——setter 优先，否则 checkbox 按集合 `click()`、radio 按值 `click()`、其余经原生 value setter 写入后派发 input + change；`reset` 调 `form.reset()`、setter 传 `null`、清空 formValues 并触发 `onReset`；`submit` 调 `requestSubmit()`
- `FormSubmit`：`Button type="submit"`，`disabled` 与 `loadingConfig.loading` 跟随 `isPending`，`loadingIcon` 换默认图标，其余 props 透传
- `labelLayout` prop（`vertical | horizontal`）：容器统一标签布局，经 Context 下发；控件显式 `labelLayout` prop 优先于容器值，`cell` 不进容器——它是控件自行声明的内嵌形态（input 浮动标签、slider 内置标签、select/multi-select 标签进触发钮），容器布局只覆盖 vertical / horizontal
- 宽度对齐（用户定 2026-12-01 定稿）：字段控件与按钮保持字段车道同值上限 20rem（skin-rules 16.2），Field chrome root（`fieldChromeClasses.root`）同值上限——horizontal 下标签列与控件共占同一 20rem 行，字段行、控件、按钮三者同宽对齐；vertical 下三者同为 20rem 等宽。`<form>` 元素 `w-full` 不设上限（结构车道），宽度权威在 body 网格列轨：`columns`（默认 1）经内联 `gridTemplateColumns: repeat(columns, minmax(0, 20rem))` 定轨——列轨与字段车道同值，窄容器随 minmax(0,·) 收缩，列组由皮肤 `justify-center` 居中（用户定 2026-12-01：body 是 grid、列宽与 input 上限一致、header/footer 槽分离按钮）。曾试「控件不设上限、宽度权威归容器」，因散放控件限宽需约定兜底而废弃（约定不可靠）
- 结构槽位：`header` / `footer` 槽渲染在 body 网格之外（`data-form-header` / `data-form-footer` 容器）——按钮放 footer，不与字段争列（按钮混在 body 网格里会被单个列轨挤压，用户定 2026-12-01）；`classNames?: { header; body; footer }` 供皮肤注入槽位默认类（header/footer 默认居中，用户定 2026-12-01）；body 恒渲染（`data-form-body` + `data-form-columns`）
- 字段机制（Field render-prop，被 input / number-field / password / select / multi-select 内部组装）：
  - props：`name`、`label?`、`labelLayout?`、`description?`、`required?`、`validate?`、`validateTrigger?`（`submit` 默认）、`id?`、`fieldClassNames?`、`fieldStyles?`、`children(info)`；`FieldRenderInfo = { id; labelId; label; name; hintId; alertId; invalid; describedBy }`——接线全部显式（无 cloneElement、无 DOM 契约）
  - 标签布局：`useFieldLabelLayout(explicit?, fallback?)` 解析优先级为显式 prop > Form Context 容器值 > `fallback`（全控件统一缺省 `vertical`；用户定 2026-12-01 删除 select/multi-select 的 `cell` 回退——该规则无依据，cell 只能显式声明）；Form 容器缺省下发 `vertical`（`labelLayout ?? "vertical"`），布局选型语义（用户定 2026-12-01）：`horizontal` 用于宽度足够、高度受限的场景；`vertical` 用于宽度不足、高度足够的场景；`cell` 同样用于宽度不足且高度受限的场景但比 vertical 更紧凑——字段少用 vertical，字段多又不希望滚动用 cell；`cell` 时 Field 不输出外置标签，控件把 `info.label` 放进自己的字段壳形成内联标签；`vertical` 为上方标签；`horizontal` 为标签与控件同一行，`fieldClassNames.control` 占余宽；根节点输出 `data-label-layout`
  - 校验判读：`true | null | undefined` 过；`string` 硬错误；`false` 标红无文案；`{ message, invalid? }` 取 message，`invalid !== false` 才标红；Promise 异步落地
  - 触发：默认 `submit`——Form 收集 values 后逐字段 validate，任一失败不放行；字段已有错误时壳上原生 `input` / `change` 委托监听即重验（改好即消红）；`change` / `blur` 档走同一委托与 focus 周期（聚焦时隐藏错误文案）
  - 值读取：壳 `querySelector("input, select, textarea")` → `register(name, el)` 写入 FormContext（各控件自渲染 name 载体：原生 input 或隐藏域）；壳不转发点击焦点
  - chrome：label（`htmlFor=id` + 必填星号 + `data-label-layout`）、description（hint）、error（`role=alert` + 上浮动画）；槽位 `fieldClassNames: { root; control; label; required; description; error }`，由控件皮肤从 `skins/form.tsx` 的 `fieldChromeClasses` 常量透传
- 槽位：`className` 直传 `<form>`；结构槽 header / body / footer 见上——骨架只出结构 div 与 data 属性 + 内联列轨模板，display:grid / gap / 居中等视觉类归皮肤
