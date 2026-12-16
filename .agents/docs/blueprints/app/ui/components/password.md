# Password 骨架（app/ui/components/password.tsx）

做什么：密码输入，含可见性切换按钮与 Ctrl 快捷键提示；字段模式的空态文案由浮动标签承担（用户定 2026-12-09：统一不要 placeholder）。

## 组合

- [field](./field.md) — 使用其 `Field`、`FieldProps`
- [field](./field.md) — 使用其 `FieldShell`、`useFieldIds`、`FieldClassNames`
- [tooltip](./tooltip.md) — 使用其 `TooltipContent`、`useTooltipWiring`

## 步骤

### 行为 / 状态

- 导出 `Password` 与基础件 `PasswordField`（`FieldShell` 的别名，用户定 2026-12-15；用户定 2026-12-09 由 PasswordGroup 改名）/ `PasswordRoot`（input）/ `PasswordToggle`（button）；`PasswordField` 把 toggle 作 `Field.suffix`、壳拼出的 `<label>` 作 `Field.label` 浮层（浮起嵌进上边线豁口），输入区为 `PasswordRoot`，`filled` / `disabled` / `invalid` 传入 Field 驱动 `data-float`（用户定 2026-12-09）；非受控输入经 `onInput` 实时跟踪是否有值（同 Input / Textarea），输入后失焦 `data-float` 仍为 `up`，标签不会落回值线压住文字
- `PasswordRoot` 按 `visible` 输出 `type=password | text`，未传 `id` 时用 `useId` 补齐；`autoComplete` 缺省 `"current-password"`（外部值优先）
- `visible` 受控 / `defaultVisible` 非受控（默认 false）；按钮点击与 Ctrl 单击共用同一 toggle：非受控才落状态，始终回调 `onVisibleChange(next)`
- Ctrl 手势：`keydown` 仅按 Control 时置标记（其他键清除，左右 Control 都识别），`keyup` 命中标记即切换；外部 `onKeyDown` / `onKeyUp` 先执行，`defaultPrevented` 则跳过；`disabled` 时不切换
- `PasswordToggle`：`type=button`、`tabIndex=-1`（键盘切换走 Ctrl 手势，按钮不进 Tab 序）、`aria-pressed=visible`、`aria-label` 按 visible 取 `"Hide password" | "Show password"`（不挂 aria-hidden，AT 可播报按钮）、自带 `data-field-trailing` 组内端角判定标记；缺省图标 visible 时 `EyeOff`，否则 `Eye`（`classNames.icon`）
- 提示槽：Tooltip 浮泡（用户定 2026-12-14）——`useId` 派生 popover id 与锚名，壳内放零尺寸 `data-anchor-name` 锚点（padding box 右上角），`TooltipContent` 用 `useTooltipWiring({ delay: 0 })` 接线，内层渲染原生 `<kbd>` 元素（内容 `Ctrl`）；input `focus` 时 `:focus-visible` 命中才 `wiring.focus()`（聚焦期间持续展开，指针移出不收），`blur` 走 `wiring.blur()`；浮泡 id 始终拼进 input 的 `aria-describedby`（保留外部值，trim 去空）；键帽与行布局由皮肤经 `hint` / `hintKey` 槽接（tooltip 浮泡串由皮肤自答，用户定 2026-12-14）；移动端按外观层隐藏，不移除描述连线
- 字段 props（用户定 2026-12-15）：`label` / `description` 是控件自己的，`invalid` / `error` 是校验结果，由调用方 `FormField` 经 `{...field}` 注入（普通 props，控件不 import 表单）；`id` 由 `useFieldIds` 算，label 的 `htmlFor`、控件 `id`、`aria-describedby`（有 error 指 alertId、有 description 指 hintId）同一根；`fieldClassNames` 覆盖壳槽位
- 空态文案只用 `label`（用户定 2026-12-09）：字段模式下渲染期不写 `placeholder`，裸用仍透传原生 `placeholder`
- `invalid` 同步到组 `data-invalid` 与 input `aria-invalid`；`disabled` 透传 input 与按钮
- 槽位：`classNames: root / toggle / toggleIcon / hint / hintKey`；`styles: root / toggle / hint / hintKey`；classNames 全为 string
- 禁用遵循 `.agents/docs/schemes.md`「皮肤行为契约」第 1 条：input 与 toggle 原生 disabled，Ctrl 手势由 JS 阻断；皮肤完整替换 shell/root/toggle 正常类串后用 `mergeSlots` 合并覆盖，保留布局并显式禁用色与 `cursor-not-allowed`
