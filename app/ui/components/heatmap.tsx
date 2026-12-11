"use client";
import * as React from "react";
import { useSameFamilyShades } from "../utils/use-chart-palette";
export interface HeatmapClassNames {
    root?: string;
    svg?: string;
    cell?: string;
    rowLabel?: string;
    columnLabel?: string;
    readout?: string;
}
export interface HeatmapStyles {
    root?: React.CSSProperties;
    svg?: React.CSSProperties;
    rowLabel?: React.CSSProperties;
    columnLabel?: React.CSSProperties;
}
export interface HeatmapProps extends Omit<React.ComponentProps<"div">, "className"> {
    rows: string[];
    columns: string[];
    values: number[][];
    min?: number;
    max?: number;
    levels?: number;
    valueFormatter?: (value: number) => string;
    ariaLabel?: string;
    className?: string;
    classNames?: HeatmapClassNames;
    styles?: HeatmapStyles;
}
const VIEW_WIDTH = 640;
const VIEW_HEIGHT = 360;
export function Heatmap({ rows, columns, values, min, max, levels = 6, valueFormatter, ariaLabel, className, classNames, styles, ...props }: HeatmapProps) {
    const format = valueFormatter ?? ((value: number) => value.toLocaleString());
    const shades = useSameFamilyShades(Math.max(2, levels));
    const finite: number[] = [];
    for (const row of values) {
        for (const value of row) {
            if (Number.isFinite(value))
                finite.push(value);
        }
    }
    const lo = min ?? (finite.length > 0 ? Math.min(...finite) : 0);
    const hi = max ?? (finite.length > 0 ? Math.max(...finite) : 1);
    const span = hi - lo;
    const colorOf = (value: number | undefined): string | undefined => {
        if (value === undefined || !Number.isFinite(value))
            return undefined;
        if (shades.length === 0)
            return undefined;
        if (!(span > 0))
            return shades[Math.floor(shades.length / 2)];
        const ratio = Math.min(Math.max((value - lo) / span, 0), 1);
        return shades[Math.min(shades.length - 1, Math.max(0, Math.round(ratio * (shades.length - 1))))];
    };
    const [hover, setHover] = React.useState<{
        row: number;
        column: number;
    } | null>(null);
    const margin = { left: 88, right: 12, top: 26, bottom: 24 };
    const plotWidth = Math.max(10, VIEW_WIDTH - margin.left - margin.right);
    const plotHeight = Math.max(10, VIEW_HEIGHT - margin.top - margin.bottom);
    const cellWidth = plotWidth / Math.max(1, columns.length);
    const cellHeight = plotHeight / Math.max(1, rows.length);
    const rowBudget = Math.max(1, Math.floor(plotHeight / 28));
    const columnBudget = Math.max(1, Math.floor(plotWidth / 36));
    const rowStep = Math.max(1, Math.ceil(rows.length / rowBudget));
    const columnStep = Math.max(1, Math.ceil(columns.length / columnBudget));
    const cells = rows.map((row, r) => columns.map((column, c) => {
        const value = values[r]?.[c];
        const fill = colorOf(value);
        if (fill === undefined)
            return null;
        const hovered = hover?.row === r && hover.column === c;
        return (<rect key={`${row}-${column}`} x={margin.left + c * cellWidth + 0.5} y={margin.top + r * cellHeight + 0.5} width={Math.max(0.5, cellWidth - 1)} height={Math.max(0.5, cellHeight - 1)} fill={fill} data-value={value} data-hovered={hovered || undefined} className={classNames?.cell} onMouseEnter={() => setHover({ row: r, column: c })} onMouseLeave={() => setHover(null)}/>);
    }));
    const rowLabels = rows.map((row, r) => {
        if (r % rowStep !== 0)
            return null;
        return (<text key={row} x={margin.left - 8} y={margin.top + r * cellHeight + cellHeight / 2} textAnchor="end" dominantBaseline="middle" className={classNames?.rowLabel} style={styles?.rowLabel}>
        {row}
      </text>);
    });
    const columnLabels = columns.map((column, c) => {
        if (c % columnStep !== 0)
            return null;
        return (<text key={column} x={margin.left + c * cellWidth + cellWidth / 2} y={margin.top - 8} textAnchor="middle" className={classNames?.columnLabel} style={styles?.columnLabel}>
        {column}
      </text>);
    });
    const hoveredValue = hover ? values[hover.row]?.[hover.column] : undefined;
    const readout = hover && hoveredValue !== undefined && Number.isFinite(hoveredValue)
        ? `${rows[hover.row]} / ${columns[hover.column]} · ${format(hoveredValue)}`
        : "";
    return (<div className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={styles?.root} {...props}>
      <div className={classNames?.readout}>{readout}</div>
      <svg viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} className={classNames?.svg} style={styles?.svg} role={ariaLabel ? "img" : "presentation"} aria-label={ariaLabel}>
        {cells}
        {rowLabels}
        {columnLabels}
      </svg>
    </div>);
}
