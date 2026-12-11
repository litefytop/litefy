"use client";
import * as React from "react";
import { ArrowDown } from "./icon-arrow-down";
import { ArrowUp } from "./icon-arrow-up";
import { ArrowUpDown } from "./icon-arrow-up-down";
import { GripVertical } from "./icon-grip-vertical";
import { ListFilter } from "./icon-list-filter";
import { ButtonRoot } from "./button";
import { Popover } from "./popover";
import { applyFilters, type FilterRule } from "../utils/filter-query";
import type { DataTableFilterProps } from "./data-table-filter";
import {
    TableGrid,
    ValueRow,
    type SortDirection,
    type SortState,
    type TableClassNames,
    type TableColumn,
    type TableHeadCell,
    type TableProps,
    type TableTexts,
} from "./table";

/* 数据表格（用户定 2026-12-10 重建，筛选方案 A 定稿；2026-12-11 筛面板拆成独立条目）：
   两行表头制——第一行列标题（单行截断），第二行固定「排序 + 筛选」两枚 icon 钮，按钮定宽、标题截断。
   排序按列分形态：非枚举列（无 options）循环 升 → 降 → 无；枚举列开排序面板，
   正序 / 倒序快捷 + 拖动自定义顺序。列显隐与 toolbarExtra 挂在表上方工具栏。
   筛选面板不在本文件：列头漏斗由 `filter` 组件位渲染，传 `DataTableFilter`（或其皮肤）才出钮，
   不传则列上 filterable 无效、筛选完全由宿主自己组合——这样不用面板的宿主不必下载
   DatePicker / MultiCombobox / 浮层定位（拆前约 107KB 陪跑）。 */

export interface DataTableProps<T> extends TableProps<T> {
    sort?: SortState<T>;
    onSortChange?: (sort: SortState<T>) => void;
    filters?: FilterRule[];
    defaultFilters?: FilterRule[];
    onFiltersChange?: (rules: FilterRule[]) => void;
    remoteFilters?: boolean;
    /* 列头筛选面板的组件位（如 DataTableFilter）：不传则不出漏斗、不渲染面板 */
    filter?: React.ComponentType<DataTableFilterProps<T>>;
    visibleColumns?: string[];
    defaultVisibleColumns?: string[];
    onVisibleColumnsChange?: (keys: string[]) => void;
    toolbar?: boolean;
    toolbarExtra?: React.ReactNode;
    texts?: Partial<TableTexts>;
}

type SortValue = { key: string; direction: SortDirection; sequence?: string[] } | null;

const DEFAULT_ROW_HEIGHT = 45;
const COLLATOR = /* @__PURE__ */ new Intl.Collator(undefined, { numeric: true });

const DEFAULT_TEXTS: TableTexts = {
    filterColumnLabel: "Filter",
    clearColumnText: "Clear filter",
    columnsLabel: "View",
    sortTabText: "Sort",
    filterTabText: "Filter",
    sortAscendingText: "Sort ascending",
    sortDescendingText: "Sort descending",
    customOrderText: "Custom order",
    sequenceHandleText: "Drag to reorder",
    searchValuesText: "Search values",
    selectAllValuesText: "(Select All)",
    selectedValuesText: "Selected",
    clearSelectedText: "Clear",
    removeValueText: "Remove",
    greaterThanText: ">",
    greaterThanOrEqualText: "≥",
    lessThanText: "<",
    lessThanOrEqualText: "≤",
    addConditionText: "Add condition",
    removeConditionText: "Remove condition",
};

const textOf = <T extends object>(row: T, field: string): string =>
    String((row as Record<string, unknown>)[field] ?? "");


