# FormField 字段机制（app/ui/components/form-field.tsx）

做什么：单字段机制——render-prop 下发接线信息、托管校验状态机、把控件注册进 Form 的提交门禁。由 Form 容器与各控件共用；上下文与共享类型在 `form-context.ts`，提交编排在 `form.tsx`（用户定 2026-12-11：字段机制独立成模块，控件不必连带整个表单容器）。

## 步骤
