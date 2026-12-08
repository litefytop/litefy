"use client";
import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Check, GripVertical, ListFilter, Minus } from "./icons";
import { ButtonRoot } from "./button";
import { Checkbox, type CheckboxClassNames } from "./checkbox";
import { DatePicker, type DateRange } from "./date-picker";
import { Popover } from "./popover";
import { useVirtualScroll } from "../utils/use-virtual-scroll";
import { applyFilters, type FilterOperator, type FilterRule } from "../utils/filter-query";

export type SortDirection = "asc" | "desc";
export type SortState<T> = {
    key: keyof T & string;
    direction: SortDirection;
    sequence?: string[];
} | null;
export type TableFilterType = "text" | "enum" | "number" | "date";
export interface TableColumn<T> {
    key: keyof T & string;
    header?: React.ReactNode;
    render?: (row: T) => React.ReactNode;
    sortable?: boolean;
    compare?: (a: T, b: T) => number;
    align?: "left" | "right" | "center";
    className?: string;
    span?: number;
    collapse?: boolean;
    filterable?: boolean;
    filterType?: TableFilterType;
}
export interface TableTexts {
    filterColumnLabel: string;
    clearColumnText: string;
    columnsLabel: string;
    sortAscendingText: string;
    sortDescendingText: string;
    customOrderText: string;
    customOrderPlaceholder: string;
    searchValuesText: string;
    selectAllValuesText: string;
}
export interface TableControlClassNames<P> {
    className?: string;
    classNames?: P extends { classNames?: infer C } ? NonNullable<C> : never;
}
export interface TableClassNames {
    table?: string;
    caption?: string;
    frame?: string;
    col?: string;
    head?: string;
    headRow?: string;
    headCell?: string;
    headLabel?: string;
    sortIcon?: string;
    dragHandle?: string;
    body?: string;
    row?: string;
    cell?: string;
    empty?: string;
    checkbox?: CheckboxClassNames;
    cellCollapse?: string;
    filterButton?: string;
    filterPanel?: string;
    sortGroup?: string;
    sortOption?: string;
    panelInput?: string;
    valueSearch?: string;
    valueList?: string;
    valueRow?: string;
    conditionRow?: string;
    panelFooter?: string;
    toolbar?: string;
    columnsButton?: string;
    columnsPanel?: string;
    date?: TableControlClassNames<React.ComponentProps<typeof DatePicker>>;
}
export interface TableProps<T> extends Omit<React.ComponentProps<"div">, "className" | "ref"> {
    data: T[];
    columns: TableColumn<T>[];
    sort?: SortState<T> | null;
    onSortChange?: (sort: SortState<T>) => void;
    initialSortDirection?: SortDirection;
    empty?: React.ReactNode;
    caption?: React.ReactNode;
    headExtra?: React.ReactNode;
    selectable?: boolean;
    rowKey?: (row: T) => string;
    selected?: string[];
    defaultSelected?: string[];
    onSelectionChange?: (selected: string[]) => void;
    zebra?: boolean;
    virtual?: boolean;
    rowHeight?: number;
    columnDrag?: boolean;
    columnOrder?: string[];
    defaultColumnOrder?: string[];
    onColumnsChange?: (keys: string[]) => void;
    dragHandleLabel?: string;
    loading?: boolean;
    selectAllLabel?: string;
    rowLabel?: string;
    filters?: FilterRule[];
    defaultFilters?: FilterRule[];
    onFiltersChange?: (rules: FilterRule[]) => void;
    remoteFilters?: boolean;
    visibleColumns?: string[];
    defaultVisibleColumns?: string[];
    onVisibleColumnsChange?: (keys: string[]) => void;
    autoCollapse?: boolean;
    toolbar?: boolean;
    toolbarExtra?: React.ReactNode;
    texts?: Partial<TableTexts>;
    className?: string;
    classNames?: TableClassNames;
    styles?: {
        wrapper?: React.CSSProperties;
        table?: React.CSSProperties;
    };
}
export interface TableRootProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
}
export function TableRoot(props: TableRootProps) {
    return <div {...props}/>;
}
export interface TableHeadProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
}
export function TableHead(props: TableHeadProps) {
    return <div {...props}/>;
}
export interface TableBodyProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
}
export function TableBody(props: TableBodyProps) {
    return <div {...props}/>;
}
export interface TableBaseProps extends Omit<React.ComponentProps<"table">, "className"> {
    className?: string;
}
export function TableBase(props: TableBaseProps) {
    return <table {...props} style={{ tableLayout: "fixed", ...props.style }}/>;
}
const SELECTION_KEY = "__selection";
const EMPTY_SELECTION: string[] = [];
const EMPTY_ORDER: string[] = [];
const EMPTY_RULES: FilterRule[] = [];
const INTERACTIVE_ROW_SELECTOR = "button, a, input, select, textarea, label, [role='button'], [data-no-row-select]";
const DEFAULT_ROW_HEIGHT = 45;
const MIN_COLUMN_WIDTH = 64;
const SELECTION_COLUMN_WIDTH = 44;
const MAX_VALUE_OPTIONS = 500;
const DEFAULT_TABLE_TEXTS: TableTexts = {
    filterColumnLabel: "Filter column",
    clearColumnText: "Clear filter",
    columnsLabel: "Columns",
    sortAscendingText: "Sort ascending",
    sortDescendingText: "Sort descending",
    customOrderText: "Custom order",
    customOrderPlaceholder: "e.g. High, Medium, Low",
    searchValuesText: "Search values",
    selectAllValuesText: "(Select All)",
};
const ruleId = (field: string, operator: FilterOperator) => `filter-${field}-${operator}`;
const upsertRule = (rules: FilterRule[], field: string, operator: FilterOperator, value: string | string[] | null): FilterRule[] => {
    const id = ruleId(field, operator);
    return [...rules.filter((rule) => rule.id !== id), { id, field, operator, value }];
};
const dropRules = (rules: FilterRule[], field: string, operators: FilterOperator[]): FilterRule[] => rules.filter((rule) => !(rule.field === field && operators.includes(rule.operator)));
const valueTextOf = (value: string | string[] | null): string => (typeof value === "string" ? value : "");
const splitSequence = (text: string): string[] => text.split(",").map((part) => part.trim()).filter(Boolean);
const isoToDate = (iso: string): Date | null => {
    if (!/^\d{4}-\d{2}-\d{2}$/u.test(iso))
        return null;
    return new Date(`${iso}T00:00:00`);
};
const dateToIso = (date: Date): string => {
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};
function CollapseCell({ content, title, className }: { content: React.ReactNode; title?: string; className?: string }) {
    const [expanded, setExpanded] = React.useState(false);
    const [truncated, setTruncated] = React.useState(false);
    const ref = React.useRef<HTMLButtonElement>(null);
    React.useLayoutEffect(() => {
        const node = ref.current;
        if (!node || expanded) {
            setTruncated(false);
            return;
        }
        const measure = () => setTruncated(node.scrollWidth > node.clientWidth);
        measure();
        const observer = new ResizeObserver(() => measure());
        observer.observe(node);
        return () => observer.disconnect();
    }, [expanded]);
    return (<button type="button" ref={ref} className={className} data-expanded={expanded || undefined} title={truncated ? title : undefined} onClick={() => setExpanded(true)}>{content}</button>);
}
function ValueRow({ text, checked, onToggle, rowClass, checkboxClassNames }: {
    text: string;
    checked: boolean | "indeterminate";
    onToggle: () => void;
    rowClass?: string;
    checkboxClassNames?: CheckboxClassNames;
}) {
    return (<div className={rowClass} data-checked={checked === true || undefined}>
      <Checkbox classNames={checkboxClassNames} checked={checked === true} indicator={checked === "indeterminate" ? <Minus /> : undefined} onCheckedChange={onToggle} aria-label={text}/>
      <span className="min-w-0 flex-1 truncate">{text}</span>
      {checked === true && <Check aria-hidden className="shrink-0"/>}
    </div>);
}
function ColumnFilterMenu<T extends object>({ column, rows, filters, onFiltersChange, sort, onSortChange, texts, classNames }: {
    column: TableColumn<T>;
    rows: T[];
    filters: FilterRule[];
    onFiltersChange: (rules: FilterRule[]) => void;
    sort: SortState<T>;
    onSortChange?: (sort: SortState<T>) => void;
    texts: TableTexts;
    classNames?: TableClassNames;
}) {
    const field = column.key;
    const filterType = column.filterType ?? "text";
    const [open, setOpen] = React.useState(false);
    const [search, setSearch] = React.useState("");
    const own = filters.filter((rule) => rule.field === field);
    const isRule = own.find((rule) => rule.operator === "is") ?? null;
    const selected = new Set(Array.isArray(isRule?.value) ? isRule.value : []);
    const gtRule = own.find((rule) => rule.operator === "gt");
    const ltRule = own.find((rule) => rule.operator === "lt");
    const betweenRule = own.find((rule) => rule.operator === "between");
    const columnSort = sort && sort.key === field ? sort : null;
    const sortMode = columnSort ? (columnSort.sequence ? "custom" : columnSort.direction) : "";
    const candidates = React.useMemo(() => {
        const seen = new Set<string>();
        const list: string[] = [];
        for (const row of rows) {
            const raw = (row as Record<string, unknown>)[field];
            if (raw === null || raw === undefined)
                continue;
            const text = String(raw);
            if (text === "" || seen.has(text))
                continue;
            seen.add(text);
            list.push(text);
            if (list.length >= MAX_VALUE_OPTIONS)
                break;
        }
        return list;
    }, [rows, field]);
    const keyword = search.trim().toLowerCase();
    const shownValues = keyword ? candidates.filter((text) => text.toLowerCase().includes(keyword)) : candidates;
    const allChecked = candidates.length > 0 && candidates.every((text) => selected.has(text));
    const someChecked = selected.size > 0 && !allChecked;
    /* 外部规则变化（Filter chip 删除等）时草稿随渲染重置——渲染期调整状态，不走 effect */
    const gtValue = valueTextOf(gtRule?.value ?? null);
    const ltValue = valueTextOf(ltRule?.value ?? null);
    const sequenceValue = columnSort?.sequence ? columnSort.sequence.join(", ") : "";
    const [drafts, setDrafts] = React.useState({ gt: gtValue, lt: ltValue, seq: sequenceValue });
    const [synced, setSynced] = React.useState({ gt: gtValue, lt: ltValue, seq: sequenceValue });
    if (synced.gt !== gtValue || synced.lt !== ltValue || synced.seq !== sequenceValue) {
        setSynced({ gt: gtValue, lt: ltValue, seq: sequenceValue });
        setDrafts({ gt: gtValue, lt: ltValue, seq: sequenceValue });
    }
    const toggleValue = (text: string) => {
        const next = new Set(selected);
        if (next.has(text))
            next.delete(text);
        else
            next.add(text);
        onFiltersChange(next.size > 0 ? upsertRule(filters, field, "is", [...next]) : dropRules(filters, field, ["is"]));
    };
    const toggleAll = () => {
        if (allChecked) {
            onFiltersChange(dropRules(filters, field, ["is"]));
        }
        else {
            const merged = new Set(selected);
            for (const text of candidates)
                merged.add(text);
            onFiltersChange(upsertRule(filters, field, "is", [...merged]));
        }
    };
    const commitNumber = (operator: "gt" | "lt", draft: string) => {
        const trimmed = draft.trim();
        if (trimmed !== "" && !Number.isNaN(Number(trimmed)))
            onFiltersChange(upsertRule(filters, field, operator, trimmed));
        else
            onFiltersChange(dropRules(filters, field, [operator]));
    };
    const betweenValue = betweenRule && Array.isArray(betweenRule.value) && betweenRule.value.length === 2 ? betweenRule.value : null;
    const dateValue: DateRange = betweenValue ? { start: isoToDate(betweenValue[0]), end: isoToDate(betweenValue[1]) } : { start: null, end: null };
    const commitDate = (next: Date | null | DateRange) => {
        const range = next instanceof Date ? { start: next, end: null } : next;
        if (range && range.start && range.end)
            onFiltersChange(upsertRule(filters, field, "between", [dateToIso(range.start), dateToIso(range.end)]));
        else
            onFiltersChange(dropRules(filters, field, ["between", "after", "before"]));
    };
    const commitSequence = () => {
        const parts = splitSequence(drafts.seq);
        onSortChange?.({ key: field, direction: "asc", sequence: parts });
    };
    const handleSortMode = (value: string) => {
        if (value === "asc" || value === "desc") {
            onSortChange?.({ key: field, direction: value });
        }
        else if (value === "custom") {
            /* 空序列 = 进入自定义编辑态：比较暂按原值，提交后生效 */
            onSortChange?.({ key: field, direction: "asc", sequence: splitSequence(drafts.seq) });
        }
    };
    const hasRules = own.length > 0;
    return (<span className="inline-flex shrink-0" data-column-filter="">
      <Popover open={open} onOpenChange={setOpen} alignX="start" aria-label={`${texts.filterColumnLabel}: ${String(column.header ?? field)}`} data-filtered={hasRules || undefined} data-open={open || undefined} classNames={{ trigger: classNames?.filterButton, content: classNames?.filterPanel }} trigger={<ListFilter aria-hidden />}>
        <section className={classNames?.sortGroup}>
          <div role="radiogroup" aria-label={texts.customOrderText}>
            {([["asc", texts.sortAscendingText], ["desc", texts.sortDescendingText], ["custom", texts.customOrderText]] as const).map(([value, label]) => (<button key={value} type="button" role="radio" aria-checked={sortMode === value} data-checked={sortMode === value || undefined} className={classNames?.sortOption} onClick={() => handleSortMode(value)}>
              <span className="min-w-0 flex-1 truncate">{label}</span>
              {sortMode === value && <Check aria-hidden className="shrink-0"/>}
            </button>))}
          </div>
          {sortMode === "custom" && (<input type="text" value={drafts.seq} onChange={(event) => setDrafts({ ...drafts, seq: event.target.value })} onKeyDown={(event) => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    commitSequence();
                }
            }} onBlur={commitSequence} placeholder={texts.customOrderPlaceholder} aria-label={texts.customOrderText} className={classNames?.panelInput}/>)}
        </section>
        <section className={classNames?.valueSearch}>
          <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={texts.searchValuesText} aria-label={texts.searchValuesText} className={classNames?.panelInput}/>
        </section>
        <div className={classNames?.valueList} role="group" aria-label={texts.searchValuesText}>
          <ValueRow text={texts.selectAllValuesText} checked={allChecked ? true : someChecked ? "indeterminate" : false} onToggle={toggleAll} rowClass={classNames?.valueRow} checkboxClassNames={classNames?.checkbox}/>
          {shownValues.map((text) => (<ValueRow key={text} text={text} checked={selected.has(text)} onToggle={() => toggleValue(text)} rowClass={classNames?.valueRow} checkboxClassNames={classNames?.checkbox}/>))}
        </div>
        {(filterType === "number" || filterType === "date") && (<section className={classNames?.conditionRow}>
          {filterType === "number" ? (<>
            <input type="number" value={drafts.gt} onChange={(event) => setDrafts({ ...drafts, gt: event.target.value })} onKeyDown={(event) => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    commitNumber("gt", drafts.gt);
                }
            }} onBlur={() => commitNumber("gt", drafts.gt)} placeholder="> min" aria-label={`${texts.filterColumnLabel} >`} className={classNames?.panelInput}/>
            <input type="number" value={drafts.lt} onChange={(event) => setDrafts({ ...drafts, lt: event.target.value })} onKeyDown={(event) => {
                if (event.key === "Enter") {
                    event.preventDefault();
                    commitNumber("lt", drafts.lt);
                }
            }} onBlur={() => commitNumber("lt", drafts.lt)} placeholder="< max" aria-label={`${texts.filterColumnLabel} <`} className={classNames?.panelInput}/>
          </>) : (<DatePicker mode="range" value={dateValue} onValueChange={commitDate} clearText={texts.clearColumnText} className={classNames?.date?.className} classNames={classNames?.date?.classNames}/>)}
        </section>)}
        <div className={classNames?.panelFooter}>
          <ButtonRoot type="button" data-variant="text" onClick={() => onFiltersChange(filters.filter((rule) => rule.field !== field))}>
            {texts.clearColumnText}
          </ButtonRoot>
        </div>
      </Popover>
    </span>);
}
export function Table<T extends object>({ data, columns, sort: controlledSort, onSortChange, initialSortDirection = "asc", empty, caption, headExtra, selectable = false, rowKey, selected, defaultSelected = EMPTY_SELECTION, onSelectionChange, zebra = false, virtual = false, rowHeight = DEFAULT_ROW_HEIGHT, columnDrag = false, columnOrder, defaultColumnOrder = EMPTY_ORDER, onColumnsChange, dragHandleLabel = "Reorder column", loading, selectAllLabel = "Select all on this page", rowLabel = "Select this row", filters: controlledFilters, defaultFilters = EMPTY_RULES, onFiltersChange, remoteFilters = false, visibleColumns, defaultVisibleColumns, onVisibleColumnsChange, autoCollapse = true, toolbar = false, toolbarExtra, texts, className, classNames, styles, ...props }: TableProps<T>) {
    const resolvedTexts = { ...DEFAULT_TABLE_TEXTS, ...texts };
    const isSortControlled = controlledSort !== undefined;
    const [internalSort, setInternalSort] = React.useState<SortState<T>>(null);
    const sort = isSortControlled ? (controlledSort ?? null) : internalSort;
    const notifySort = (next: SortState<T>) => {
        if (!isSortControlled)
            setInternalSort(next);
        onSortChange?.(next);
    };
    const handleHeaderClick = (event: React.MouseEvent<HTMLTableCellElement>, column: TableColumn<T>) => {
        if ((event.target as HTMLElement).closest("[data-column-filter]"))
            return;
        if (!column.sortable)
            return;        let next: SortState<T>;
        if (sort?.key !== column.key) {
            next = { key: column.key, direction: initialSortDirection };
        }
        else if (sort.sequence) {
            next = { key: column.key, direction: sort.direction };
        }
        else if (sort.direction === "asc") {
            next = { key: column.key, direction: "desc" };
        }
        else {
            next = null;
        }
        if (!isSortControlled)
            setInternalSort(next);
        onSortChange?.(next);
    };
    const isFiltersControlled = controlledFilters !== undefined;
    const [internalFilters, setInternalFilters] = React.useState<FilterRule[]>(defaultFilters);
    const filters$ = isFiltersControlled ? controlledFilters : internalFilters;
    const notifyFilters = (next: FilterRule[]) => {
        if (!isFiltersControlled)
            setInternalFilters(next);
        onFiltersChange?.(next);
    };
    const isVisibilityControlled = visibleColumns !== undefined;
    const [internalVisible, setInternalVisible] = React.useState<string[] | null>(defaultVisibleColumns ?? null);
    const visible$ = isVisibilityControlled ? visibleColumns : internalVisible;
    const autoMode = autoCollapse && !isVisibilityControlled && defaultVisibleColumns === undefined && internalVisible === null;
    const frameRef = React.useRef<HTMLDivElement>(null);
    const [frameWidth, setFrameWidth] = React.useState(0);
    React.useEffect(() => {
        if (!autoMode)
            return;
        const node = frameRef.current;
        if (!node)
            return;
        const measure = () => setFrameWidth(node.clientWidth);
        measure();
        const observer = new ResizeObserver(() => measure());
        observer.observe(node);
        return () => observer.disconnect();
    }, [autoMode]);
    const maxVisible = frameWidth > 0
        ? Math.max(1, Math.floor((frameWidth - (selectable ? SELECTION_COLUMN_WIDTH : 0) - 2) / MIN_COLUMN_WIDTH))
        : columns.length;
    const visibleKeys = autoMode
        ? orderedKeysOf(columns).slice(0, maxVisible)
        : visible$ ?? orderedKeysOf(columns);
    function orderedKeysOf(list: TableColumn<T>[]): string[] {
        return list.map((column) => column.key);
    }
    const notifyVisible = (next: string[]) => {
        if (!isVisibilityControlled)
            setInternalVisible(next);
        onVisibleColumnsChange?.(next);
    };
    const isSelectionControlled = selected !== undefined;
    const [internalSelected, setInternalSelected] = React.useState<string[]>(defaultSelected);
    const selected$ = isSelectionControlled ? selected : internalSelected;
    const selectedSet = React.useMemo(() => new Set(selected$), [selected$]);
    const keyOf = (row: T, index: number) => rowKey ? rowKey(row) : String(index);
    const pageKeys = React.useMemo(() => data.map((row, index) => (rowKey ? rowKey(row) : String(index))), [data, rowKey]);
    const pageKeySet = React.useMemo(() => new Set(pageKeys), [pageKeys]);
    const selectedOnPage = pageKeys.reduce((count, key) => count + (selectedSet.has(key) ? 1 : 0), 0);
    const allSelected = data.length > 0 && selectedOnPage === data.length;
    const someSelected = selectedOnPage > 0 && !allSelected;
    const notify = (next: string[]) => {
        if (!isSelectionControlled)
            setInternalSelected(next);
        onSelectionChange?.(next);
    };
    const toggleAll = () => {
        if (allSelected) {
            notify(selected$.filter((key) => !pageKeySet.has(key)));
        }
        else {
            notify([...selected$, ...pageKeys.filter((key) => !selectedSet.has(key))]);
        }
    };
    const toggleRow = (key: string) => {
        notify(selectedSet.has(key) ? selected$.filter((k) => k !== key) : [...selected$, key]);
    };
    const isOrderControlled = columnOrder !== undefined;
    const [internalOrder, setInternalOrder] = React.useState<string[]>(defaultColumnOrder);
    const order$ = isOrderControlled ? columnOrder : internalOrder;
    const notifyOrder = (next: string[]) => {
        if (!isOrderControlled)
            setInternalOrder(next);
        onColumnsChange?.(next);
    };
    const orderedColumns = React.useMemo(() => {
        if (order$.length === 0)
            return columns;
        const rank = new Map(order$.map((key, index) => [key, index]));
        const known = columns
            .filter((column) => rank.has(column.key))
            .toSorted((a, b) => rank.get(a.key)! - rank.get(b.key)!);
        const rest = columns.filter((column) => !rank.has(column.key));
        return [...known, ...rest];
    }, [columns, order$]);
    const orderedKeys: string[] = orderedColumns.map((column) => column.key);
    const moveColumn = (from: string, to: string) => {
        const keys = [...orderedKeys];
        const fromIndex = keys.indexOf(from);
        const toIndex = keys.indexOf(to);
        if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex)
            return;
        keys.splice(toIndex, 0, keys.splice(fromIndex, 1)[0]);
        notifyOrder(keys);
    };
    const dragKeyRef = React.useRef<string | null>(null);
    const [dragOverKey, setDragOverKey] = React.useState<string | null>(null);
    const clearDrag = () => {
        dragKeyRef.current = null;
        setDragOverKey(null);
    };
    const [grabbedKey, setGrabbedKey] = React.useState<string | null>(null);
    const grabOrderRef = React.useRef<string[] | null>(null);
    const handleGrabKeyDown = (event: React.KeyboardEvent, key: string) => {
        event.stopPropagation();
        if (grabbedKey === null) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                grabOrderRef.current = [...orderedKeys];
                setGrabbedKey(key);
            }
            return;
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            const keys = [...orderedKeys];
            const index = keys.indexOf(grabbedKey);
            const next = event.key === "ArrowLeft" ? index - 1 : index + 1;
            if (index === -1 || next < 0 || next >= keys.length)
                return;
            keys.splice(next, 0, keys.splice(index, 1)[0]);
            notifyOrder(keys);
        }
        else if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            grabOrderRef.current = null;
            setGrabbedKey(null);
        }
        else if (event.key === "Escape") {
            if (grabOrderRef.current)
                notifyOrder(grabOrderRef.current);
            grabOrderRef.current = null;
            setGrabbedKey(null);
        }
    };
    const handleRowClick = (event: React.MouseEvent<HTMLTableRowElement>, key: string) => {
        const target = event.target as HTMLElement;
        if (target.closest("[data-selection-cell]"))
            return;
        if (target.closest(INTERACTIVE_ROW_SELECTOR))
            return;
        toggleRow(key);
    };
    const toggleColumnVisibility = (key: string) => {
        const nextSet = new Set(visibleKeys);
        if (nextSet.has(key)) {
            nextSet.delete(key);
            if (nextSet.size === 0)
                return;
        }
        else {
            nextSet.add(key);
        }
        notifyVisible(orderedColumns.filter((column) => nextSet.has(column.key)).map((column) => column.key));
    };
    const selectionColumn: TableColumn<T> = {
        key: SELECTION_KEY as keyof T & string,
        header: (<Checkbox classNames={classNames?.checkbox} aria-label={selectAllLabel} checked={allSelected || someSelected} indicator={someSelected ? <Minus /> : undefined} onCheckedChange={toggleAll}/>),
    };
    const visibleSet = new Set<string>(visibleKeys);
    const allColumns = (selectable ? [selectionColumn, ...orderedColumns] : orderedColumns).filter((column) => (selectable && column.key === SELECTION_KEY) || visibleSet.has(column.key));
    const dataColumns = selectable ? allColumns.slice(1) : allColumns;
    const collapsed = autoMode && visibleKeys.length < orderedColumns.length;
    const filteredRows = React.useMemo(() => (remoteFilters ? data : applyFilters(data, filters$)), [data, filters$, remoteFilters]);
    const rows = React.useMemo(() => {
        if (!sort)
            return filteredRows;
        const column = columns.find((c) => c.key === sort.key);
        if (!column)
            return filteredRows;
        const sequence = sort.sequence && sort.sequence.length > 0 ? sort.sequence : null;
        const compare = column.compare ??
            ((a: T, b: T) => {
                const av = a[sort.key];
                const bv = b[sort.key];
                if (av === bv)
                    return 0;
                return av > bv ? 1 : -1;
            });
        return [...filteredRows].toSorted((a, b) => {
            if (sequence) {
                const rank = (row: T) => {
                    const text = String((row as Record<string, unknown>)[sort.key] ?? "");
                    const index = sequence.indexOf(text);
                    return index === -1 ? sequence.length : index;
                };
                const diff = rank(a) - rank(b);
                if (diff !== 0)
                    return diff;
            }
            return sort.direction === "asc" ? compare(a, b) : compare(b, a);
        });
    }, [filteredRows, columns, sort]);
    const rowHeight$ = rowHeight;
    const virtualizer = useVirtualScroll({ itemCount: virtual ? rows.length : 0, itemHeight: rowHeight$, visibleCount: 10, overscan: 8 });
    const startIndex = virtual ? (virtualizer.visibleItems.at(0)?.index ?? 0) : 0;
    const endIndex = virtual ? ((virtualizer.visibleItems.at(-1)?.index ?? -1) + 1) : rows.length;
    const visibleRows = rows.slice(startIndex, endIndex);
    const totalSpan = dataColumns.reduce((sum, column) => sum + (column.span ?? 1), 0);
    const scrollMinWidth = selectable
        ? `calc(${SELECTION_COLUMN_WIDTH}px + ${MIN_COLUMN_WIDTH}px * ${dataColumns.length})`
        : `calc(${MIN_COLUMN_WIDTH}px * ${dataColumns.length})`;
    const captionId = React.useId();
    const hasCaption = caption !== null && caption !== undefined;
    const colGroup = (<colgroup>
      {allColumns.map((column) => {
        const isSelection = selectable && column.key === SELECTION_KEY;
        const width = isSelection
            ? `${SELECTION_COLUMN_WIDTH}px`
            : selectable
                ? `max(${MIN_COLUMN_WIDTH}px, calc((100% - ${SELECTION_COLUMN_WIDTH}px) * ${column.span ?? 1} / ${totalSpan}))`
                : `max(${MIN_COLUMN_WIDTH}px, calc(${column.span ?? 1} * 100% / ${totalSpan}))`;
        return (<col key={column.key} className={classNames?.col} style={{ width }}/>);
    })}
    </colgroup>);
    return (<TableRoot {...props} className={className} style={{ ...styles?.wrapper }}>
      {hasCaption && <div id={captionId} className={classNames?.caption}>{caption}</div>}
      {toolbar && (<div className={classNames?.toolbar} data-toolbar="">
        <Popover alignX="start" aria-label={resolvedTexts.columnsLabel} classNames={{ trigger: classNames?.columnsButton, content: classNames?.columnsPanel }} trigger={resolvedTexts.columnsLabel}>
          <div role="group" aria-label={resolvedTexts.columnsLabel}>
            {orderedColumns.map((column) => (<ValueRow key={column.key} text={String(column.header ?? column.key)} checked={visibleSet.has(column.key)} onToggle={() => toggleColumnVisibility(column.key)} rowClass={classNames?.valueRow} checkboxClassNames={classNames?.checkbox}/>))}
          </div>
        </Popover>
        {toolbarExtra}
      </div>)}
      <div ref={frameRef} className={classNames?.frame} data-collapsed={collapsed || undefined}>
        <TableHead className={classNames?.head} style={{ minWidth: scrollMinWidth }}>
          <TableBase className={classNames?.table} style={styles?.table} aria-labelledby={hasCaption ? captionId : undefined}>
            {colGroup}
            <thead>
              <tr className={classNames?.headRow}>
                {allColumns.map((column, ci) => {
              const isSelection = selectable && ci === 0;
              const sorted = sort?.key === column.key;
              const SortIcon = !sorted
                  ? ArrowUpDown
                  : sort!.direction === "asc"
                      ? ArrowUp
                      : ArrowDown;
              const draggable = columnDrag && !isSelection && orderedColumns.length > 1;
              const dragOver = dragOverKey === column.key;
              const grabbed = grabbedKey === column.key;
              const filterable = !isSelection && column.filterable !== false;
              const thProps = draggable
                  ? {
                      draggable: true,
                      onDragStart: (event: React.DragEvent<HTMLTableCellElement>) => {
                          dragKeyRef.current = column.key;
                          event.dataTransfer.effectAllowed = "move";
                          event.dataTransfer.setData("text/plain", column.key);
                      },
                      onDragOver: (event: React.DragEvent<HTMLTableCellElement>) => {
                          if (!dragKeyRef.current || dragKeyRef.current === column.key)
                              return;
                          event.preventDefault();
                          event.dataTransfer.dropEffect = "move";
                          if (!dragOver)
                              setDragOverKey(column.key);
                      },
                      onDrop: (event: React.DragEvent<HTMLTableCellElement>) => {
                          event.preventDefault();
                          const from = dragKeyRef.current;
                          if (from)
                              moveColumn(from, column.key);
                          clearDrag();
                      },
                      onDragEnd: clearDrag,
                  }
                  : undefined;
              return (<th key={column.key} scope="col" aria-sort={sorted ? (sort!.direction === "asc" ? "ascending" : "descending") : undefined} data-align={isSelection ? "center" : column.align ?? "left"} data-sortable={column.sortable || undefined} data-sorted={sorted || undefined} data-filterable={filterable || undefined} data-filtered={filterable && filters$.some((rule) => rule.field === column.key) || undefined} data-drag-over={dragOver || undefined} className={[column.className, classNames?.headCell].filter(Boolean).join(" ")} onClick={column.sortable ? (event) => handleHeaderClick(event, column) : undefined} {...thProps}>
                      <span className={classNames?.headLabel} data-align={column.align ?? "left"}>
                        {column.header ?? column.key}
                        {column.sortable && (<SortIcon aria-hidden className={classNames?.sortIcon} data-active={sorted || undefined}/>)}
                        {draggable && (<button type="button" aria-label={dragHandleLabel} aria-pressed={grabbed} data-grabbed={grabbed || undefined} className={classNames?.dragHandle} onClick={(event) => event.stopPropagation()} onKeyDown={(event) => handleGrabKeyDown(event, column.key)}>
                            <GripVertical aria-hidden/>
                          </button>)}
                      </span>
                      {filterable && (<ColumnFilterMenu column={column} rows={data} filters={filters$} onFiltersChange={notifyFilters} sort={sort} onSortChange={notifySort} texts={resolvedTexts} classNames={classNames}/>)}
                    </th>);
          })}
              </tr>
              {headExtra}
            </thead>
          </TableBase>
        </TableHead>
        <TableBody className={classNames?.body} style={{ minWidth: scrollMinWidth }} {...(virtual ? { ref: virtualizer.containerProps.ref, onScroll: virtualizer.containerProps.onScroll } : {})}>
          <TableBase className={classNames?.table} style={styles?.table} aria-labelledby={hasCaption ? captionId : undefined}>
              {colGroup}
              <tbody>
                {rows.length === 0 ? (<tr>
                    <td colSpan={allColumns.length} className={classNames?.empty}>
                      {empty ?? (loading ? "Loading..." : "No data")}
                    </td>
                  </tr>) : (<>
                    {virtual && startIndex > 0 ? (<tr aria-hidden="true" style={{ height: startIndex * rowHeight$ }}>
                        <td aria-label="placeholder" colSpan={allColumns.length}/>
                      </tr>) : null}
                    {visibleRows.map((row, ri) => {
              const i = startIndex + ri;
              return (<tr key={keyOf(row, i)} className={classNames?.row} data-selectable={selectable || undefined} data-zebra={zebra && i % 2 === 1 ? "odd" : undefined} onClick={selectable ? (event) => handleRowClick(event, keyOf(row, i)) : undefined}>
                    {allColumns.map((column, ci) => {
                  const isSelection = selectable && ci === 0;
                  const value = column.render ? column.render(row) : String(row[column.key] ?? "");
                  return (<td key={column.key} data-align={isSelection ? "center" : column.align ?? "left"} data-label={isSelection || typeof column.header !== "string" ? undefined : column.header} data-selection-cell={isSelection || undefined} className={[column.className, classNames?.cell].filter(Boolean).join(" ")}>
                        {isSelection ? (<Checkbox classNames={classNames?.checkbox} aria-label={rowLabel} checked={selectedSet.has(keyOf(row, i))} onCheckedChange={() => toggleRow(keyOf(row, i))}/>) : column.collapse ? (<CollapseCell className={classNames?.cellCollapse} content={value} title={typeof value === "string" ? value : undefined}/>) : value}
                      </td>);
              })}
                  </tr>);
          })}
                    {virtual && endIndex < rows.length ? (<tr aria-hidden="true" style={{ height: (rows.length - endIndex) * rowHeight$ }}>
                        <td aria-label="placeholder" colSpan={allColumns.length}/>
                      </tr>) : null}
                  </>)}
              </tbody>
            </TableBase>
        </TableBody>
      </div>
    </TableRoot>);
}