function SortMenu({ field, header, options, sequence, onSort, texts, classNames }: {
    field: string;
    header: string;
    options: string[];
    sequence: string[] | undefined;
    onSort: (next: SortValue) => void;
    texts: TableTexts;
    classNames?: TableClassNames;
}) {
    const [open, setOpen] = React.useState(false);
    const natural = React.useMemo(() => options.toSorted(COLLATOR.compare), [options]);
    const [order, setOrder] = React.useState<string[]>(natural);
    const [dragFrom, setDragFrom] = React.useState<number | null>(null);
    const openPanel = (next: boolean) => {
        setOpen(next);
        if (next)
            setOrder(sequence && sequence.length > 0 ? [...sequence] : natural);
    };
    const moveTo = (from: number, to: number) => {
        setOrder((prev) => {
            if (from === to)
                return prev;
            const next = [...prev];
            const [item] = next.splice(from, 1);
            next.splice(to, 0, item);
            return next;
        });
    };
    return (<Popover
      open={open}
      onOpenChange={openPanel}
      alignX="start"
      data-variant="text"
      aria-label={`Sort ${header}`}
      trigger={<ArrowUpDown aria-hidden />}
      classNames={{ trigger: classNames?.filterButton, content: classNames?.filterPanel }}
    >
      <div className={classNames?.sortGroup}>
        <ButtonRoot type="button" data-variant="text" aria-label={texts.sortAscendingText} className={classNames?.filterButton} onClick={() => {
            onSort({ key: field, direction: "asc" });
            setOpen(false);
        }}>
          <ArrowUp aria-hidden />
        </ButtonRoot>
        <ButtonRoot type="button" data-variant="text" aria-label={texts.sortDescendingText} className={classNames?.filterButton} onClick={() => {
            onSort({ key: field, direction: "desc" });
            setOpen(false);
        }}>
          <ArrowDown aria-hidden />
        </ButtonRoot>
      </div>
      <div className={classNames?.sequenceList}>
        {order.map((value, index) => (<div
          key={value}
          draggable
          aria-label={`${value}, ${texts.sequenceHandleText}`}
          onDragStart={(event) => {
                setDragFrom(index);
                if (event.dataTransfer) {
                    event.dataTransfer.effectAllowed = "move";
                    event.dataTransfer.setData("text/plain", value);
                }
            }}
          onDragOver={(event) => {
                event.preventDefault();
                if (dragFrom === null || dragFrom === index)
                    return;
                moveTo(dragFrom, index);
                setDragFrom(index);
            }}
          onDragEnd={() => {
                setDragFrom(null);
                onSort({ key: field, direction: "asc", sequence: order });
            }}
          className={classNames?.sequenceRow}
        >
          <GripVertical aria-hidden />
          <span className="min-w-0 flex-1 truncate">{value}</span>
        </div>))}
      </div>
    </Popover>);
}

function ColumnsMenu({ columns, visible, onChange, texts, classNames }: {
    columns: Array<{ key: string; header?: React.ReactNode }>;
    visible: string[];
    onChange: (next: string[]) => void;
    texts: TableTexts;
    classNames?: TableClassNames;
}) {
    const [open, setOpen] = React.useState(false);
    const toggle = (key: string) => {
        const next = visible.includes(key) ? visible.filter((item) => item !== key) : [...visible, key];
        if (next.length > 0)
            onChange(next);
    };
    return (<Popover
      open={open}
      onOpenChange={setOpen}
      alignX="start"
      data-variant="text"
      aria-label={texts.columnsLabel}
      trigger={<>
        <ListFilter aria-hidden />
        {texts.columnsLabel}
      </>}
      classNames={{ trigger: classNames?.columnsButton, content: classNames?.columnsPanel }}
    >
      <div role="group" aria-label="Visible columns">
        {columns.map((column) => (<ValueRow
          key={column.key}
          text={typeof column.header === "string" ? column.header : column.key}
          checked={visible.includes(column.key)}
          onToggle={() => toggle(column.key)}
          rowClass={classNames?.valueRow}
          checkboxClassNames={classNames?.checkbox}
        />))}
      </div>
    </Popover>);
}

