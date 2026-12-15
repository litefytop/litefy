"use client";
import * as React from "react";
import { ArrowDownIcon } from "../icons/icon-arrow-down";
import { ArrowUpIcon } from "../icons/icon-arrow-up";
import { ArrowUpDownIcon } from "../icons/icon-arrow-up-down";
import { GripVerticalIcon } from "../icons/icon-grip-vertical";
import { ListFilterIcon } from "../icons/icon-list-filter";
import { ButtonRoot } from "./button";
import { Popover } from "./popover";
import { applyFilters, type FilterRule } from "../utils/filter-query";
import { useDrag } from "../utils/use-drag";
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

/* 数据表格（用户定 2026-12-10 重建，筛选方案 A 定稿；2026-12-11 筛面板拆成独立条目；
   2026-12-12 列顺序落地）：
   两行表头制——第一行列标题（单行截断），第二行固定「排序 + 筛选」两枚 icon 钮，按钮定宽、标题截断。
   排序按列分形态：非枚举列（无 options）循环 升 → 降 → 无；枚举列开排序面板，
   正序 / 倒序快捷 + 拖动自定义顺序。列显隐与列顺序同挂工具栏「View」面板，
   拖柄走 useDrag 指针内核（触屏可用），外加 ArrowUp / ArrowDown 键盘路径；toolbarExtra 挂在表上方工具栏。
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
    columnOrder?: string[];
    defaultColumnOrder?: string[];
    onColumnOrderChange?: (keys: string[]) => void;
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


const moveItem = <T,>(items: T[], from: number, to: number): T[] => {
    const next = items.slice();
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    return next;
};

const SCROLL_EDGE = 24;

/* 插入线：拖动行自身的前后槽不画线（拖回原位视同无操作） */
const dropMark = (draggingIndex: number | null, dropIndex: number | null, index: number): "before" | "after" | undefined => {
    if (draggingIndex === null || dropIndex === null)
        return undefined;
    if (dropIndex === index && dropIndex !== draggingIndex)
        return "before";
    if (dropIndex === index + 1 && dropIndex !== draggingIndex + 1)
        return "after";
    return undefined;
};

/* 行拖拽内核（列顺序与枚举序列共用）：指针起拖、插入位提示、松手提交。
   HTML5 拖放在触屏不派发 dragstart，这里统一走 useDrag 的指针捕获；
   只有拖柄设 touch-action: none（皮肤），行体不拦滚动。 */
