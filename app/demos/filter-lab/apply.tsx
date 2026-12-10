"use client";

import { useState } from "react";
import { Button, Input, Popover, applyFilters, cn, type FilterRule } from "@/ui";
import { ListFilter } from "@/ui/components/icons";
import { CheckRow, panelClass, panelEmptyClass, panelFieldClass, panelFooterClass, panelListClass, panelSectionClass } from "./lab-panel";
import { LabTable, type LabColumn } from "./lab-table";
import { taskColumns, tasks, valueCollator, valuesOf, type Task } from "./lab-data";

/* 方案 A：确认式列面板（Ant Design / Element Plus 口径）——列头下拉出搜索 + 勾选值，
   底部「重置 / 确定」，点确定才落规则；排序留在表头点击。 */

const triggerClass = "size-6 shrink-0 p-0 text-inherit opacity-60 hover:opacity-100 [&_svg]:size-3.5";

const selectedOf = (rules: FilterRule[], field: string): string[] => {
  const rule = rules.find((item) => item.field === field && item.operator === "is");
  return Array.isArray(rule?.value) ? rule.value : [];
};

function ApplyMenu({ label, values, selected, onApply }: {
  label: string;
  values: string[];
  selected: string[];
  onApply: (next: string[]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const keyword = search.trim().toLowerCase();
  const shown = keyword ? values.filter((value) => value.toLowerCase().includes(keyword)) : values;
  const toggle = (value: string) => {
    setDraft((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };
  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) {
          setDraft(selected);
          setSearch("");
        }
      }}
      alignX="end"
      data-variant="text"
      aria-label={`Filter ${label}`}
      trigger={<ListFilter aria-hidden />}
      classNames={{ trigger: triggerClass, content: cn(panelClass, "w-60") }}
    >
      <div className={panelSectionClass}>
        <Input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search values"
          aria-label="Search values"
          className={panelFieldClass}
        />
      </div>
      <div className={panelListClass}>
        {shown.length === 0 ? <span className={panelEmptyClass}>No matches</span> : null}
        {shown.map((value) => (
          <CheckRow
            key={value}
            text={value}
            checked={draft.includes(value)}
            onToggle={() => toggle(value)}
          />
        ))}
      </div>
      <div className={panelFooterClass}>
        <Button data-variant="text" onClick={() => setDraft([])}>
          Reset
        </Button>
        <Button
          onClick={() => {
            onApply([...draft].toSorted(valueCollator.compare));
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
  const setColumnValues = (field: string, values: string[]) => {
    const id = `filter-${field}-is`;
    setRules((prev) => {
      const rest = prev.filter((rule) => rule.id !== id);
      return values.length === 0 ? rest : [...rest, { id, field, operator: "is", value: values }];
    });
  };
  const rows = applyFilters(tasks, rules);
  const columns: LabColumn<Task>[] = taskColumns.map((spec) => ({
    key: spec.key,
    header: spec.header,
    span: spec.span,
    sortable: true,
    actions: (
      <ApplyMenu
        label={spec.header}
        values={valuesOf(spec.key, spec.options)}
        selected={selectedOf(rules, spec.key)}
        onApply={(next) => setColumnValues(spec.key, next)}
      />
    ),
  }));
  return <LabTable rows={rows} columns={columns} rowKey={(row) => row.title} />;
}
