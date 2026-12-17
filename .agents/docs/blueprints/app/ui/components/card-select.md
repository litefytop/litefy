# CardSelect 骨架（app/ui/components/card-select.tsx）

做什么：卡片形态选择件。单卡 `CardSelect`（checkbox 语义）与卡片组 `CardSelectGroup`（`mode?: "single" | "multiple"`，默认 single）；选项以 label + description 呈现；全部落在原生 input 上，不持有选中状态机。

## 组合

- [checkbox](./checkbox.md) — 使用其 `Checkbox`、`CheckboxClassNames`、`CheckboxProps`
- [radio](./radio.md) — 使用其 `Radio`、`RadioProps`

## 步骤

1. `CardBody`：内容 div（`content` 槽）内渲染标题 span（`title` 槽）与可选描述 span（`description` 槽），接收卡片 `classNames` / `styles`。
2. `CardSelect`：直接渲染 `Checkbox`，把 `classNames` 的 input / indicator / label / icon 与 `styles` 的 indicator / label 转交；children 为 `CardBody`；受控 / 非受控、`onChange`、`onCheckedChange` 由 Checkbox 提供。
3. `CardSelectGroup`：单一容器——single 取 `role="radiogroup"`、multiple 取 `role="group"`；传 `label` 时渲染组标签 span（`useId` 生成 id，容器 `aria-labelledby` 指向），否则沿用 `aria-label`；`name` 缺省用 `useId` 生成，single 靠同名原生 radio 互斥与方向键切换。
4. 选项：single 渲 `Radio`，multiple 渲 `Checkbox`，逐项传 `id`、`value`、`name`、`disabled`（组级 ∪ 项级）；选项 `classNames` / `styles` 优先，缺失回退 `common`；content / title / description 样式随 `CardBody` 透传。
5. 状态与回调：传 `value` 受控（逐项 `checked` 由 value 推出）；multiple 非受控逐项 `defaultChecked` 由 `defaultValue` 推出；single 非受控由组内 state（初值 `defaultValue`）驱动 `checked`；single 选中时回调 `onValueChange(value)`；multiple 变更时受控从 `value` 增删得下一个数组，非受控从组根查询已勾选 checkbox input 按 DOM 顺序取 `value` 数组，回调 `onChange(values)`。