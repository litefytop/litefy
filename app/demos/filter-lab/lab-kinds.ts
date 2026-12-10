/* 筛选方案实验共用的条件模型（非 demo 文件）：操作符菜单与规则构造。 */
import type { FilterOperator, FilterRule } from "@/ui";

export type FilterKind = "text" | "enum" | "number" | "date";

export const OPERATOR_MENU: Record<FilterKind, Array<{ value: FilterOperator; label: string }>> = {
  text: [
    { value: "contains", label: "Contains" },
    { value: "is", label: "Is" },
    { value: "isEmpty", label: "Is empty" },
  ],
  enum: [{ value: "is", label: "Is" }],
  number: [
    { value: "gt", label: "Greater than" },
    { value: "lt", label: "Less than" },
    { value: "between", label: "Between" },
  ],
  date: [
    { value: "before", label: "Before" },
    { value: "after", label: "After" },
    { value: "between", label: "Between" },
  ],
};

export const operatorLabelOf = (operator: FilterOperator): string => {
  for (const menu of Object.values(OPERATOR_MENU)) {
    const hit = menu.find((item) => item.value === operator);
    if (hit)
      return hit.label;
  }
  return operator;
};

export const ruleOf = (field: string, operator: FilterOperator, first: string, second: string): FilterRule | null => {
  const id = `filter-${field}-${operator}`;
  const a = first.trim();
  const b = second.trim();
  if (operator === "isEmpty")
    return { id, field, operator, value: null };
  if (a === "")
    return null;
  if (operator === "between")
    return b === "" ? null : { id, field, operator, value: [a, b] };
  if (operator === "is")
    return { id, field, operator, value: [a] };
  return { id, field, operator, value: a };
};

export const ruleTextOf = (rule: FilterRule, label: string): string => {
  const head = `${label} ${operatorLabelOf(rule.operator).toLowerCase()}`;
  if (Array.isArray(rule.value))
    return `${head} ${rule.value.join(" – ")}`;
  return rule.value === null ? head : `${head} ${rule.value}`;
};