function useRowDrag(length: number, onMove: (from: number, to: number) => void) {
    const rowRefs = React.useRef<Array<HTMLElement | null>>([]);
    const onMoveRef = React.useRef(onMove);
    React.useEffect(() => {
        onMoveRef.current = onMove;
    });
    const fromRef = React.useRef<number | null>(null);
    const dropRef = React.useRef<number | null>(null);
    const yRef = React.useRef(0);
    const canceledRef = React.useRef(false);
    const frameRef = React.useRef(0);
    const scrollRef = React.useRef<HTMLElement | null>(null);
    const keyRef = React.useRef<((event: KeyboardEvent) => void) | null>(null);
    const [draggingIndex, setDraggingIndex] = React.useState<number | null>(null);
    const [dropIndex, setDropIndex] = React.useState<number | null>(null);

    const measure = React.useCallback(() => {
        const y = yRef.current;
        let slot = length;
        for (let index = 0; index < length; index += 1) {
            const row = rowRefs.current[index];
            if (!row)
                continue;
            const rect = row.getBoundingClientRect();
            if (y < rect.top + rect.height / 2) {
                slot = index;
                break;
            }
        }
        dropRef.current = slot;
        setDropIndex(slot);
    }, [length]);

    const stop = React.useCallback(() => {
        if (frameRef.current)
            cancelAnimationFrame(frameRef.current);
        frameRef.current = 0;
        scrollRef.current = null;
        if (keyRef.current) {
            document.removeEventListener("keydown", keyRef.current);
            keyRef.current = null;
        }
    }, []);

    /* 指针停在上/下边缘时按帧滚面板，滚动后行位置变了要重算插入位 */
    const tick = React.useCallback(function frame() {
        const scroller = scrollRef.current;
        if (!scroller) {
            frameRef.current = 0;
            return;
        }
        const rect = scroller.getBoundingClientRect();
        if (yRef.current < rect.top + SCROLL_EDGE)
            scroller.scrollBy(0, -6);
        else if (yRef.current > rect.bottom - SCROLL_EDGE)
            scroller.scrollBy(0, 6);
        measure();
        frameRef.current = requestAnimationFrame(frame);
    }, [measure]);

    React.useEffect(() => stop, [stop]);

    const drag = useDrag({
        onDragStart: (event) => {
            const handle = event.currentTarget as HTMLElement;
            const row = handle.closest<HTMLElement>("[data-sortable-row]");
            const index = row ? Number(row.dataset.index) : NaN;
            if (!Number.isInteger(index))
                return;
            fromRef.current = index;
            dropRef.current = index;
            yRef.current = event.clientY;
            canceledRef.current = false;
            setDraggingIndex(index);
            setDropIndex(index);
            scrollRef.current = handle.closest<HTMLElement>("[data-sortable-scroll]") ?? handle.closest<HTMLElement>("[role='dialog']");
            if (scrollRef.current)
                frameRef.current = requestAnimationFrame(tick);
            const onKey = (keyEvent: KeyboardEvent) => {
                if (keyEvent.key !== "Escape")
                    return;
                canceledRef.current = true;
                setDraggingIndex(null);
                setDropIndex(null);
                stop();
            };
            keyRef.current = onKey;
            document.addEventListener("keydown", onKey);
        },
        onDragMove: (info) => {
            yRef.current = info.clientY;
            measure();
        },
        onDragEnd: () => {
            const from = fromRef.current;
            const slot = dropRef.current;
            stop();
            fromRef.current = null;
            dropRef.current = null;
            setDraggingIndex(null);
            setDropIndex(null);
            if (from === null || slot === null || canceledRef.current)
                return;
            const to = slot > from ? slot - 1 : slot;
            if (to !== from)
                onMoveRef.current(from, to);
        },
    });

    const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>, index: number) => {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown")
            return;
        event.preventDefault();
        const to = index + (event.key === "ArrowUp" ? -1 : 1);
        if (to < 0 || to >= length)
            return;
        onMoveRef.current(index, to);
    };

    const setRowRef = (index: number) => (node: HTMLElement | null) => {
        rowRefs.current[index] = node;
    };

    return { draggingIndex, dropIndex, handlePointerDown: drag.handlePointerDown, handleKeyDown, setRowRef };
}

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
    const openPanel = (next: boolean) => {
        setOpen(next);
        if (next)
            setOrder(sequence && sequence.length > 0 ? [...sequence] : natural);
    };
    const commit = (from: number, to: number) => {
        const next = moveItem(order, from, to);
        setOrder(next);
        onSort({ key: field, direction: "asc", sequence: next });
    };
    const drag = useRowDrag(order.length, commit);
    return (<Popover
      open={open}
      onOpenChange={openPanel}
      alignX="start"
      data-variant="text"
      aria-label={`Sort ${header}`}
      trigger={<ArrowUpDownIcon aria-hidden />}
      classNames={{ trigger: classNames?.filterButton, content: classNames?.filterPanel }}
    >
      <div className={classNames?.sortGroup}>
        <ButtonRoot type="button" data-variant="text" aria-label={texts.sortAscendingText} className={classNames?.filterButton} onClick={() => {
            onSort({ key: field, direction: "asc" });
            setOpen(false);
        }}>
          <ArrowUpIcon aria-hidden />
        </ButtonRoot>
        <ButtonRoot type="button" data-variant="text" aria-label={texts.sortDescendingText} className={classNames?.filterButton} onClick={() => {
            onSort({ key: field, direction: "desc" });
            setOpen(false);
        }}>
          <ArrowDownIcon aria-hidden />
        </ButtonRoot>
      </div>
      <div className={classNames?.sequenceList} data-sortable-scroll="">
        {order.map((value, index) => (<div
          key={value}
          data-sortable-row=""
          data-index={index}
          data-dragging={drag.draggingIndex === index || undefined}
          data-drop={dropMark(drag.draggingIndex, drag.dropIndex, index)}
          ref={drag.setRowRef(index)}
          className={classNames?.sequenceRow}
        >
          <button
            type="button"
            data-drag-handle=""
            aria-label={`${value}, ${texts.sequenceHandleText}`}
            className={classNames?.dragHandle}
            onPointerDown={drag.handlePointerDown}
            onKeyDown={(event) => drag.handleKeyDown(event, index)}
          >
            <GripVerticalIcon aria-hidden />
          </button>
          <span className="min-w-0 flex-1 truncate">{value}</span>
        </div>))}
      </div>
    </Popover>);
}

