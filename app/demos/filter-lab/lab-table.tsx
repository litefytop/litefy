"use client";

import * as React from "react";
import { TableGrid, cn, type TableColumn } from "@/ui";
import { ArrowDown, ArrowUp, ArrowUpDown } from "@/ui/components/icons";
import { tableClasses, tableRootClasses } from "@/ui/skins/table";

/* 方案实验的表格壳（非 demo 文件）：独立于组件库的数据表格，只借 TableGrid 渲染 + 共享观感，
   表头按「文案 —— 排序图标 —— 列操作」三段排布，列操作由方案自己注入（actions）。 */

export interface LabColumn<T extends object> {
  key: keyof T & string;
  header: string;
  span?: number;
  sortable?: boolean;
  render?: (row: T) => React.ReactNode;
  actions?: React.ReactNode;
}

const EMPTY_SET: Set<string> = /* @__PURE__ */ new Set();
const SORT_ORDER = /* @__PURE__ */ new Intl.Collator(undefined, { numeric: true });

const textOf = <T extends object>(row: T, field: string): string => String((row as Record<string, unknown>)[field] ?? "");

const labClasses = {
  ...tableClasses,
  headCell: cn(
    tableClasses.headCell,
    "data-sortable:cursor-pointer data-sortable:select-none",
    "data-sortable:hover:bg-accent data-sortable:hover:text-accent-foreground",
  ),
};

export function LabTable<T extends object>({ rows, columns, toolbar, rowKey }: {
  rows: T[];
  columns: LabColumn<T>[];
  toolbar?: React.ReactNode;
  rowKey: (row: T) => string;
}) {
  const [sort, setSort] = React.useState<{ key: string; direction: "asc" | "desc" } | null>(null);
  const sortedRows = React.useMemo(() => {
    if (!sort)
      return rows;
    const field = sort.key;
    const ordered = rows.toSorted((a, b) => SORT_ORDER.compare(textOf(a, field), textOf(b, field)));
    return sort.direction === "asc" ? ordered : ordered.toReversed();
  }, [rows, sort]);
  const gridColumns: TableColumn<T>[] = columns.map((spec) => ({
    key: spec.key,
    header: spec.header,
    span: spec.span,
    render: spec.render,
  }));
  const toggleSort = (key: string) => {
    setSort((prev) => {
      if (prev?.key !== key)
        return { key, direction: "asc" };
      return prev.direction === "asc" ? { key, direction: "desc" } : null;
    });
  };
  return (
    <TableGrid
      rootProps={{}}
      className={tableRootClasses}
      classNames={labClasses}
      rows={sortedRows}
      columns={gridColumns}
      empty="No data"
      zebra={false}
      virtual={false}
      rowHeight={45}
      selectable={false}
      selectedSet={EMPTY_SET}
      keyOf={(row, index) => rowKey(row) ?? String(index)}
      rowLabel=""
      collapsed={false}
      toolbar={toolbar ? <div className="flex flex-wrap items-center gap-2 pb-2">{toolbar}</div> : undefined}
      renderHeadCell={(column, index) => {
        const spec = columns[index];
        const active = sort?.key === column.key;
        return {
          content: (
            <>
              <span data-head-label="" className={tableClasses.headLabel}>
                {column.header}
              </span>
              {spec.sortable && (
                active
                  ? sort?.direction === "asc"
                    ? <ArrowUp className="size-3.5 shrink-0" aria-hidden />
                    : <ArrowDown className="size-3.5 shrink-0" aria-hidden />
                  : <ArrowUpDown className="size-3.5 shrink-0 opacity-50" aria-hidden />
              )}
              {spec.actions && <span data-head-action="" className="inline-flex shrink-0">{spec.actions}</span>}
            </>
          ),
          props: {
            "data-sortable": spec.sortable || undefined,
            "data-sorted": active || undefined,
            onClick: (event: React.MouseEvent<HTMLTableCellElement>) => {
              if (!spec.sortable)
                return;
              if ((event.target as HTMLElement).closest("[data-head-action]"))
                return;
              toggleSort(column.key);
            },
          },
        };
      }}
    />
  );
}
