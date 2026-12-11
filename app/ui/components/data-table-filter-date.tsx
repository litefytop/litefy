"use client";
import { DatePicker, type DatePickerPreset, type DateRange } from "./date-picker";
import { addDays, currentDate, endOfMonth, startOfMonth } from "../utils/date-math";
import type { DateFilterSlotProps } from "./data-table-filter";

/* 日期列子能力槽骨架：区间选择器 + 今天 / 未来 7 天 / 本月快捷项（date-math 现算）。
   区间草稿状态归核心持有，槽只渲染；样式归皮肤层注入（skins/data-table-filter-date.tsx）。 */
const datePresets = (): DatePickerPreset[] => {
    const today = currentDate();
    return [
        { label: "Today", value: { start: today, end: today } },
        { label: "Next 7 days", value: { start: today, end: addDays(today, 7) } },
        { label: "This month", value: { start: startOfMonth(today), end: endOfMonth(today) } },
    ];
};

export function DataTableFilterDate({ range, onRangeChange, className, classNames }: DateFilterSlotProps) {
    return (
        <DatePicker
            mode="range"
            value={range}
            onValueChange={(next) => onRangeChange(next as DateRange)}
            presets={datePresets()}
            className={className}
            classNames={classNames}
        />
    );
}
