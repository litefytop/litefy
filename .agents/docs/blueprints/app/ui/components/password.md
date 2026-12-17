# Password 骨架（app/ui/components/password.tsx）

做什么：密码输入，含可见性切换按钮与 Ctrl 快捷键提示；字段模式的空态文案由浮动标签承担（不要 placeholder）。

## 组合

- [field](./field.md) — 使用其 `Field`、`FieldProps`
- [field](./field.md) — 使用其 `FieldShell`、`useFieldIds`、`FieldClassNames`
- [tooltip](./tooltip.md) — 使用其 `TooltipContent`、`useTooltipWiring`

## 步骤

### 行为 / 状态

- 导出 `Password` 与基础件 `PasswordField`（`FieldShell` 的别名）/ `PasswordRoot`（input）/ `PasswordToggle`（button）；`PasswordField` 把 toggle 作 `Field.suffix`、壳拼出的 `<label>` 作 `Field.label` 浮层，输入区为 `PasswordRoot`，`filled` / `disabled` / `invalid` 传入 Field 驱动 `data-float`；非受控输入经 `onInput` 实时跟踪是否有值，输入后失焦 `data-float` 仍为 `up`。
- `PasswordRoot` 按 `visible` 输出 `type=password | text`，未传 `id` 用 `useId` 补齐；`autoComplete` 缺省 `"current-password"`（外部优先）。
- `visible` 受控 / `defaultVisible` 非受控（默认 false）；按钮点击与 Ctrl 单击共用同一 toggle：非受控才落状态，始终回调 `onVisibleChange(next)`。
- Ctrl 手势：`keydown` 仅按 Control 时置标记（其他键清除，左右 Control 都识别），`keyup` 命中标记即切换；外部 `onKeyDown` / `onKeyUp` 先执行，`defaultPrevented` 则跳过；`disabled` 不切换。
- `PasswordToggle`：`type=button`、`tabIndex=-1`、`aria-pressed=visible`、`aria-label` 按 visible 取 `"Hide password" | "Show password"`（不挂 aria-hidden）、自带 `data-field-trailing`；缺省图标 visible 时 `EyeOff`，否则 `Eye`（`classNames.icon`）。
- 提示槽：Tooltip 浮泡——`useId` 派生 popover id 与锚名，壳内放零尺寸 `data-anchor-name` 锚点（padding box 右上角），`TooltipContent` 用 `useTooltipWiring({ delay: 0 })` 接线，内层渲染原生 `<kbd>`（内容 `Ctrl`）；input `focus` 时 `:focus-visible` 命中才 `wiring.focus()`，`blur` 走 `wiring.blur()`；浮泡 id 始终拼进 input 的 `aria-describedby`（保留外部值）；键帽与行布局由皮肤经 `hint` / `hintKey` 槽接；移动端按外观层隐藏，不移除描述连线。
- 字段 props：`label` / `description` 归控件，`invalid` / `error` 由 `FormField` 经 `{...field}` 注入；`id` 由 `useFieldIds` 算——label `htmlFor`、控件 `id`、`aria-describedby`（error → alertId，description → hintId）同一根；`fieldClassNames` 覆盖壳槽位。
- 空态文案只用 `label`：字段模式不写 `placeholder`，裸用仍透传原生 `placeholder`。
- `invalid` 同步组 `data-invalid` 与 input `aria-invalid`；`disabled` 透传 input 与按钮。
- 槽位：`classNames: root / toggle / toggleIcon / hint / hintKey`；`styles: root / toggle / hint / hintKey`；全为 string。
- 禁用遵循 `schemes.md`「皮肤行为契约」第 1 条：input 与 toggle 原生 disabled，Ctrl 手势由 JS 阻断；皮肤完整替换 shell / root / toggle 正常类串后用 `mergeSlots` 合并覆盖，保留布局并显式禁用色与 `cursor-not-allowed`。