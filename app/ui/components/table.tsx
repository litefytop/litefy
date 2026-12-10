"use client";
import * as React from "react";
import { Minus } from "./icons";
import { Checkbox, type CheckboxClassNames } from "./checkbox";
import type { MultiComboboxClassNames } from "./multi-combobox";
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
    /* 文字列筛选的远程候选（用户定 2026-12-10）：给了就走检索分页，不给就用 options / 数据去重值 */
    filterFetcher?: TableFilterFetcher;
    customSort?: boolean;
}
export interface TableTexts {
    filterColumnLabel: string;
    clearColumnText: string;
    columnsLabel: string;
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
    cellCollapse?: string;
    filterButton?: string;
    filterPanel?: string;
    panelTabs?: string;
    panelTab?: string;
    panelBody?: string;
    sortGroup?: string;
    sortOption?: string;
    sequenceList?: string;
    sequenceRow?: string;
    panelInput?: string;
    valueSearch?: string;
    valueList?: string;
    valueRow?: string;
    numberList?: string;
    numberRow?: string;
    addCondition?: string;
    conditionRow?: string;
    panelFooter?: string;
    toolbar?: string;
    columnsButton?: string;
    columnsPanel?: string;
    date?: TableControlClassNames<React.ComponentProps<typeof DatePicker>>;
    multiCombobox?: MultiComboboxClassNames;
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
    rowHeight?: number;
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
/* `DatePicker` 只作 `date` 控制槽的类型引用（仅重建的数据表格消费），运行时零依赖 */
import type { DatePicker } from "./date-picker";
export const SELECTION_KEY = "__selection";
const EMPTY_KEY_SET: Set<string> = /* @__PURE__ */ new Set();
const DEFAULT_ROW_HEIGHT = 45;
export const MIN_COLUMN_WIDTH = 64;
export const SELECTION_COLUMN_WIDTH = 44;
export const INTERACTIVE_ROW_SELECTOR = "button, a, input, select, textarea, label, [role='button'], [data-no-row-select]";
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
export function ValueRow({ text, checked, onToggle, rowClass, checkboxClassNames }: {
    text: string;
    checked: boolean | "indeterminate";
    onToggle: () => void;
    rowClass?: string;
    checkboxClassNames?: CheckboxClassNames;
}) {
    /* 整行是 Checkbox 的原生 label：值文案入 children，点文案即切换，无需先点指示器；
       选中态由复选框指示器承担，不再叠尾部勾 */
    return (<Checkbox classNames={checkboxClassNames} className={rowClass} checked={checked === true} indicator={checked === "indeterminate" ? <Minus /> : undefined} onCheckedChange={onToggle}>
      <span className="min-w-0 flex-1 truncate">{text}</span>
    </Checkbox>);
}
export interface TableHeadAttrs extends React.ComponentProps<"th"> {
    "data-sortable"?: boolean;
    "data-sorted"?: boolean;
    "data-filterable"?: boolean;
    "data-filtered"?: boolean;
    "data-drag-over"?: boolean;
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
    headExtra?: React.ReactNode;
    selectable: boolean;
    selectedSet: Set<string>;
    keyOf: (row: T, index: number) => string;
    rowLabel: string;
    onRowClick?: (event: React.MouseEvent<HTMLTableRowElement>, key: string) => void;
    onToggleRow?: (key: string) => void;
    toolbar?: React.ReactNode;
    collapsed: boolean;
    frameRef?: React.Ref<HTMLDivElement>;
    classNames?: TableClassNames;
    className?: string;
    styles?: TableProps<T>["styles"];
    rootProps: Omit<React.ComponentProps<"div">, "className" | "ref">;
    renderHeadCell: (column: TableColumn<T>, index: number) => TableHeadCell;
}
export function TableGrid<T extends object>({ rows, columns, caption, empty, loading, zebra, virtual, rowHeight, headExtra, selectable, selectedSet, keyOf, rowLabel, onRowClick, onToggleRow, toolbar, collapsed, frameRef, classNames, className, styles, rootProps, renderHeadCell }: TableGridProps<T>) {
    const virtualizer = useVirtualScroll({ itemCount: virtual ? rows.length : 0, itemHeight: rowHeight, visibleCount: 10, overscan: 8 });
    const startIndex = virtual ? (virtualizer.visibleItems.at(0)?.index ?? 0) : 0;
    const endIndex = virtual ? ((virtualizer.visibleItems.at(-1)?.index ?? -1) + 1) : rows.length;
    const visibleRows = rows.slice(startIndex, endIndex);
    const headRowRef = React.useRef<HTMLTableRowElement>(null);
    const bodyNodeRef = React.useRef<HTMLDivElement>(null);
    const [floors, setFloors] = React.useState<Record<string, number>>({});
    const [avail, setAvail] = React.useState(0);
    const columnSignature = columns.map((column) => column.key).join("|");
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
                const children = content ? Array.from(content.children) : [];
                let inline = label ? label.scrollWidth : Math.max(0, th.clientWidth - padInline);
                for (const child of children) {
                    if (child !== label)
                        inline += (child as HTMLElement).offsetWidth;
                }
                inline += gap * Math.max(0, children.length - 1);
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
        for (const column of columns) {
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
    }, [columns, floors, avail, selectable]);
    const totalWidth = `${widths.total}px`;
    const captionId = React.useId();
    const hasCaption = caption !== null && caption !== undefined;
    const colGroup = (<colgroup>
      {columns.map((column, index) => (<col key={column.key} className={classNames?.col} style={{ width: `${widths.list[index]}px` }}/>))}
    </colgroup>);
    return (<TableRoot {...rootProps} className={className} style={{ ...styles?.wrapper }}>
      {hasCaption && <div id={captionId} className={classNames?.caption}>{caption}</div>}
      {toolbar}
      <div ref={frameRef} className={classNames?.frame} data-collapsed={collapsed || undefined}>
        <TableHead className={classNames?.head} style={{ minWidth: totalWidth }}>
          <TableBase className={classNames?.table} style={{ ...styles?.table, width: totalWidth }} aria-labelledby={hasCaption ? captionId : undefined}>
            {colGroup}
            <thead>
              <tr ref={headRowRef} className={classNames?.headRow}>
                {columns.map((column, ci) => {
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
        <TableBody className={classNames?.body} style={{ minWidth: totalWidth }} ref={bodyNodeRef} {...(virtual ? { onScroll: virtualizer.containerProps.onScroll } : {})}>
          <TableBase className={classNames?.table} style={{ ...styles?.table, width: totalWidth }} aria-labelledby={hasCaption ? captionId : undefined}>
              {colGroup}
              <tbody>
                {rows.length === 0 ? (<tr>
                    <td colSpan={columns.length} className={classNames?.empty}>
                      {empty ?? (loading ? "Loading..." : "No data")}
                    </td>
                  </tr>) : (<>
                    {virtual && startIndex > 0 ? (<tr aria-hidden="true" style={{ height: startIndex * rowHeight }}>
                        <td aria-label="placeholder" colSpan={columns.length}/>
                      </tr>) : null}
                    {visibleRows.map((row, ri) => {
            const i = startIndex + ri;
            return (<tr key={keyOf(row, i)} className={classNames?.row} data-selectable={selectable || undefined} data-zebra={zebra && i % 2 === 1 ? "odd" : undefined} onClick={selectable && onRowClick ? (event) => onRowClick(event, keyOf(row, i)) : undefined}>
                    {columns.map((column) => {
                const isSelection = selectable && column.key === SELECTION_KEY;
                const value = column.render ? column.render(row) : String(row[column.key] ?? "");
                return (<td key={column.key} data-align={column.align ?? "left"} data-label={isSelection || typeof column.header !== "string" ? undefined : column.header} data-selection-cell={isSelection || undefined} className={[column.className, classNames?.cell].filter(Boolean).join(" ")}>
                        {isSelection ? (<Checkbox classNames={classNames?.checkbox} aria-label={rowLabel} checked={selectedSet.has(keyOf(row, i))} onCheckedChange={() => onToggleRow?.(keyOf(row, i))}/>) : column.collapse ? (<CollapseCell className={classNames?.cellCollapse} content={value} title={typeof value === "string" ? value : undefined}/>) : value}
                      </td>);
            })}
                  </tr>);
        })}
                    {virtual && endIndex < rows.length ? (<tr aria-hidden="true" style={{ height: (rows.length - endIndex) * rowHeight }}>
                        <td aria-label="placeholder" colSpan={columns.length}/>
                      </tr>) : null}
                  </>)}
              </tbody>
            </TableBase>
        </TableBody>
      </div>
    </TableRoot>);
}
export function Table<T extends object>({ data, columns, caption, empty, headExtra, rowKey, loading, zebra = false, virtual = false, rowHeight = DEFAULT_ROW_HEIGHT, className, classNames, styles, ...props }: TableProps<T>) {
    const keyOf = (row: T, index: number) => rowKey ? rowKey(row) : String(index);
    return (<TableGrid rootProps={props} rows={data} columns={columns} caption={caption} empty={empty} loading={loading} zebra={zebra} virtual={virtual} rowHeight={rowHeight} headExtra={headExtra} selectable={false} selectedSet={EMPTY_KEY_SET} keyOf={keyOf} rowLabel="Select this row" collapsed={false} classNames={classNames} className={className} styles={styles} renderHeadCell={(column) => ({ content: (<span data-head-label="" className={classNames?.headLabel}>{column.header ?? column.key}</span>) })}/>);
}