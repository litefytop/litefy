"use client";

import { DateTimePicker } from "@/ui/skins";

export default function DateTimePickerFlatDemo() {
  return <DateTimePicker label="Appointment time" firstDayOfWeek={1} variant="flat" />;
}