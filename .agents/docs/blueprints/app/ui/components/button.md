# Button 骨架（app/ui/components/button.tsx）

做什么：`Button` 是唯一的按钮组件——`<button>` 本体与 [icon, children] 双格格式合一，status 配置即网格，外观归皮肤。

## 步骤

### 行为 / 状态

- `Button`：`<button>` 本体，`children` 承担任意内容；`children` 为空时发射 `data-pure-icon`（可显式传入覆盖）；零样式零布局，样式作答归四案 utility `pure-icon`。
- 内容恒为 [icon, children] 顺序，无包裹层。`status` 对象 `{ icon, active }`（`ButtonStatus`）配置即发 `data-status` 并自带 `data-[status]:inline-grid`（specificity 胜过皮肤帧类 flex 基础流，切换为网格布局）；未配置时不发。
- 网格模式格子：`icon` 已传 → 两格恒在，`active` 为真时 icon 格原位换成 `status.icon`（缺省回退保留 `icon`，皮肤统一图标尺寸，零位移）；`icon` 未传 → 闲置仅 children 一格，active 为真时 icon 格出现变两列。
- 宽度预留：有 `children` 且当前无图标（无 `icon`，`status.active` 为假或 `status.icon` 缺省）时发 `data-icon-reserve`；皮肤帧对该属性把水平内距补为 `calc(var(--padding-control-x) + 0.75rem)`（每边多 12px，随四案 control-x 变量）；状态图标出现时属性移除、补距收起，宽度不变；纯图标形态不发。
- status 语义边界：纯展示格，不置 `aria-busy`、不禁用按钮；状态由消费方逐实例自管，等待期禁用与播报由消费方声明（`FormSubmit` 内置 `disabled` + `aria-busy` + 默认旋转 `Loader2`）。
- 类型：`ButtonProps` = 原生 button 属性 + `icon` / `status` / `data-pure-icon`。
- 未上皮肤告警：渲染时调 `warnUnstyled("Button", className)`——开发期裸用骨架（无任何皮肤类串）按名去重 `console.warn` 一次；皮肤层恒传类串，静默。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：原生 `disabled` 阻断交互；皮肤在 `disabled`、`aria-disabled=true` / `"true"` 时选择完整禁用类串，text 变体用 `disabledText`，其余用 `disabled`，替换正常色与 hover/active/focus 类但保留帧、圆角、边框与纯图标布局，并显式禁用色与 `cursor-not-allowed`。