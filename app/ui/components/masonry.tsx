"use client";
import * as React from "react";
export type MasonryBreakpoint = "sm" | "md" | "lg" | "xl" | "2xl";
export type MasonryColumns = number | ({
    base?: number;
} & Partial<Record<MasonryBreakpoint, number>>);
const BREAKPOINTS: [
    MasonryBreakpoint,
    number
][] = [
    ["sm", 640],
    ["md", 768],
    ["lg", 1024],
    ["xl", 1280],
    ["2xl", 1536],
];
const DEFAULT_COLUMNS: MasonryColumns = { base: 1, sm: 2, lg: 3, xl: 4 };
const GAP = "var(--litefy-masonry-gap, 1rem)";
function resolveColumnCount(columns: MasonryColumns, width: number): number {
    if (typeof columns === "number")
        return Math.max(1, Math.floor(columns));
    let count = columns.base ?? 1;
    for (const [bp, px] of BREAKPOINTS) {
        const at = columns[bp];
        if (width >= px && at !== undefined)
            count = at;
    }
    return Math.max(1, Math.floor(count));
}
type MasonryColumnAssignment = { key: number; items: number[] };
function distribute(count: number, columns: number, heights: number[], gap: number, prevColumns: number[] | null): MasonryColumnAssignment[] {
    const cols: MasonryColumnAssignment[] = Array.from({ length: columns }, (_, key) => ({ key, items: [] }));
    const colHeights = Array.from({ length: columns }, () => 0);
    const heightOf = (i: number) => (heights[i] > 0 ? heights[i] : 1) + gap;
    const freshFrom = prevColumns === null ? 0 : prevColumns.length;
    if (prevColumns !== null) {
        for (let i = 0; i < freshFrom; i++) {
            cols[prevColumns[i]].items.push(i);
            colHeights[prevColumns[i]] += heightOf(i);
        }
    }
    for (let i = freshFrom; i < count; i++) {
        let target = 0;
        for (let c = 1; c < columns; c++) {
            if (colHeights[c] < colHeights[target])
                target = c;
        }
        cols[target].items.push(i);
        colHeights[target] += heightOf(i);
    }
    const spreadAfter = (c: number, dc: number, t: number, dt: number) => {
        let max = -Infinity;
        let min = Infinity;
        for (let x = 0; x < columns; x++) {
            const v = x === c ? colHeights[x] + dc : x === t ? colHeights[x] + dt : colHeights[x];
            if (v > max)
                max = v;
            if (v < min)
                min = v;
        }
        return max - min;
    };
    let bestDiff = spreadAfter(0, 0, 0, 0);
    let bestMove = null;
    for (let c = 0; c < columns; c++) {
        for (const i of cols[c].items) {
            if (i < freshFrom)
                continue;
            const h = heightOf(i);
            for (let t = 0; t < columns; t++) {
                if (t === c)
                    continue;
                const d = spreadAfter(c, -h, t, h);
                if (d < bestDiff) {
                    bestDiff = d;
                    bestMove = { i, from: c, to: t };
                }
            }
        }
    }
    if (bestMove) {
        const { i, from, to } = bestMove;
        cols[from].items.splice(cols[from].items.indexOf(i), 1);
        cols[to].items.push(i);
        colHeights[from] -= heightOf(i);
        colHeights[to] += heightOf(i);
    }
    if (count - freshFrom <= 400) {
        let bestSwap = null;
        for (let c = 0; c < columns; c++) {
            for (const i of cols[c].items) {
                if (i < freshFrom)
                    continue;
                const hi = heightOf(i);
                for (let t = c + 1; t < columns; t++) {
                    for (const j of cols[t].items) {
                        if (j < freshFrom)
                            continue;
                        const hj = heightOf(j);
                        const d = spreadAfter(c, hj - hi, t, hi - hj);
                        if (d < bestDiff) {
                            bestDiff = d;
                            bestSwap = { i, j, c, t };
                        }
                    }
                }
            }
        }
        if (bestSwap) {
            const { i, j, c, t } = bestSwap;
            cols[c].items[cols[c].items.indexOf(i)] = j;
            cols[t].items[cols[t].items.indexOf(j)] = i;
            colHeights[c] += heightOf(j) - heightOf(i);
            colHeights[t] += heightOf(i) - heightOf(j);
        }
    }
    return cols;
}
const MasonryDepthContext = /* @__PURE__ */ React.createContext(0);
let warnedNested = false;
const ROOT_STYLE: React.CSSProperties = {
    display: "flex",
    position: "relative",
    width: "100%",
    minWidth: 0,
    gap: GAP,
};
const COLUMN_STYLE: React.CSSProperties = {
    display: "flex",
    flex: "1 1 0%",
    flexDirection: "column",
    minWidth: 0,
    gap: GAP,
};
const ITEM_STYLE: React.CSSProperties = { minWidth: 0 };
const STATIC_ROOT_STYLE: React.CSSProperties = { width: "100%", minWidth: 0 };
const MEASURE_STYLE: React.CSSProperties = {
    position: "absolute",
    top: 0,
    left: 0,
    height: 0,
    overflow: "hidden",
    visibility: "hidden",
    pointerEvents: "none",
    display: "flex",
    flexDirection: "column",
    gap: GAP,
};
function measureWidth(count: number): React.CSSProperties["width"] {
    return count === 1 ? "100%" : `calc((100% - ${count - 1} * var(--litefy-masonry-gap, 1rem)) / ${count})`;
}
export interface MasonryColumnProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
}
export function MasonryColumn(props: MasonryColumnProps) {
    return <div {...props} style={{ ...COLUMN_STYLE, ...props.style }}/>
}
export interface MasonryItemProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
}
export function MasonryItem(props: MasonryItemProps) {
    return <div {...props} style={{ ...ITEM_STYLE, ...props.style }}/>
}
export interface MasonryProps<T> {
    items: T[];
    renderItem: (item: T, index: number) => React.ReactNode;
    getKey?: (item: T, index: number) => React.Key;
    columns?: MasonryColumns;
    layout?: "balanced" | "static";
    className?: string;
    style?: React.CSSProperties;
    classNames?: {
        column?: string;
        item?: string;
    };
    styles?: {
        column?: React.CSSProperties;
        item?: React.CSSProperties;
    };
}
export function Masonry<T>(props: MasonryProps<T>) {
    const depth = React.useContext(MasonryDepthContext);
    const nested = depth > 0;
    React.useEffect(() => {
        if (process.env.NODE_ENV !== "production" && nested && props.layout !== "static" && !warnedNested) {
            warnedNested = true;
            console.warn("[masonry] Nested Masonry detected — rendering a static CSS columns layout (no height balancing). Only the outermost Masonry measures item heights.");
        }
    }, [nested, props.layout]);
    if (nested || props.layout === "static") {
        return <StaticMasonry {...props}/>;
    }
    return <MeasuredMasonry {...props}/>;
}
function useResolvedColumnCount(columns: MasonryColumns, ref: React.RefObject<HTMLDivElement | null>) {
    const columnsKey = JSON.stringify(columns);
    const parsed = React.useMemo(() => JSON.parse(columnsKey) as MasonryColumns, [columnsKey]);
    const [count, setCount] = React.useState(() => resolveColumnCount(parsed, 0));
    React.useLayoutEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const measure = () => setCount((prev) => {
            const next = resolveColumnCount(parsed, el.clientWidth);
            return prev === next ? prev : next;
        });
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, [parsed, ref]);
    return count;
}
function StaticMasonry<T>({ items, renderItem, getKey, columns = DEFAULT_COLUMNS, className, style, classNames, styles, }: MasonryProps<T>) {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const depth = React.useContext(MasonryDepthContext);
    const count = useResolvedColumnCount(typeof columns === "number" ? { base: columns } : columns, rootRef);
    return (<MasonryDepthContext.Provider value={depth + 1}>
      <div ref={rootRef} className={className} style={{ ...STATIC_ROOT_STYLE, ...style }}>
      <div className={classNames?.column} style={{ columnCount: count, columnGap: GAP, ...styles?.column }}>
        {items.map((item, index) => (<div key={String(getKey?.(item, index) ?? index)} className={classNames?.item} style={{ breakInside: "avoid", marginBottom: GAP, ...ITEM_STYLE, ...styles?.item }}>
            {renderItem(item, index)}
          </div>))}
      </div>
      </div>
    </MasonryDepthContext.Provider>);
}
function MeasuredMasonry<T>({ items, renderItem, getKey, columns = DEFAULT_COLUMNS, className, style, classNames, styles, }: MasonryProps<T>) {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const measureRef = React.useRef<HTMLDivElement>(null);
    const observerRef = React.useRef<ResizeObserver | null>(null);
    const depth = React.useContext(MasonryDepthContext);
    const [rootWidth, setRootWidth] = React.useState(0);
    const [heights, setHeights] = React.useState<number[]>([]);
    const [gapPx, setGapPx] = React.useState(16);
    const [placement, setPlacement] = React.useState<{ itemsKey: string; count: number; columns: number[] } | null>(null);
    const columnsKey = JSON.stringify(columns);
    const parsedColumns = React.useMemo(() => JSON.parse(columnsKey) as MasonryColumns, [columnsKey]);
    const keys = React.useMemo(() => items.map((item, index) => String(getKey?.(item, index) ?? index)), [items, getKey]);
    const itemsKey = keys.join("\u0000") + "\u0000";
    const count = resolveColumnCount(parsedColumns, rootWidth);
    const syncHeights = React.useCallback(() => {
        const layer = measureRef.current;
        if (!layer)
            return;
        const root = containerRef.current;
        if (root) {
            const raw = parseFloat(getComputedStyle(root).rowGap);
            if (Number.isFinite(raw))
                setGapPx((prev) => (prev === raw ? prev : raw));
        }
        const next: number[] = [];
        for (const el of layer.children)
            next.push((el as HTMLElement).offsetHeight);
        setHeights((prev) => (prev.length === next.length && prev.every((h, i) => h === next[i]) ? prev : next));
    }, []);
    const ensureObserver = React.useCallback(() => {
        if (observerRef.current)
            return observerRef.current;
        const observer = new ResizeObserver((entries) => {
            let touched = false;
            for (const entry of entries) {
                const root = containerRef.current;
                if (root && entry.target === root)
                    setRootWidth((prev) => (prev === root.clientWidth ? prev : root.clientWidth));
                else
                    touched = true;
            }
            if (touched)
                syncHeights();
        });
        const root = containerRef.current;
        if (root)
            observer.observe(root);
        observerRef.current = observer;
        return observer;
    }, [syncHeights]);
    const measureItemRef = React.useCallback((el: HTMLDivElement | null) => {
        if (!el)
            return;
        const observer = ensureObserver();
        observer.observe(el);
        return () => observer.unobserve(el);
    }, [ensureObserver]);
    React.useLayoutEffect(() => {
        const root = containerRef.current;
        if (!root)
            return;
        setRootWidth((prev) => (prev === root.clientWidth ? prev : root.clientWidth));
        syncHeights();
        return () => {
            observerRef.current?.disconnect();
            observerRef.current = null;
        };
    }, [syncHeights]);
    const assignment = React.useMemo(() => {
        const prevColumns = placement !== null && placement.count === count && itemsKey.startsWith(placement.itemsKey) ? placement.columns : null;
        return distribute(items.length, count, heights, gapPx, prevColumns);
    }, [items.length, itemsKey, count, heights, gapPx, placement]);
    if (heights.length >= items.length && (placement === null || placement.itemsKey !== itemsKey || placement.count !== count)) {
        const stored: { itemsKey: string; count: number; columns: number[] } = { itemsKey, count, columns: [] };
        for (const { key, items: columnItems } of assignment)
            for (const i of columnItems)
                stored.columns[i] = key;
        setPlacement(stored);
    }
    return (<MasonryDepthContext.Provider value={depth + 1}>
      <div ref={containerRef} className={className} style={{ ...ROOT_STYLE, ...style }}>
        {assignment.map(({ key: columnKey, items: columnItems }) => (<MasonryColumn key={columnKey} className={classNames?.column} style={styles?.column}>
            {columnItems.filter((itemIndex) => itemIndex < heights.length).map((itemIndex) => {
                const key = keys[itemIndex];
                return (<MasonryItem key={key} data-masonry-key={key} data-masonry-index={itemIndex} className={classNames?.item} style={styles?.item}>
                  {renderItem(items[itemIndex], itemIndex)}
                </MasonryItem>);
            })}
          </MasonryColumn>))}
        <div ref={measureRef} inert aria-hidden="true" style={{ ...MEASURE_STYLE, width: measureWidth(count) }}>
          {items.map((item, index) => (<MasonryItem key={keys[index]} ref={measureItemRef} data-masonry-measure-index={index} className={classNames?.item} style={styles?.item}>
              {renderItem(item, index)}
            </MasonryItem>))}
        </div>
      </div>
    </MasonryDepthContext.Provider>);
}
