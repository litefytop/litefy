# 表单上下文（app/ui/components/form-context.ts）

做什么：Form 与字段控件共享的最小上下文面——只放类型与 `FormContext` 本体（注册 / 注销元素与字段 API、表单值读写、pending 态），不放任何组件。

## 步骤

1. 拆分动机：控件（checkbox / radio）只要注册通道时引这里，不把整个 form.tsx（Form / FormSubmit / 校验门禁）拖进自己的闭包——依赖方向单向收窄。
2. 通道面：`register/unregister(name, element, setter?)` 收集表单元素与取值 setter；`registerField/unregisterField` 挂 `FieldApi`（validate + setError）；`formValues` / `setFormValues` 共享值表；`isPending` 提交态。
3. 缺省 Context：全空实现（noop + 空表）——控件在 Form 外使用时不炸，语义为「无宿主表单」。