"use client";

import { useState } from "react";
import { applyFilters, cn } from "@/ui";
import { XIcon } from "@/ui/components/icon-x";
import {
  Button,
  CheckListBox,
  DataTable,
  FilterCombobox,
  Input,
  Popover,
  buttonCompactVariants,
  type FilterRule,
} from "@/ui/skins";
import { ADVANCED_FIELDS, taskColumns, tasks, toQueryRules, type Task } from "./data";

/* 自组装筛选条（用户定 2026-12-10：这是消费方组合，不是组件内置能力）——不用列头筛选，
   在工具栏里自己拼「搜索输入 + 字段 + 条件 chips」；列显隐仍用 DataTable 的内置钮，
   高级筛选照旧外挂。列头 `filterable: false`，表格只负责排序与渲染。 */

const barColumns = taskColumns.map((column) => ({ ...column, filterable: false }));

const labelOf = (field: string): string => {
  const header = taskColumns.find((column) => column.key === field)?.header;
  return typeof header === "string" ? header : field;
};

const textOfRule = (rule: FilterRule): string =>
  Array.isArray(rule.value) ? rule.value.join(", ") : String(rule.value ?? "");

function FacetButton({ label, options, selected, onChange }: {
  label: string;
  options: string[];
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <Popover
      alignX="start"
      aria-label={`Filter by ${label}`}
      trigger={
        <>
          + {label}
        </>
      }
      classNames={{
        trigger: cn(buttonCompactVariants.outline, "shrink-0"),
        content: "w-48 rounded-none border-frame border-border bg-background p-1 text-sm text-foreground shadow-surface",
      }}
    >
      <div className="p-1">
        <CheckListBox
          aria-label={`${label} values`}
          size="compact"
          bare
          options={options.map((value) => ({ label: value, value }))}
          value={selected}
          onChange={onChange}
        />
      </div>
    </Popover>
  );
}

export default function Demo() {
  const [rules, setRules] = useState<FilterRule[]>([]);
  const [advanced, setAdvanced] = useState<FilterRule[]>([]);
  const searchRule = rules.find((rule) => rule.id === "filter-title-contains");
  const search = typeof searchRule?.value === "string" ? searchRule.value : "";
  const setSearch = (value: string) => {
    const id = "filter-title-contains";
    setRules((prev) => {
      const rest = prev.filter((rule) => rule.id !== id);
      return value === "" ? rest : [...rest, { id, field: "title", operator: "contains", value }];
    });
  };
  const facetValues = (field: string): string[] => {
    const rule = rules.find((item) => item.id === `filter-${field}-is`);
    return Array.isArray(rule?.value) ? rule.value : [];
  };
  const setFacetValues = (field: string, values: string[]) => {
    const id = `filter-${field}-is`;
    setRules((prev) => {
      const rest = prev.filter((rule) => rule.id !== id);
      return values.length === 0 ? rest : [...rest, { id, field, operator: "is", value: values }];
    });
  };
  const rows: Task[] = applyFilters(tasks, [...rules, ...toQueryRules(advanced)]);
  return (
    <DataTable
      data={rows}
      columns={barColumns}
      rowKey={(row) => row.title}
      /* 窄屏：工具栏换行、条件条整行落到 View 下方并左对齐；宽屏保持外挂条右贴 */
      classNames={{
        toolbar:
          "max-sm:flex-wrap max-sm:items-start max-sm:[&>[data-toolbar-extra]]:ms-0 max-sm:[&>[data-toolbar-extra]]:w-full",
      }}
      toolbarExtra={
        <div className="flex min-w-0 flex-wrap items-center gap-2 max-sm:w-full">
          <Input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Filter tasks..."
            aria-label="Filter tasks"
            size="compact"
            className="w-48 shrink-0 max-sm:w-full"
          />
          {taskColumns.filter((column) => column.filterType === "enum").map((column) => (
            <FacetButton
              key={column.key}
              label={String(column.header)}
              options={column.options ?? []}
              selected={facetValues(column.key)}
              onChange={(next) => setFacetValues(column.key, next)}
            />
          ))}
          {rules.map((rule) => (
            <span
              key={rule.id}
              className="inline-flex items-center gap-1 rounded-sm border-hair border-border bg-background py-1 pe-1 ps-2.5 text-sm [--height-control:1.25rem]"
            >
              {labelOf(rule.field)}: {textOfRule(rule)}
              <Button
                className="size-5 p-0"
                data-variant="text"
                icon={<XIcon aria-hidden />}
                aria-label={`Remove ${labelOf(rule.field)} filter`}
                onClick={() => setRules((prev) => prev.filter((item) => item.id !== rule.id))}
              />
            </span>
          ))}
          {rules.length > 0 && (
            <Button data-variant="text" onClick={() => setRules([])}>
              Clear all
            </Button>
          )}
          <FilterCombobox fields={ADVANCED_FIELDS} value={advanced} onChange={setAdvanced} />
        </div>
      }
    />
  );
}
