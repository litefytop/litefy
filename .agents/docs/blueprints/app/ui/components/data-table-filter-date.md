# 日期筛选槽骨架（app/ui/components/data-table-filter-date.tsx）

做什么：数据表日期列的子能力槽骨架，导出 `DataTableFilterDate`——区间模式 DatePicker 加「今天 / 未来 7 天 / 本月」三个快捷项（date-math 现算），区间草稿状态归核心持有，槽只渲染。

## 组合

- [date-picker](./date-picker.md) — 使用其 `DatePicker`、`DatePickerPreset`、`DateRange`
- [date-math](../utils/date-math.md) — 使用其 `addDays`、`currentDate`、`endOfMonth`、`startOfMonth`
- [data-table-filter](./data-table-filter.md) — 使用其 `DateFilterSlotProps` 类型

## 步骤

- 快捷项：`datePresets()` 每次渲染现算（今天起算，不缓存日期），标签固定英文（Today / Next 7 days / This month），值即区间端点。
- 渲染：`mode="range"` 直传区间与回调，className / classNames 透传——样式全归皮肤层注入（`skins/data-table-filter-date.md`），骨架零外观。