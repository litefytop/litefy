# Meter 骨架（app/ui/components/meter.tsx）

做什么：只读量具（gauge），连续条形态，接口同原生 `meter`（`value` / `min` / `max` / `low` / `high` / `optimum`），分档对齐原生规则；无交互、无 indeterminate，`role="meter"` 由骨架占用。

## 步骤

### 结构 / 槽位

- 导出 `Meter`（根 + 轨道包裹 + 指示条 + 读数）；props：`value`、`min=0`、`max=100`、`low=20`、`high=60`、`optimum=80`、`hideValue`、`classNames: { track, fill, value }`，其余 `div` 属性透传（含 `aria-label`）。
- 根元素 `role="meter"` + `aria-valuemin` / `aria-valuemax` / `aria-valuenow`（可访问名由消费方经 `aria-label` 提供）。
- 根内三件：轨道包裹 div → 指示条 div（`aria-hidden`，inline `width: percent%`）→ 读数 span（`aria-hidden`，原始读数；`hideValue` 时不渲染）。

### 行为 / 状态

- `value` 钳入 `[min, max]`；`percent = (value − min) / (max − min) × 100` 钳 0–100；`max ≤ min` 视为退化量程，percent 恒 0。
- 分档按 HTML meter 规则（`resolveZone`）：`low` / `high` / `optimum` 钳入 `[min, max]`，`low > high` 时取 `low = high`；`optimum` 缺省取量程中点。
  - `optimum < low`：`value < low` → success；`value > high` → destructive；其余 warning。
  - `optimum > high`：`value > high` → success；`value < low` → destructive；其余 warning。
  - 其余（`low ≤ optimum ≤ high`）：`low ≤ value ≤ high` → success；否则 warning。
- 根元素输出 `data-zone`（`success` / `warning` / `destructive`）；骨架不做 JS 补间，宽度直接跳变（过渡归皮肤 duration-md）。