# Badge 皮肤（app/ui/skins/badge.tsx）

做什么：Badge 皮肤——无骨架、无交互态，不适用命中区与焦点环；从 `@/ui/skins` 桶导出，不进 `@/ui` 主桶。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`

## 步骤

1. 纯样式组件：同「做什么」。
2. 容器槽：方盒（`size-11`），`rounded-sm` 圆角，`muted` 背景色配 `muted-fg` 前景色，`shadow-subtle` 微浮，内容居中；children 为消费方传入的默认内容。
3. 计数槽：右上角骑线（`translate-x-1/2 -translate-y-1/2`），`min-3.5` 最小盒，`rounded-md`，`primary` 实底配 `primary-fg`，`shadow-subtle`。
4. 计数文字：`text-sm` + `font-label tracking-label case-label` + `tabular-nums`；超宽省略（核心 `truncate`）。`label` 省略或空串时角标退化为 3×3 圆点（`size-3`），有内容时恢复 `min-3.5` 起步、随内容生长（`not-empty:*`）。
5. 颜色不承载状态；数字本身即内容，无需 `aria` 补充。
6. 专属令牌：无——全部取共享档位。