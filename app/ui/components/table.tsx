"use client";
import * as React from "react";
import { MinusIcon } from "../icons/icon-minus";
import { Checkbox, type CheckboxClassNames } from "./checkbox";
import { Ellipsis, type EllipsisClassNames } from "./ellipsis";
import { useVirtualScroll } from "../utils/use-virtual-scroll";

export type SortDirection = "asc" | "desc";
export type SortState<T> = {
    key: keyof T & string;
    direction: SortDirection;
    sequence?: string[];
} | null;
export type TableFilterType = "text" | "enum" | "number" | "date";
export interface TableFilterFetcherParams {
    keyword: string;
    page: number;
    size: number;
}
export type TableFilterFetcher = (params: TableFilterFetcherParams) => Promise<{
    list: string[];
    total: number;
}>;
export interface TableColumn<T> {
    key: keyof T & string;
    header?: React.ReactNode;
    render?: (row: T) => React.ReactNode;
    sortable?: boolean;
    compare?: (a: T, b: T) => number;
    align?: "left" | "right" | "center";
    className?: string;
    span?: number;
    width?: number;
    minWidth?: number;
    maxWidth?: number;
    collapse?: boolean;
    filterable?: boolean;
    filterType?: TableFilterType;
    options?: string[];
    filterFetcher?: TableFilterFetcher;
    customSort?: boolean;
}
export interface TableTexts {
    filterColumnLabel: string;
    clearColumnText: string;
    sortTabText: string;
    filterTabText: string;
    sortAscendingText: string;
    sortDescendingText: string;
    customOrderText: string;
    sequenceHandleText: string;
    searchValuesText: string;
    selectAllValuesText: string;
    selectedValuesText: string;
    clearSelectedText: string;
    removeValueText: string;
    greaterThanText: string;
    greaterThanOrEqualText: string;
    lessThanText: string;
    lessThanOrEqualText: string;
    addConditionText: string;
    removeConditionText: string;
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
    headContent?: string;
    headRow?: string;
    headCell?: string;
    headLabel?: string;
    headActions?: string;
    sortIcon?: string;
    dragHandle?: string;
    body?: string;
    row?: string;
    cell?: string;
    empty?: string;
    checkbox?: CheckboxClassNames;
    selection?: string;
    ellipsis?: EllipsisClassNames;
    filterButton?: string;
    filterPanel?: string;
    panelTabs?: string;
    panelTab?: string;
    panelBody?: string;
    sortGroup?: string;
    sortButton?: string;
    sortOption?: string;
    sequenceList?: string;
    sequenceRow?: string;
    valueRow?: string;
}
export interface TableProps<T> extends Omit<React.ComponentProps<"div">, "className" | "ref"> {
    data: T[];
    columns: TableColumn<T>[];
    caption?: React.ReactNode;
    empty?: React.ReactNode;
    headExtra?: React.ReactNode;
    rowKey?: (row: T) => string;
    loading?: boolean;
    zebra?: boolean;
    virtual?: boolean;
    selectable?: boolean;
    selectedKeys?: string[];
    defaultSelectedKeys?: string[];
    onSelectionChange?: (keys: string[]) => void;
    rowHeight?: number;
    bodyHeight?: number;
    className?: string;
    classNames?: TableClassNames;
    styles?: {
        wrapper?: React.CSSProperties;
        table?: React.CSSProperties;
    };
}
export interface SelectionCheckboxProps extends Omit<React.ComponentProps<"input">, "type" | "className" | "checked" | "onChange"> {
    className?: string;
    checked: boolean;
    indeterminate?: boolean;
    onCheckedChange: (checked: boolean) => void;
}
export function SelectionCheckbox({ className, checked, indeterminate = false, onCheckedChange, onKeyDown, ...props }: SelectionCheckboxProps) {
    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useEffect(() => {
        if (inputRef.current)
            inputRef.current.indeterminate = indeterminate;
    }, [indeterminate]);
    return (<input {...props} ref={inputRef} type="checkbox" className={className} checked={checked} onChange={(event) => onCheckedChange(event.target.checked)} onKeyDown={(event) => {
            if (event.key === "Enter") {
                event.preventDefault();
                event.currentTarget.click();
            }
            onKeyDown?.(event);
        }}/>);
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
export const SELECTION_KEY = "__selection";
const EMPTY_SELECTION_SET: ReadonlySet<string> = /* @__PURE__ */ new Set();
const EMPTY_KEYS: readonly string[] = [];
// 虚拟滚动行距（px）：占位行与可视行数都按它计算，皮肤单元格高度必须与它保持一致（skins/table.tsx 的 h-[45px]），
// 改行高两处同步；表格行高一律用固定值，不准用令牌高度，否则跨方案/密度漂移会让滚动错位。
const DEFAULT_ROW_HEIGHT = 45;
export const MIN_COLUMN_WIDTH = 64;
export const SELECTION_COLUMN_WIDTH = 44;
export const INTERACTIVE_ROW_SELECTOR = "button, a, input, select, textarea, label, [role='button'], [data-no-row-select]";
export function ValueRow({ text, checked, onToggle, rowClass, checkboxClassNames }: {
    text: string;
    checked: boolean | "indeterminate";
    onToggle: () => void;
    rowClass?: string;
    checkboxClassNames?: CheckboxClassNames;
}) {
    return (<Checkbox classNames={checkboxClassNames} className={rowClass} checked={checked === true} indicator={checked === "indeterminate" ? <MinusIcon /> : undefined} onCheckedChange={onToggle}>
      <span className="min-w-0 flex-1 truncate">{text}</span>
    </Checkbox>);
}
export interface TableHeadAttrs extends React.ComponentProps<"th"> {
    "data-sortable"?: boolean;
    "data-sorted"?: boolean;
    "data-filterable"?: boolean;
    "data-filtered"?: boolean;
}
export interface TableHeadCell {
    content: React.ReactNode;
    props?: TableHeadAttrs;
}
interface TableGridProps<T> {
    rows: T[];
    columns: TableColumn<T>[];
    caption?: React.ReactNode;
    empty?: React.ReactNode;
    loading?: boolean;
    zebra: boolean;
    virtual: boolean;
    rowHeight: number;
    bodyHeight?: number;
    headExtra?: React.ReactNode;
    selectable: boolean;
    selectedKeys?: string[];
    defaultSelectedKeys?: string[];
    onSelectionChange?: (keys: string[]) => void;
    keyOf: (row: T, index: number) => string;
    collapsed: boolean;
    frameRef?: React.Ref<HTMLDivElement>;
    classNames?: TableClassNames;
    className?: string;
    styles?: TableProps<T>["styles"];
    rootProps: Omit<React.ComponentProps<"div">, "className" | "ref">;
    renderHeadCell: (column: TableColumn<T>, index: number) => TableHeadCell;
}
export function TableGrid<T extends object>({ rows, columns, caption, empty, loading, zebra, virtual, rowHeight, bodyHeight, headExtra, selectable, selectedKeys, defaultSelectedKeys, onSelectionChange, keyOf, collapsed, frameRef, classNames, className, styles, rootProps, renderHeadCell }: TableGridProps<T>) {
    const selectionColumn = React.useMemo<TableColumn<T>>(() => ({ key: SELECTION_KEY as keyof T & string, header: "", align: "center" }), []);
    const gridColumns = React.useMemo(() => (selectable && !columns.some((column) => column.key === SELECTION_KEY) ? [selectionColumn, ...columns] : columns), [columns, selectable, selectionColumn]);
    const [internalSelected, setInternalSelected] = React.useState<string[]>(() => defaultSelectedKeys ?? []);
    const selectionControlled = selectedKeys !== undefined;
    const selectedList = selectionControlled ? selectedKeys : internalSelected;
    const selectedSet = React.useMemo(() => (selectable ? new Set(selectedList) : EMPTY_SELECTION_SET), [selectable, selectedList]);
    const rowKeys = selectable ? rows.map((row, index) => keyOf(row, index)) : EMPTY_KEYS;
    const allSelected = rowKeys.length > 0 && rowKeys.every((key) => selectedSet.has(key));
    const someSelected = rowKeys.some((key) => selectedSet.has(key));
    const notifySelection = (next: string[]) => {
        if (!selectionControlled)
            setInternalSelected(next);
        onSelectionChange?.(next);
    };
    const toggleRow = (key: string) => {
        notifySelection(selectedSet.has(key) ? selectedList.filter((item) => item !== key) : [...selectedList, key]);
    };
    const toggleAll = () => {
        if (allSelected) {
            const current = new Set(rowKeys);
            notifySelection(selectedList.filter((key) => !current.has(key)));
            return;
        }
        notifySelection([...selectedList, ...rowKeys.filter((key) => !selectedSet.has(key))]);
    };
    const visibleCount = bodyHeight !== undefined ? Math.max(1, Math.ceil(bodyHeight / rowHeight)) : 10;
    const virtualizer = useVirtualScroll({ itemCount: virtual ? rows.length : 0, itemHeight: rowHeight, visibleCount, overscan: 8 });
    const startIndex = virtual ? (virtualizer.visibleItems.at(0)?.index ?? 0) : 0;
    const endIndex = virtual ? ((virtualizer.visibleItems.at(-1)?.index ?? -1) + 1) : rows.length;
    const visibleRows = rows.slice(startIndex, endIndex);
    const headRowRef = React.useRef<HTMLTableRowElement>(null);
    const bodyNodeRef = React.useRef<HTMLDivElement>(null);
    const [floors, setFloors] = React.useState<Record<string, number>>({});
    const [avail, setAvail] = React.useState(0);
    const columnSignature = gridColumns.map((column) => column.key).join("|");
    React.useLayoutEffect(() => {
        const node = bodyNodeRef.current;
        if (!node)
            return;
        const measure = () => setAvail(node.clientWidth);
        measure();
        const observer = new ResizeObserver(() => measure());
        observer.observe(node);
        return () => observer.disconnect();
    }, []);
    React.useLayoutEffect(() => {
        const row = headRowRef.current;
        if (!row || !columnSignature)
            return;
        const measure = () => {
            const next: Record<string, number> = {};
            for (const th of Array.from(row.querySelectorAll("th"))) {
                const key = th.dataset.col ?? "";
                if (!key)
                    continue;
                const cell = getComputedStyle(th);
                const padInline = (Number.parseFloat(cell.paddingLeft) || 0) + (Number.parseFloat(cell.paddingRight) || 0);
                const content = th.querySelector<HTMLElement>(":scope > [data-head-content]");
                const label = content?.querySelector<HTMLElement>(":scope > [data-head-label]") ?? null;
                const gap = content ? Number.parseFloat(getComputedStyle(content).columnGap) || 0 : 0;
                const children = content ? (Array.from(content.children) as HTMLElement[]) : [];
                const lines: HTMLElement[][] = [];
                let current: HTMLElement[] | undefined;
                for (const child of children) {
                    if (!current || child.dataset.headBreak !== undefined) {
                        current = [];
                        lines.push(current);
                    }
                    current.push(child);
                }
                let inline = label ? 0 : Math.max(0, th.clientWidth - padInline);
                for (const line of lines) {
                    let width = 0;
                    for (const child of line)
                        width += child.scrollWidth;
                    width += gap * Math.max(0, line.length - 1);
                    inline = label ? Math.max(inline, width) : inline + width;
                }
                next[key] = Math.ceil(inline + padInline);
            }
            setFloors((prev) => {
                for (const key of new Set([...Object.keys(prev), ...Object.keys(next)])) {
                    if ((prev[key] ?? 0) !== (next[key] ?? 0))
                        return next;
                }
                return prev;
            });
        };
        measure();
        const observer = new ResizeObserver(() => measure());
        observer.observe(row);
        let alive = true;
        const fonts = document.fonts;
        if (fonts && typeof fonts.ready?.then === "function")
            fonts.ready.then(() => {
                if (alive)
                    measure();
                return undefined;
            });
        return () => {
            alive = false;
            observer.disconnect();
        };
    }, [columnSignature]);
    const widths = React.useMemo(() => {
        const start: number[] = [];
        const limits: number[] = [];
        const weights: number[] = [];
        for (const column of gridColumns) {
            if (selectable && column.key === SELECTION_KEY) {
                start.push(SELECTION_COLUMN_WIDTH);
                limits.push(SELECTION_COLUMN_WIDTH);
                weights.push(0);
                continue;
            }
            const floor = Math.max(MIN_COLUMN_WIDTH, floors[column.key] ?? 0);
            const min = Math.max(floor, column.minWidth ?? 0);
            const max = Math.max(min, column.maxWidth ?? Number.POSITIVE_INFINITY);
            start.push(Math.min(max, Math.max(min, column.width ?? min)));
            limits.push(max);
            weights.push(Math.max(0, column.span ?? 1));
        }
        const list = start.slice();
        const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
        let used = list.reduce((sum, value) => sum + value, 0);
        if (avail > used && totalWeight > 0) {
            const free = avail - used;
            for (let index = 0; index < list.length; index += 1) {
                if (weights[index] <= 0)
                    continue;
                const grant = Math.min(limits[index] - list[index], Math.floor((free * weights[index]) / totalWeight));
                if (grant > 0) {
                    list[index] += grant;
                    used += grant;
                }
            }
            let leftover = avail - used;
            while (leftover > 0) {
                let moved = false;
                for (let index = 0; index < list.length && leftover > 0; index += 1) {
                    if (weights[index] <= 0 || list[index] >= limits[index])
                        continue;
                    list[index] += 1;
                    used += 1;
                    leftover -= 1;
                    moved = true;
                }
                if (!moved)
                    break;
            }
        }
        return { list, total: used };
    }, [gridColumns, floors, avail, selectable]);
    const totalWidth = `${widths.total}px`;
    const captionId = React.useId();
    const hasCaption = caption !== null && caption !== undefined;
    const colGroup = (<colgroup>
      {gridColumns.map((column, index) => (<col key={column.key} className={classNames?.col} style={{ width: `${widths.list[index]}px` }}/>))}
    </colgroup>);
    return (<TableRoot {...rootProps} className={className} style={{ ...styles?.wrapper }}>
      {hasCaption && <div id={captionId} className={classNames?.caption}>{caption}</div>}
      <div ref={frameRef} className={classNames?.frame} data-collapsed={collapsed || undefined}>
        <TableHead className={classNames?.head} style={{ minWidth: totalWidth }}>
          <TableBase className={classNames?.table} style={{ ...styles?.table, width: totalWidth }} aria-labelledby={hasCaption ? captionId : undefined}>
            {colGroup}
            <thead>
              <tr ref={headRowRef} className={classNames?.headRow}>
                {gridColumns.map((column, ci) => {
            if (selectable && column.key === SELECTION_KEY) {
                return (<th key={column.key} scope="col" data-col={column.key} data-align={column.align ?? "left"} className={[column.className, classNames?.headCell].filter(Boolean).join(" ")}>
                    <span data-head-content="" className={classNames?.headContent} data-align={column.align ?? "left"}>
                      <SelectionCheckbox aria-label="Select all rows" className={classNames?.selection} checked={allSelected} indeterminate={someSelected && !allSelected} onCheckedChange={toggleAll}/>
                    </span>
                  </th>);
            }
            const head = renderHeadCell(column, ci);
            return (<th key={column.key} scope="col" data-col={column.key} data-align={column.align ?? "left"} className={[column.className, classNames?.headCell].filter(Boolean).join(" ")} {...head.props}>
                    <span data-head-content="" className={classNames?.headContent} data-align={column.align ?? "left"}>{head.content}</span>
                  </th>);
        })}
              </tr>
              {headExtra}
            </thead>
          </TableBase>
        </TableHead>
        <TableBody className={classNames?.body} style={{ minWidth: totalWidth, ...(bodyHeight !== undefined ? { maxHeight: bodyHeight } : {}) }} ref={bodyNodeRef} {...(virtual ? { onScroll: virtualizer.containerProps.onScroll } : {})}>
          <TableBase className={classNames?.table} style={{ ...styles?.table, width: totalWidth }} aria-labelledby={hasCaption ? captionId : undefined}>
              {colGroup}
              <tbody>
                {rows.length === 0 ? (<tr>
                    <td colSpan={gridColumns.length} className={classNames?.empty}>
                      {empty ?? (loading ? "Loading..." : "No data")}
                    </td>
                  </tr>) : (<>
                    {virtual && startIndex > 0 ? (<tr aria-hidden="true" style={{ height: startIndex * rowHeight }}>
                        <td aria-label="placeholder" colSpan={gridColumns.length}/>
                      </tr>) : null}
                    {visibleRows.map((row, ri) => {
            const i = startIndex + ri;
            const rowKey = keyOf(row, i);
            return (<tr key={rowKey} className={classNames?.row} data-selectable={selectable || undefined} data-selected={selectable && selectedSet.has(rowKey) || undefined} data-zebra={zebra && i % 2 === 1 ? "odd" : undefined} onClick={selectable ? (event) => {
                    if ((event.target as HTMLElement).closest(INTERACTIVE_ROW_SELECTOR))
                        return;
                    toggleRow(rowKey);
                } : undefined}>
                    {gridColumns.map((column) => {
                const isSelection = selectable && column.key === SELECTION_KEY;
                const value = column.render ? column.render(row) : String(row[column.key] ?? "");
                return (<td key={column.key} data-align={column.align ?? "left"} data-label={isSelection || typeof column.header !== "string" ? undefined : column.header} data-selection-cell={isSelection || undefined} className={[column.className, classNames?.cell].filter(Boolean).join(" ")}>
                        {isSelection ? (<SelectionCheckbox aria-label="Select this row" className={classNames?.selection} checked={selectedSet.has(rowKey)} onCheckedChange={() => toggleRow(rowKey)}/>) : column.collapse ? (<Ellipsis classNames={classNames?.ellipsis}>{value}</Ellipsis>) : value}
                      </td>);
            })}
                  </tr>);
        })}
                    {virtual && endIndex < rows.length ? (<tr aria-hidden="true" style={{ height: (rows.length - endIndex) * rowHeight }}>
                        <td aria-label="placeholder" colSpan={gridColumns.length}/>
                      </tr>) : null}
                  </>)}
              </tbody>
            </TableBase>
        </TableBody>
      </div>
    </TableRoot>);
}
export function Table<T extends object>({ data, columns, caption, empty, headExtra, rowKey, loading, zebra = false, virtual = false, selectable = false, selectedKeys, defaultSelectedKeys, onSelectionChange, rowHeight = DEFAULT_ROW_HEIGHT, bodyHeight, className, classNames, styles, ...props }: TableProps<T>) {
    const keyOf = (row: T, index: number) => rowKey ? rowKey(row) : String(index);
    return (<TableGrid rootProps={props} rows={data} columns={columns} caption={caption} empty={empty} loading={loading} zebra={zebra} virtual={virtual} selectable={selectable} selectedKeys={selectedKeys} defaultSelectedKeys={defaultSelectedKeys} onSelectionChange={onSelectionChange} rowHeight={rowHeight} bodyHeight={bodyHeight} headExtra={headExtra} keyOf={keyOf} collapsed={false} classNames={classNames} className={className} styles={styles} renderHeadCell={(column) => ({ content: (<span data-head-label="" className={classNames?.headLabel}>{column.header ?? column.key}</span>) })}/>);
}
