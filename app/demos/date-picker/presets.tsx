"use client";

import { DatePicker } from "@/ui/skins";
import { addDays, addMonths, currentDate, dateFromParts, endOfMonth, startOfMonth } from "@/ui/utils/date-math";

export default function DatePickerPresetsDemo() {
  const today = currentDate();
  const lastMonth = addMonths(today, -1);
  return (
    <DatePicker
      mode="range"
      label="Date range"
      presets={[
        { label: "Today", value: { start: today, end: today } },
        { label: "Yesterday", value: { start: addDays(today, -1), end: addDays(today, -1) } },
        { label: "Last 7 days", value: { start: addDays(today, -6), end: today } },
        { label: "Last 30 days", value: { start: addDays(today, -29), end: today } },
        { label: "This month", value: { start: startOfMonth(today), end: endOfMonth(today) } },
        {
          label: "Last month",
          value: { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth) },
        },
        {
          label: "This year",
          value: {
            start: dateFromParts(today.getFullYear(), 0, 1),
            end: dateFromParts(today.getFullYear(), 11, 31),
          },
        },
      ]}
    />
  );
}
