# FormField 字段机制（app/ui/components/form-field.tsx）

- 职责：单字段机制——render-prop 下发接线信息、托管校验状态机、把控件注册进 Form 的提交门禁。由 Form 容器与各控件共用；上下文与共享类型在 `form-context.ts`，提交编排在 `form.tsx`（用户定 2026-12-11：字段机制独立成模块，控件不必连带整个表单容器）。
- 导出 `FormField`；类型 `FormFieldProps`、`FieldRenderInfo`、`FieldValidateResult`、`FieldClassNames`、`FieldStyles`。`form.tsx` 转出同一批名字，`@/ui/components/form` 引用面不变。
- 引用方：input / textarea / number-field / password / select / multi-select 直接引本模块；Form 容器引它以注册字段（实现侧只经 Context 通信）。
- props：`name`、`label?`、`description?`、`required?`、`validate?`、`validateTrigger?`（`submit` 默认）、`id?`、`fieldClassNames?`、`fieldStyles?`、`children(info)`；`FieldRenderInfo = { id; labelId; label; labeled; name; hintId; alertId; invalid; describedBy }`——接线全部显式（无 cloneElement、无 DOM 契约）。
- 标签：不输出外置标签节点——`label` 只经 `info.label`（`<label htmlFor=id>` + 必填星号，节点由本模块组装、位置由控件决定）交给 render-prop，控件自选落点（文本控件把标签沉进 Field 字段框做浮动标签，select / multi-select 把标签沉进触发钮做浮动标签）。
- 校验判读：`true | null | undefined` 过；`string` 硬错误；`false` 标红无文案；`{ message, invalid? }` 取 message，`invalid !== false` 才标红；Promise 异步落地。
- 触发：默认 `submit`——Form 收集 values 后逐字段 validate，任一失败不放行；字段已有错误时壳上原生 `input` / `change` 委托监听即重验（改好即消红）；`change` / `blur` 档走同一委托与 focus 周期（聚焦时隐藏错误文案）。
- 值读取：壳 `querySelector("input, select, textarea")` → `register(name, el)` 写入 FormContext（各控件自渲染 name 载体：原生 input 或隐藏域）；壳不转发点击焦点、不铺定位上下文（错误文案是流内块，不做绝对定位叠层）。
- chrome：description（hint）、error（`role=alert` + 上浮动画）；槽位 `fieldClassNames: { root; control; label; required; description; error }`，由控件皮肤从 `skins/field.tsx` 的 `fieldChromeClasses` 常量透传（`label` / `required` 槽只随 `info.label` 消费；chrome 类串归 skins/field.tsx，用户定 2026-12-09）。
