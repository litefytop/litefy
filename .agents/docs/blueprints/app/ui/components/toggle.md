# Toggle 骨架（app/ui/components/toggle.tsx）

做什么：可切换按钮（单件）；多选组 `ToggleGroup` 也住在本文件（用户定 2026-12-15：一个文件一个文档）。

## 步骤

### 行为 / 状态

- 导出 `Toggle`；无基础子件拆分
- `Toggle`：`button[type=button]`，`aria-pressed=checked`；传 `checked` 受控，否则内部状态（`defaultChecked` 默认 false）
- 点击先透传 `onClick`，`defaultPrevented` 或 `disabled` 时不切换；非受控才落状态，始终回调 `onCheckedChange(next)`
- `value` 原生透传，组内由 ToggleGroup 用于标识条目
- 无 roving tabindex，Tab 顺序即按钮顺序；不声明 role
- 槽位：无

### ToggleGroup（同文件）

- 导出 `ToggleGroup` 与 `ToggleOptionConfig`；`options` 项为 `{ label: ReactNode, value, disabled?, className?, attrs? }`（label 放宽 ReactNode，可携图标片段；`attrs` 原样透传到该按钮，图标钮经它传 `aria-label`），逐项渲染 `Toggle`；容器 div 透传剩余 props 与 `className`
- 组值是多选数组：`value` 受控 / `defaultValue` 非受控（默认 `[]`）；点击按值增删（保持顺序），回调 `onChange(values)`
- `disabled` 组级与项级取或并透传按钮原生 disabled；单项 className 取 `option.className ?? itemClassName`；无 roving tabindex 与方向键处理，容器不声明 role
