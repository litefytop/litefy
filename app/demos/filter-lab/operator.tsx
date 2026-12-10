"use client";

import { useState } from "react";
import { Button, Input, Popover, Select, applyFilters, cn, type FilterOperator, type FilterRule } from "@/ui";
import { ListFilter } from "@/ui/components/icons";
import { OPERATOR_MENU, ruleOf } from "./lab-kinds";
import { panelClass, panelFieldClass } from "./lab-panel";
import { LabTable, type LabColumn } from "./lab-table";
import { taskColumns, tasks, type Task } from "./lab-data";

/* 方案 B：条件式列菜单（AG Grid / MUI X DataGrid 口径）——列头下拉出「操作符 + 值」，
   文本列走包含 / 等于，数字与日期走区间，点应用才落一条条件；排序留在表头点击。 */

const triggerClass = "size-6 shrink-0 p-0 text-inherit opacity-60 hover:opacity-100 [&_svg]:size-3.5";

function OperatorMenu({ field, label, kind, options, rule, onApply }: {
  field: string;
  label: string;
  kind: keyof typeof OPERATOR_MENU;
  options?: string[];
  rule: FilterRule | null;
  onApply: (rule: FilterRule | null) => void;
}) {
  const firstOperator = OPERATOR_MENU[kind][0];
  const [open, setOpen] = useState(false);
  const [operator, setOperator] = useState<FilterOperator>(firstOperator.value);
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const needsValue = operator !== "isEmpty";
  const isRange = operator === "between";
  const placeholder = kind === "number" ? "Value" : "YYYY-MM-DD";
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next)
          return;
        const active = rule ? OPERATOR_MENU[kind].find((item) => item.value === rule.operator) : undefined;
        setOperator(active?.value ?? firstOperator.value);
        const values = Array.isArray(rule?.value) ? rule.value : typeof rule?.value === "string" ? [rule.value] : [];
        setFirst(values[0] ?? "");
        setSecond(values[1] ?? "");
      }}
      alignX="end"
      data-variant="text"
      aria-label={`Filter ${label}`}
      trigger={<ListFilter aria-hidden />}
      classNames={{ trigger: triggerClass, content: cn(panelClass, "w-64 space-y-2 p-2") }}
    >
      <Select
        options={OPERATOR_MENU[kind].map(({ value, label: text }) => ({ value, label: text }))}
        value={operator}
        onValueChange={(value) => setOperator(value as FilterOperator)}
        aria-label="Condition"
      />
      {needsValue && kind === "enum" && (
        <Select
          options={(options ?? []).map((value) => ({ value, label: value }))}
          value={first}
          onValueChange={setFirst}
          aria-label="Value"
        />
      )}
      {needsValue && kind !== "enum" && !isRange && (
        <Input value={first} onChange={(event) => setFirst(event.target.value)} placeholder={placeholder} aria-label="Value" className={panelFieldClass} />
      )}
      {needsValue && isRange && (
        <div className="flex items-center gap-2">
          <Input value={first} onChange={(event) => setFirst(event.target.value)} placeholder={placeholder} aria-label="From" className={panelFieldClass} />
          <Input value={second} onChange={(event) => setSecond(event.target.value)} placeholder={placeholder} aria-label="To" className={panelFieldClass} />
        </div>
      )}
      <div className="flex items-center justify-end gap-2">
        <Button data-variant="text" onClick={() => onApply(null)}>
          Clear
        </Button>
        <Button
          onClick={() => {
            onApply(ruleOf(field, operator, first, second));
            setOpen(false);
          }}
        >
          Apply
        </Button>
      </div>
    </Popover>
  );
}

export default function Demo() {
  const [rules, setRules] = useState<FilterRule[]>([]);
  const setColumnRule = (field: string, rule: FilterRule | null) => {
    setRules((prev) => {
      const rest = prev.filter((item) => item.field !== field);
      return rule ? [...rest, rule] : rest;
    });
  };
  const rows = applyFilters(tasks, rules);
  const columns: LabColumn<Task>[] = taskColumns.map((spec) => ({
    key: spec.key,
    header: spec.header,
    span: spec.span,
    sortable: true,
    actions: (
      <OperatorMenu
        field={spec.key}
        label={spec.header}
        kind={spec.kind}
        options={spec.options}
        rule={rules.find((item) => item.field === spec.key) ?? null}
        onApply={(rule) => setColumnRule(spec.key, rule)}
      />
    ),
  }));
  return <LabTable rows={rows} columns={columns} rowKey={(row) => row.title} />;
}