function ColumnsMenu({ columns, visible, onChange, onOrderChange, texts, classNames }: {
    columns: Array<{ key: string; header?: React.ReactNode }>;
    visible: string[];
    onChange: (next: string[]) => void;
    onOrderChange: (next: string[]) => void;
    texts: TableTexts;
    classNames?: TableClassNames;
}) {
    const [open, setOpen] = React.useState(false);
    const drag = useRowDrag(columns.length, (from, to) => onOrderChange(moveItem(columns.map((column) => column.key), from, to)));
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
        <ListFilterIcon aria-hidden />
        {texts.columnsLabel}
      </>}
      classNames={{ trigger: classNames?.columnsButton, content: classNames?.columnsPanel }}
    >
      <div role="group" aria-label="Visible columns">
        {columns.map((column, index) => {
            const label = typeof column.header === "string" ? column.header : column.key;
            return (<div
              key={column.key}
              data-sortable-row=""
              data-index={index}
              data-dragging={drag.draggingIndex === index || undefined}
              data-drop={dropMark(drag.draggingIndex, drag.dropIndex, index)}
              ref={drag.setRowRef(index)}
              className={classNames?.columnsRow}
            >
              <button
                type="button"
                data-drag-handle=""
                aria-label={`${label}, ${texts.sequenceHandleText}`}
                className={classNames?.dragHandle}
                onPointerDown={drag.handlePointerDown}
                onKeyDown={(event) => drag.handleKeyDown(event, index)}
              >
                <GripVerticalIcon aria-hidden />
              </button>
              <ValueRow
                text={label}
                checked={visible.includes(column.key)}
                onToggle={() => toggle(column.key)}
                rowClass={classNames?.columnsRowLabel}
                checkboxClassNames={classNames?.checkbox}
              />
            </div>);
        })}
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
    columnOrder: orderProp,
    defaultColumnOrder,
    onColumnOrderChange,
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

    const [internalOrder, setInternalOrder] = React.useState<string[] | null>(defaultColumnOrder ?? null);
    const order = orderProp ?? internalOrder ?? allKeys;
    const notifyOrder = (next: string[]) => {
        if (orderProp === undefined)
            setInternalOrder(next);
        onColumnOrderChange?.(next);
    };
    /* 顺序按 key 解析：不存在的 key 忽略，未列出的列按 columns 原序补尾 */
    const orderedColumns = React.useMemo(() => {
        const byKey = new Map<string, TableColumn<T>>(columns.map((column) => [column.key, column]));
        const seen = new Set<string>();
        const result: TableColumn<T>[] = [];
        for (const key of order) {
            const column = byKey.get(key);
            if (!column || seen.has(key))
                continue;
            seen.add(key);
            result.push(column);
        }
        for (const column of columns) {
            if (!seen.has(column.key))
                result.push(column);
        }
        return result;
    }, [columns, order]);

    const shownColumns = orderedColumns.filter((column) => visible.includes(column.key));
    const visibleColumns$ = shownColumns.length > 0 ? shownColumns : orderedColumns;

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
                        ? sort?.direction === "desc" ? <ArrowDownIcon aria-hidden /> : <ArrowUpIcon aria-hidden />
                        : <ArrowUpDownIcon aria-hidden />}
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
              columns={orderedColumns}
              visible={visibleColumns$.map((column) => column.key)}
              onChange={notifyVisible}
              onOrderChange={notifyOrder}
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
