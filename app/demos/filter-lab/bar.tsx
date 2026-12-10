"use client";

import { useState } from "react";
import { Button, Input, Popover, Select, applyFilters, cn, type FilterOperator, type FilterRule } from "@/ui";
import { ListFilter, Plus, X } from "@/ui/components/icons";
import { OPERATOR_MENU, ruleOf, ruleTextOf } from "./lab-kinds";
import { panelClass, panelFieldClass } from "./lab-panel";
import { LabTable, type LabColumn } from "./lab-table";
import { taskColumns, tasks, type Task } from "./lab-data";

/* 方案 C：表级条件条（Notion / Airtable 口径）——表上方一条「Filter」，面板里逐条
   选「字段 + 条件 + 值」，生效条件以 chip 排在上方，可逐个移除；排序留在表头点击。 */

const labelOf = (field: string): string => taskColumns.find((item) => item.key === field)?.header ?? field;

function Builder({ onAdd }: { onAdd: (rule: FilterRule) => void }) {
  const [open, setOpen] = useState(false);
  const [fieldKey, setFieldKey] = useState(taskColumns[2].key);
  const [operator, setOperator] = useState<FilterOperator>(OPERATOR_MENU.enum[0].value);
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const spec = taskColumns.find((item) => item.key === fieldKey) ?? taskColumns[0];
  const needsValue = operator !== "isEmpty";
  const isRange = operator === "between";
  const placeholder = spec.kind === "number" ? "Value" : "YYYY-MM-DD";
  const selectField = (value: string) => {
    const next = taskColumns.find((item) => item.key === value) ?? taskColumns[0];
    setFieldKey(next.key);
    setOperator(OPERATOR_MENU[next.kind][0].value);
    setFirst("");
    setSecond("");
  };
  return (
    <Popover
      open={open}
      onOpenChange={setOpen}
      alignX="start"
      data-variant="outline"
      trigger={
        <>
          <ListFilter aria-hidden />
          Filter
        </>
      }
      classNames={{ content: cn(panelClass, "w-72 space-y-2 p-2") }}
    >
      <Select
        options={taskColumns.map((item) => ({ value: item.key, label: item.header }))}
        value={fieldKey}
        onValueChange={selectField}
        aria-label="Field"
      />
      <Select
        options={OPERATOR_MENU[spec.kind].map(({ value, label }) => ({ value, label }))}
        value={operator}
        onValueChange={(value) => setOperator(value as FilterOperator)}
        aria-label="Condition"
      />
      {needsValue && spec.kind === "enum" && (
        <Select
          options={(spec.options ?? []).map((value) => ({ value, label: value }))}
          value={first}
          onValueChange={setFirst}
          aria-label="Value"
        />
      )}
      {needsValue && spec.kind !== "enum" && !isRange && (
        <Input value={first} onChange={(event) => setFirst(event.target.value)} placeholder={placeholder} aria-label="Value" className={panelFieldClass} />
      )}
      {needsValue && isRange && (
        <div className="flex items-center gap-2">
          <Input value={first} onChange={(event) => setFirst(event.target.value)} placeholder={placeholder} aria-label="From" className={panelFieldClass} />
          <Input value={second} onChange={(event) => setSecond(event.target.value)} placeholder={placeholder} aria-label="To" className={panelFieldClass} />
        </div>
      )}
      <div className="flex items-center justify-end">
        <Button
          onClick={() => {
            const rule = ruleOf(fieldKey, operator, first, second);
            if (!rule)
              return;
            onAdd(rule);
            setFirst("");
            setSecond("");
            setOpen(false);
          }}
        >
          <Plus aria-hidden />
          Add condition
        </Button>
      </div>
    </Popover>
  );
}

export default function Demo() {
  const [rules, setRules] = useState<FilterRule[]>([]);
  const addRule = (rule: FilterRule) => setRules((prev) => [...prev.filter((item) => item.field !== rule.field), rule]);
  const removeRule = (id: string) => setRules((prev) => prev.filter((item) => item.id !== id));
  const rows = applyFilters(tasks, rules);
  const columns: LabColumn<Task>[] = taskColumns.map((spec) => ({
    key: spec.key,
    header: spec.header,
    span: spec.span,
    sortable: true,
  }));
  return (
    <LabTable
      rows={rows}
      columns={columns}
      rowKey={(row) => row.title}
      toolbar={
        <>
          <Builder onAdd={addRule} />
          {rules.map((rule) => (
            <span
              key={rule.id}
              className="inline-flex items-center gap-1 rounded-pill border-hair border-border bg-background py-1 pe-1 ps-2.5 text-sm [--height-control:1.25rem]"
            >
              {ruleTextOf(rule, labelOf(rule.field))}
              <Button
                className="size-5 p-0"
                data-variant="text"
                icon={<X aria-hidden />}
                aria-label={`Remove ${labelOf(rule.field)} filter`}
                onClick={() => removeRule(rule.id)}
              />
            </span>
          ))}
          {rules.length > 0 && (
            <Button data-variant="text" onClick={() => setRules([])}>
              Clear all
            </Button>
          )}
        </>
      }
    />
  );
}
