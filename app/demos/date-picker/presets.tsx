"use client";

import { DatePicker } from "@/ui/skins";
import { addDays, currentDate, endOfMonth, startOfMonth } from "@/ui/utils/date-math";

export default function DatePickerPresetsDemo() {
  const today = currentDate();
  return (
    <DatePicker
      mode="range"
      presets={[
        { label: "Today", value: { start: today, end: today } },
        { label: "Yesterday", value: { start: addDays(today, -1), end: addDays(today, -1) } },
        { label: "This month", value: { start: startOfMonth(today), end: endOfMonth(today) } },
      ]}
    />
  );
}
