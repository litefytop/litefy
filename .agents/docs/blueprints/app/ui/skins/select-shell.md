# Select 壳体槽（app/ui/skins/select-shell.ts）

做什么：Select 与 NativeSelect 两套皮肤共用的**壳体三槽**——`field`（外框）、`suffix`（箭头覆层盒）、`chevron`（箭头本体）。只放三槽与两档尺寸常量，不放触发钮、不放面板、不放选项行（那些归 select.md）；`native-select` 因"原生 select 无面板"只取这三槽，避免为三个槽整包拉入 `select.tsx` + `listbox` + 浮层定位（约 30KB 陪跑，用户定 2026-12-11）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`
- [field](./field.md) — 使用其 `fieldClassesByState`

## 步骤
