"use client";

import { useState } from "react";
import { Filter, type FilterFieldConfig, type FilterRule } from "@/ui/skins";
import { ArrowUpDown, Calendar, CircleCheck, Sparkles } from "@/components/icons";

const FIELDS: FilterFieldConfig[] = [
  { name: "title", label: "Task", type: "text" },
  { name: "owner", label: "Owner", type: "text" },
  {
    name: "status",
    label: "Status",
    type: "enum",
    icon: <CircleCheck aria-hidden />,
    options: [
      { label: "Todo", value: "todo" },
      { label: "Doing", value: "doing" },
      { label: "Done", value: "done" },
    ],
  },
  {
    name: "points",
    label: "Points",
    type: "number",
    icon: <ArrowUpDown aria-hidden />,
    min: 0,
    max: 13,
  },
  {
    name: "dueDate",
    label: "Due date",
    type: "date",
    icon: <Calendar aria-hidden />,
  },
  {
    name: "priority",
    label: "Priority",
    type: "enum",
    icon: <Sparkles aria-hidden />,
    options: [
      { label: "Low", value: "low" },
      { label: "Medium", value: "medium" },
      { label: "High", value: "high" },
    ],
  },
];

export default function Demo() {
  const [rules, setRules] = useState<FilterRule[]>([]);
  return <Filter fields={FIELDS} value={rules} onChange={setRules} />;
}