export function DataTable<T extends object>({
    data,
    columns,
    caption,
    empty,
    headExtra,
    rowKey,
    loading = false,
    zebra = false,
    virtual = false,
    rowHeight = DEFAULT_ROW_HEIGHT,
    className,
    classNames,
    styles,
    sort: sortProp,
    onSortChange,
    filters: filtersProp,
    defaultFilters,
    onFiltersChange,
    remoteFilters = false,
    filter: FilterPanel,
    visibleColumns: visibleProp,
    defaultVisibleColumns,
    onVisibleColumnsChange,
    toolbar = true,
    toolbarExtra,
    texts: textsProp,
    ...props
}: DataTableProps<T>) {
    const texts = { ...DEFAULT_TEXTS, ...textsProp };
    const allKeys = columns.map((column) => column.key);

    const [internalSort, setInternalSort] = React.useState<SortValue>(null);
    const sort = (sortProp !== undefined ? sortProp : internalSort) as SortValue;
    const notifySort = (next: SortValue) => {
        if (sortProp === undefined)
            setInternalSort(next);
        onSortChange?.(next as SortState<T>);
    };

    const [internalFilters, setInternalFilters] = React.useState<FilterRule[]>(defaultFilters ?? []);
    const filters = filtersProp ?? internalFilters;
    const notifyFilters = (next: FilterRule[]) => {
        if (filtersProp === undefined)
            setInternalFilters(next);
        onFiltersChange?.(next);
    };

    const [internalVisible, setInternalVisible] = React.useState<string[] | null>(defaultVisibleColumns ?? null);
    const visible = visibleProp ?? internalVisible ?? allKeys;
    const notifyVisible = (next: string[]) => {
        if (visibleProp === undefined)
            setInternalVisible(next);
        onVisibleColumnsChange?.(next);
    };

    const shownColumns = columns.filter((column) => visible.includes(column.key));
    const visibleColumns$ = shownColumns.length > 0 ? shownColumns : columns;

    const filteredRows = React.useMemo(
        () => (remoteFilters ? data : applyFilters(data, filters)),
        [data, filters, remoteFilters],
    );

    const rows = React.useMemo(() => {
        if (!sort)
            return filteredRows;
        const column = columns.find((item) => item.key === sort.key);
        const sequence = sort.sequence;
        const ascending = filteredRows.toSorted((a, b) => {
            if (sequence && sequence.length > 0) {
                const rank = new Map(sequence.map((value, index) => [value, index]));
                const left = rank.get(textOf(a, sort.key));
                const right = rank.get(textOf(b, sort.key));
                if (left !== undefined && right !== undefined)
                    return left - right;
                if (left !== undefined)
                    return -1;
                if (right !== undefined)
                    return 1;
            }
            if (column?.compare)
                return column.compare(a, b);
            return COLLATOR.compare(textOf(a, sort.key), textOf(b, sort.key));
        });
        /* 倒序整表反转（与实验壳同口径）：并列项的相对次序也一并翻转 */
        return sort.direction === "desc" ? ascending.toReversed() : ascending;
    }, [filteredRows, sort, columns]);

    const toggleSort = (field: string) => {
        if (sort?.key !== field)
            return notifySort({ key: field, direction: "asc" });
        if (sort.direction === "asc")
            return notifySort({ key: field, direction: "desc" });
        return notifySort(null);
    };

    const keyOf = (row: T, index: number) => (rowKey ? rowKey(row) : String(index));

    const renderHeadCell = (column: TableColumn<T>): TableHeadCell => {
        const field = column.key;
        const header = column.header ?? column.key;
        const headerText = typeof column.header === "string" ? column.header : column.key;
        const enumerable = (column.options?.length ?? 0) > 0;
        const active = sort?.key === field;
        const filtered = filters.some((rule) => rule.field === field);
        const sortable = column.sortable === true;
        const filterable = column.filterable === true && FilterPanel !== undefined;
        return {
            content: (<>
              <span data-head-label="" className={classNames?.headLabel}>{header}</span>
              {(sortable || filterable) && (<div data-head-action="" className={classNames?.headActions}>
                  {sortable && (enumerable ? (<SortMenu
                    field={field}
                    header={headerText}
                    options={column.options ?? []}
                    sequence={active ? sort?.sequence : undefined}
                    onSort={notifySort}
                    texts={texts}
                    classNames={classNames}
                  />) : (<ButtonRoot
                    type="button"
                    data-variant="text"
                    aria-label={`Sort ${headerText}`}
                    className={classNames?.filterButton}
                    onClick={(event) => {
                        event.stopPropagation();
                        toggleSort(field);
                    }}
                  >
                    {active
                        ? sort?.direction === "desc" ? <ArrowDown aria-hidden /> : <ArrowUp aria-hidden />
                        : <ArrowUpDown aria-hidden />}
                  </ButtonRoot>))}
                  {filterable && FilterPanel && (<FilterPanel
                    column={column}
                    data={data}
                    header={headerText}
                    rules={filters}
                    onChange={notifyFilters}
                    texts={texts}
                  />)}
                </div>)}
            </>),
            props: {
                "data-sortable": sortable && !enumerable ? true : undefined,
                "data-sorted": active || undefined,
                "data-filterable": filterable || undefined,
                "data-filtered": filtered || undefined,
                "aria-sort": active && !sort?.sequence ? (sort?.direction === "desc" ? "descending" : "ascending") : undefined,
                onClick: (event) => {
                    if (!sortable || enumerable)
                        return;
                    if ((event.target as HTMLElement).closest("[data-head-action]"))
                        return;
                    toggleSort(field);
                },
            },
        };
    };

    const toolbarRow = toolbar || toolbarExtra !== undefined
        ? (<div className={classNames?.toolbar}>
            {toolbar && (<ColumnsMenu
              columns={columns}
              visible={visibleColumns$.map((column) => column.key)}
              onChange={notifyVisible}
              texts={texts}
              classNames={classNames}
            />)}
            {toolbarExtra !== undefined && <div data-toolbar-extra="">{toolbarExtra}</div>}
          </div>)
        : undefined;

    return (<TableGrid
      rootProps={props}
      className={className}
      classNames={classNames}
      styles={styles}
      rows={rows}
      columns={visibleColumns$}
      caption={caption}
      empty={empty}
      loading={loading}
      zebra={zebra}
      virtual={virtual}
      rowHeight={rowHeight}
      headExtra={headExtra}
      selectable={false}
      selectedSet={EMPTY_SELECTION_SET}
      keyOf={keyOf}
      rowLabel=""
      collapsed={false}
      toolbar={toolbarRow}
      renderHeadCell={(column) => renderHeadCell(column)}
    />);
}

const EMPTY_SELECTION_SET: Set<string> = /* @__PURE__ */ new Set();
