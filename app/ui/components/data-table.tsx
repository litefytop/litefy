"use client";
import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, GripVertical, ListFilter, Minus } from "./icons";
import { ButtonRoot } from "./button";
import { Checkbox } from "./checkbox";
import { DatePicker, type DateRange } from "./date-picker";
import { Popover } from "./popover";
import { applyFilters, type FilterOperator, type FilterRule } from "../utils/filter-query";
import {
    INTERACTIVE_ROW_SELECTOR,
    MIN_COLUMN_WIDTH,
    SELECTION_COLUMN_WIDTH,
    SELECTION_KEY,
    TableGrid,
    ValueRow,
    type SortDirection,
    type SortState,
    type TableClassNames,
    type TableColumn,
    type TableHeadAttrs,
    type TableHeadCell,
    type TableProps,
    type TableTexts,
} from "./table";
export interface DataTableProps<T> extends TableProps<T> {
    sort?: SortState<T> | null;
    onSortChange?: (sort: SortState<T>) => void;
    initialSortDirection?: SortDirection;
    selectable?: boolean;
    selected?: string[];
    defaultSelected?: string[];
    onSelectionChange?: (selected: string[]) => void;
    selectAllLabel?: string;
    rowLabel?: string;
    columnDrag?: boolean;
    columnOrder?: string[];
    defaultColumnOrder?: string[];
    onColumnsChange?: (keys: string[]) => void;
    dragHandleLabel?: string;
    filters?: FilterRule[];
    defaultFilters?: FilterRule[];
    onFiltersChange?: (rules: FilterRule[]) => void;
    remoteFilters?: boolean;
    remoteSort?: boolean;
    visibleColumns?: string[];
    defaultVisibleColumns?: string[];
    onVisibleColumnsChange?: (keys: string[]) => void;
    autoCollapse?: boolean;
    toolbar?: boolean;
    toolbarExtra?: React.ReactNode;
    texts?: Partial<TableTexts>;
}
const DEFAULT_ROW_HEIGHT = 45;
const EMPTY_SELECTION: string[] = [];
const EMPTY_ORDER: string[] = [];
const EMPTY_RULES: FilterRule[] = [];
const MAX_VALUE_OPTIONS = 500;
const DEFAULT_TABLE_TEXTS: TableTexts = {
    filterColumnLabel: "Filter column",
    clearColumnText: "Clear filter",
    columnsLabel: "Columns",
    sortTabText: "Sort",
    filterTabText: "Filter",
    sortAscendingText: "Sort ascending",
    sortDescendingText: "Sort descending",
    customOrderText: "Custom order",
    sequenceHandleText: "Reorder value",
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
const isoToDate = (iso: string): Date | null => {
    if (!/^\d{4}-\d{2}-\d{2}$/u.test(iso))
        return null;
    return new Date(`${iso}T00:00:00`);
};
const dateToIso = (date: Date): string => {
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};
function ColumnFilterMenu<T extends object>({ column, rows, filters, onFiltersChange, sort, onSortChange, allowCustomSort, texts, classNames }: {
    column: TableColumn<T>;
    rows: T[];
    filters: FilterRule[];
    onFiltersChange: (rules: FilterRule[]) => void;
    sort: SortState<T>;
    onSortChange?: (sort: SortState<T>) => void;
    allowCustomSort: boolean;
    texts: TableTexts;
    classNames?: TableClassNames;
}) {
    const field = column.key;
    const filterType = column.filterType ?? "text";
    const isEnum = filterType === "enum";
    const [open, setOpen] = React.useState(false);
    const [tab, setTab] = React.useState<"sort" | "filter">("sort");
    const [search, setSearch] = React.useState("");
    const own = filters.filter((rule) => rule.field === field);
    const isRule = own.find((rule) => rule.operator === "is") ?? null;
    const selected = new Set(Array.isArray(isRule?.value) ? isRule.value : []);
    const gtRule = own.find((rule) => rule.operator === "gt");
    const ltRule = own.find((rule) => rule.operator === "lt");
    const betweenRule = own.find((rule) => rule.operator === "between");
    const columnSort = sort && sort.key === field ? sort : null;
    const sortMode = columnSort ? (columnSort.sequence && allowCustomSort ? "custom" : columnSort.direction) : "";
    const candidates = React.useMemo(() => {
        /* enum 列候选取宿主声明的 options 全集，无 options 才从行数据收集 */
        if (isEnum && column.options && column.options.length > 0)
            return column.options;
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
    }, [rows, field, isEnum, column.options]);
    const keyword = search.trim().toLowerCase();
    const shownValues = keyword ? candidates.filter((text) => text.toLowerCase().includes(keyword)) : candidates;
    const allChecked = candidates.length > 0 && candidates.every((text) => selected.has(text));
    const someChecked = selected.size > 0 && !allChecked;
    /* 外部规则变化（规则整体清除等）时草稿随渲染重置——渲染期调整状态，不走 effect */
    const gtValue = valueTextOf(gtRule?.value ?? null);
    const ltValue = valueTextOf(ltRule?.value ?? null);
    const [drafts, setDrafts] = React.useState({ gt: gtValue, lt: ltValue });
    const [synced, setSynced] = React.useState({ gt: gtValue, lt: ltValue });
    if (synced.gt !== gtValue || synced.lt !== ltValue) {
        setSynced({ gt: gtValue, lt: ltValue });
        setDrafts({ gt: gtValue, lt: ltValue });
    }
    /* 自定义序：候选全集按当前 sequence 展开为显示顺序（序列内按序在前，序列外按候选原序补尾）；
       拖动每步即时提交，无本地草稿态 */
    const activeSequence = sortMode === "custom" && columnSort?.sequence ? columnSort.sequence : null;
    const sequenceOrder = React.useMemo(() => {
        if (!activeSequence)
            return null;
        const poolSet = new Set(candidates);
        const known = activeSequence.filter((text) => poolSet.has(text));
        const knownSet = new Set(known);
        return [...known, ...candidates.filter((text) => !knownSet.has(text))];
    }, [activeSequence, candidates]);
    const [grabbedText, setGrabbedText] = React.useState<string | null>(null);
    const grabOrderRef = React.useRef<string[] | null>(null);
    const dragTextRef = React.useRef<string | null>(null);
    const [dragOverText, setDragOverText] = React.useState<string | null>(null);
    const commitSequence = (order: string[]) => {
        onSortChange?.({ key: field, direction: "asc", sequence: order });
    };
    const moveValue = (from: string, to: string) => {
        if (!sequenceOrder)
            return;
        const fromIndex = sequenceOrder.indexOf(from);
        const toIndex = sequenceOrder.indexOf(to);
        if (fromIndex === -1 || toIndex === -1 || fromIndex === toIndex)
            return;
        const next = [...sequenceOrder];
        next.splice(toIndex, 0, next.splice(fromIndex, 1)[0]);
        commitSequence(next);
    };
    const clearDrag = () => {
        dragTextRef.current = null;
        setDragOverText(null);
    };
    const clearGrab = (restore: boolean) => {
        if (restore && grabOrderRef.current)
            commitSequence(grabOrderRef.current);
        grabOrderRef.current = null;
        setGrabbedText(null);
    };
    const handleSequenceGrabKeyDown = (event: React.KeyboardEvent, text: string) => {
        event.stopPropagation();
        if (grabbedText === null) {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                grabOrderRef.current = sequenceOrder;
                setGrabbedText(text);
            }
            return;
        }
        if (event.key === "ArrowUp" || event.key === "ArrowDown") {
            event.preventDefault();
            if (!sequenceOrder)
                return;
            const index = sequenceOrder.indexOf(grabbedText);
            const next = event.key === "ArrowUp" ? index - 1 : index + 1;
            if (index === -1 || next < 0 || next >= sequenceOrder.length)
                return;
            moveValue(grabbedText, sequenceOrder[next]);
        }
        else if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            clearGrab(false);
        }
        else if (event.key === "Escape") {
            clearGrab(true);
        }
    };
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
    const handleSortMode = (value: string) => {
        if (value === "asc" || value === "desc") {
            onSortChange?.({ key: field, direction: value });
        }
        else if (value === "custom") {
            /* 进入自定义序：以候选全集当前展开顺序立即生效，之后拖动即更新 */
            commitSequence(sequenceOrder ?? candidates);
        }
    };
    const hasRules = own.length > 0;
    const baseId = React.useId();
    const sortTabId = `${baseId}-sort-tab`;
    const filterTabId = `${baseId}-filter-tab`;
    const sortPanelId = `${baseId}-sort-panel`;
    const filterPanelId = `${baseId}-filter-panel`;
    const sortOptions: Array<readonly [string, string, boolean]> = [
        ["asc", texts.sortAscendingText, true],
        ["desc", texts.sortDescendingText, true],
        ["custom", texts.customOrderText, allowCustomSort],
    ];
    return (<span className="inline-flex shrink-0" data-column-filter="">
      <Popover open={open} onOpenChange={setOpen} alignX="start" aria-label={`${texts.filterColumnLabel}: ${String(column.header ?? field)}`} data-filtered={hasRules || undefined} data-sorted={columnSort ? true : undefined} data-open={open || undefined} classNames={{ trigger: classNames?.filterButton, content: classNames?.filterPanel }} trigger={<ListFilter aria-hidden />}>
        <div role="tablist" aria-label={texts.filterColumnLabel} className={classNames?.panelTabs}>
          {["sort", "filter"].map((value) => (<button key={value} type="button" role="tab" id={value === "sort" ? sortTabId : filterTabId} aria-selected={tab === value} aria-controls={value === "sort" ? sortPanelId : filterPanelId} data-checked={tab === value || undefined} className={classNames?.panelTab} onClick={() => setTab(value === "sort" ? "sort" : "filter")}>
            {value === "sort" ? texts.sortTabText : texts.filterTabText}
          </button>))}
        </div>
        {tab === "sort" ? (<div id={sortPanelId} role="tabpanel" aria-labelledby={sortTabId} className={classNames?.panelBody}>
          <section className={classNames?.sortGroup}>
            <div role="radiogroup" aria-label={texts.sortTabText}>
              {sortOptions.filter(([, , enabled]) => enabled).map(([value, label]) => (<button key={value} type="button" role="radio" aria-checked={sortMode === value} data-checked={sortMode === value || undefined} className={classNames?.sortOption} onClick={() => handleSortMode(value)}>
                <span className="min-w-0 flex-1 truncate">{label}</span>
              </button>))}
            </div>
            {sortMode === "custom" && sequenceOrder && sequenceOrder.length > 0 && (<div className={classNames?.sequenceList} role="listbox" aria-label={texts.customOrderText} aria-orientation="vertical">
              {sequenceOrder.map((text) => (<div key={text} role="option" aria-selected={grabbedText === text} tabIndex={-1} className={classNames?.sequenceRow} draggable={sequenceOrder.length > 1} data-grabbed={grabbedText === text || undefined} data-drag-over={dragOverText === text || undefined} onDragStart={(event) => {
                dragTextRef.current = text;
                event.dataTransfer.effectAllowed = "move";
                event.dataTransfer.setData("text/plain", text);
            }} onDragOver={(event) => {
                if (!dragTextRef.current || dragTextRef.current === text)
                    return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                if (dragOverText !== text)
                    setDragOverText(text);
            }} onDrop={(event) => {
                event.preventDefault();
                const from = dragTextRef.current;
                if (from)
                    moveValue(from, text);
                clearDrag();
            }} onDragEnd={clearDrag}>
                <button type="button" aria-label={texts.sequenceHandleText} aria-pressed={grabbedText === text} data-grabbed={grabbedText === text || undefined} className={classNames?.dragHandle} onClick={(event) => event.stopPropagation()} onKeyDown={(event) => handleSequenceGrabKeyDown(event, text)}>
                  <GripVertical aria-hidden />
                </button>
                <span className="min-w-0 flex-1 truncate">{text}</span>
              </div>))}
            </div>)}
          </section>
        </div>) : (<div id={filterPanelId} role="tabpanel" aria-labelledby={filterTabId} className={classNames?.panelBody}>
          {!isEnum && (<section className={classNames?.valueSearch}>
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={texts.searchValuesText} aria-label={texts.searchValuesText} className={classNames?.panelInput}/>
          </section>)}
          <div className={classNames?.valueList} role="group" aria-label={isEnum ? texts.filterTabText : texts.searchValuesText}>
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
        </div>)}
      </Popover>
    </span>);
}
export function DataTable<T extends object>({ data, columns, caption, empty, headExtra, rowKey, loading, zebra = false, virtual = false, rowHeight = DEFAULT_ROW_HEIGHT, sort: controlledSort, onSortChange, initialSortDirection = "asc", selectable = false, selected, defaultSelected = EMPTY_SELECTION, onSelectionChange, selectAllLabel = "Select all on this page", rowLabel = "Select this row", columnDrag = false, columnOrder, defaultColumnOrder = EMPTY_ORDER, onColumnsChange, dragHandleLabel = "Reorder column", filters: controlledFilters, defaultFilters = EMPTY_RULES, onFiltersChange, remoteFilters = false, remoteSort = false, visibleColumns, defaultVisibleColumns, onVisibleColumnsChange, autoCollapse = true, toolbar = false, toolbarExtra, texts, className, classNames, styles, ...props }: DataTableProps<T>) {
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
            return;
        let next: SortState<T>;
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
        notifySort(next);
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
        align: "center",
        header: (<Checkbox classNames={classNames?.checkbox} aria-label={selectAllLabel} checked={allSelected || someSelected} indicator={someSelected ? <Minus /> : undefined} onCheckedChange={toggleAll}/>),
    };
    const visibleSet = new Set<string>(visibleKeys);
    const allColumns = (selectable ? [selectionColumn, ...orderedColumns] : orderedColumns).filter((column) => (selectable && column.key === SELECTION_KEY) || visibleSet.has(column.key));
    const dataColumns = selectable ? allColumns.slice(1) : allColumns;
    const collapsed = autoMode && visibleKeys.length < orderedColumns.length;
    const filteredRows = React.useMemo(() => (remoteFilters ? data : applyFilters(data, filters$)), [data, filters$, remoteFilters]);
    const rows = React.useMemo(() => {
        if (remoteSort || !sort || !dataColumns.some((column) => column.key === sort.key))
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
    }, [filteredRows, columns, dataColumns, sort, remoteSort]);
    const toolbarNode = toolbar ? (<div className={classNames?.toolbar} data-toolbar="">
      <Popover alignX="start" aria-label={resolvedTexts.columnsLabel} classNames={{ trigger: classNames?.columnsButton, content: classNames?.columnsPanel }} trigger={resolvedTexts.columnsLabel}>
        <div role="group" aria-label={resolvedTexts.columnsLabel}>
          {orderedColumns.map((column) => (<ValueRow key={column.key} text={String(column.header ?? column.key)} checked={visibleSet.has(column.key)} onToggle={() => toggleColumnVisibility(column.key)} rowClass={classNames?.valueRow} checkboxClassNames={classNames?.checkbox}/>))}
        </div>
      </Popover>
      {toolbarExtra}
    </div>) : null;
    const renderHeadCell = (column: TableColumn<T>, ci: number): TableHeadCell => {
        const isSelection = selectable && ci === 0;
        const sorted = sort?.key === column.key;
        const filterable = !isSelection && column.filterable !== false;
        const SortIcon = !sorted
            ? ArrowUpDown
            : sort!.direction === "asc"
                ? ArrowUp
                : ArrowDown;
        const draggable = columnDrag && !isSelection && orderedColumns.length > 1;
        const draggedOver = dragOverKey === column.key;
        const grabbed = grabbedKey === column.key;
        const clickSortable = Boolean(column.sortable) && !filterable;
        const thProps: TableHeadAttrs = {};
        if (draggable) {
            thProps.draggable = true;
            thProps.onDragStart = (event: React.DragEvent<HTMLTableCellElement>) => {
                dragKeyRef.current = column.key;
                event.dataTransfer.effectAllowed = "move";
                event.dataTransfer.setData("text/plain", column.key);
            };
            thProps.onDragOver = (event: React.DragEvent<HTMLTableCellElement>) => {
                if (!dragKeyRef.current || dragKeyRef.current === column.key)
                    return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                if (!draggedOver)
                    setDragOverKey(column.key);
            };
            thProps.onDrop = (event: React.DragEvent<HTMLTableCellElement>) => {
                event.preventDefault();
                const from = dragKeyRef.current;
                if (from)
                    moveColumn(from, column.key);
                clearDrag();
            };
            thProps.onDragEnd = clearDrag;
        }
        if (clickSortable)
            thProps["data-sortable"] = true;
        if (sorted)
            thProps["data-sorted"] = true;
        if (filterable)
            thProps["data-filterable"] = true;
        if (filterable && filters$.some((rule) => rule.field === column.key))
            thProps["data-filtered"] = true;
        if (draggedOver)
            thProps["data-drag-over"] = true;
        if (sorted)
            thProps["aria-sort"] = sort!.direction === "asc" ? "ascending" : "descending";
        if (clickSortable)
            thProps.onClick = (event: React.MouseEvent<HTMLTableCellElement>) => handleHeaderClick(event, column);
        const content = (<>
          <span data-head-label="" className={classNames?.headLabel}>{column.header ?? column.key}</span>
          {clickSortable && (<SortIcon aria-hidden className={classNames?.sortIcon} data-active={sorted || undefined}/>)}
          {draggable && (<button type="button" aria-label={dragHandleLabel} aria-pressed={grabbed} data-grabbed={grabbed || undefined} className={classNames?.dragHandle} onClick={(event) => event.stopPropagation()} onKeyDown={(event) => handleGrabKeyDown(event, column.key)}>
              <GripVertical aria-hidden/>
            </button>)}
          {filterable && (<ColumnFilterMenu column={column} rows={data} filters={filters$} onFiltersChange={notifyFilters} sort={sort} onSortChange={notifySort} allowCustomSort={remoteSort ? column.customSort === true : column.customSort !== false} texts={resolvedTexts} classNames={classNames}/>)}
        </>);
        return { content, props: thProps };
    };
    return (<TableGrid rootProps={props} rows={rows} columns={allColumns} caption={caption} empty={empty} loading={loading} zebra={zebra} virtual={virtual} rowHeight={rowHeight} headExtra={headExtra} selectable={selectable} selectedSet={selectedSet} keyOf={keyOf} rowLabel={rowLabel} onRowClick={handleRowClick} onToggleRow={toggleRow} toolbar={toolbarNode} collapsed={collapsed} frameRef={frameRef} classNames={classNames} className={className} styles={styles} renderHeadCell={renderHeadCell}/>);
}
