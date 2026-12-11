"use client";
import * as React from "react";
import { bandScale, niceTicks, scaleLinear } from "../utils/chart-kit";
import { useChartPalette } from "../utils/use-chart-palette";
import { ChartLegend, type ChartLegendClassNames } from "./chart-legend";
export interface BarSeries {
    label: string;
    values: number[];
    color?: string;
}
export interface BarClassNames {
    root?: string;
    svg?: string;
    grid?: string;
    axis?: string;
    label?: string;
    bar?: string;
    readout?: string;
    legend?: ChartLegendClassNames;
}
export interface BarStyles {
    root?: React.CSSProperties;
    svg?: React.CSSProperties;
    label?: React.CSSProperties;
    legend?: React.CSSProperties;
}
export interface BarProps extends Omit<React.ComponentProps<"div">, "className"> {
    categories: string[];
    series: BarSeries[];
    orientation?: "vertical" | "horizontal";
    stacked?: boolean;
    height?: number;
    valueFormatter?: (value: number) => string;
    showLegend?: boolean;
    ariaLabel?: string;
    className?: string;
    classNames?: BarClassNames;
    styles?: BarStyles;
}
const VIEW_WIDTH = 640;
const LABEL_FONT_SIZE = 12;
const LABEL_COLUMN_MAX = VIEW_WIDTH * 0.4;
const WIDE_CHAR = /[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/u;
function labelWidth(text: string): number {
    let units = 0;
    for (const char of text) {
        if (WIDE_CHAR.test(char))
            units += 1;
        else if (char === " ")
            units += 0.28;
        else if (char >= "0" && char <= "9")
            units += 0.62;
        else if (char >= "A" && char <= "Z")
            units += 0.68;
        else
            units += 0.55;
    }
    return units * LABEL_FONT_SIZE;
}
export function Bar({ categories, series, orientation = "vertical", stacked = false, height, valueFormatter, showLegend = true, ariaLabel, className, classNames, styles, ...props }: BarProps) {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const palette = useChartPalette({ count: Math.max(1, series.length), defaultMode: "mono", probeParentRef: rootRef });
    const [hover, setHover] = React.useState<number | null>(null);
    const [legendHover, setLegendHover] = React.useState<number | null>(null);
    const [hidden, setHidden] = React.useState<ReadonlySet<number>>(() => new Set());
    const format = valueFormatter ?? ((value: number) => value.toLocaleString());
    const horizontal = orientation === "horizontal";
    const viewHeight = height ?? (horizontal ? Math.max(180, categories.length * 36 + 32) : 240);
    const labelColumn = Math.min(LABEL_COLUMN_MAX, Math.max(56, Math.ceil(categories.reduce((wide, category) => Math.max(wide, labelWidth(category)), 0)) + 16));
    const margin = horizontal
        ? { left: labelColumn, right: 16, top: 12, bottom: 26 }
        : { left: 44, right: 12, top: 12, bottom: 30 };
    const plotWidth = Math.max(10, VIEW_WIDTH - margin.left - margin.right);
    const plotHeight = Math.max(10, viewHeight - margin.top - margin.bottom);
    const visible = series
        .map((item, index) => ({ ...item, index, color: item.color ?? palette[index % palette.length] }))
        .filter((item) => !hidden.has(item.index));
    let min = 0;
    let max = 0;
    for (let c = 0; c < categories.length; c++) {
        if (stacked) {
            let positive = 0;
            let negative = 0;
            for (const item of visible) {
                const value = item.values[c];
                if (value === undefined || !Number.isFinite(value))
                    continue;
                if (value >= 0)
                    positive += value;
                else
                    negative += value;
            }
            if (positive > max)
                max = positive;
            if (negative < min)
                min = negative;
        }
        else {
            for (const item of visible) {
                const value = item.values[c];
                if (value === undefined || !Number.isFinite(value))
                    continue;
                if (value > max)
                    max = value;
                if (value < min)
                    min = value;
            }
        }
    }
    if (max === min)
        max = min + 1;
    const tickCount = horizontal
        ? Math.max(2, Math.min(8, Math.floor(plotWidth / 70)))
        : Math.max(3, Math.min(6, Math.round(plotHeight / 56)));
    const ticks = niceTicks(min, max, tickCount);
    const lo = Math.min(min, ticks[0] ?? min);
    const hi = Math.max(max, ticks.at(-1) ?? max);
    const band = horizontal
        ? bandScale(categories.length, margin.top, margin.top + plotHeight)
        : bandScale(categories.length, margin.left, margin.left + plotWidth);
    const toAxis = horizontal
        ? scaleLinear([lo, hi], [margin.left, margin.left + plotWidth])
        : scaleLinear([lo, hi], [margin.top + plotHeight, margin.top]);
    const labelBudget = horizontal ? Math.floor(plotHeight / 28) : Math.floor(plotWidth / 70);
    const labelStep = Math.max(1, Math.ceil(categories.length / Math.max(1, labelBudget)));
    const bars: React.ReactNode[] = [];
    categories.forEach((category, c) => {
        const children: React.ReactNode[] = [];
        if (stacked) {
            let positive = 0;
            let negative = 0;
            for (const item of visible) {
                const value = item.values[c];
                if (value === undefined || !Number.isFinite(value))
                    continue;
                const from = value >= 0 ? positive : negative;
                const to = from + value;
                if (value >= 0)
                    positive = to;
                else
                    negative = to;
                const dimmed = (hover !== null && hover !== c) || (legendHover !== null && legendHover !== item.index) || undefined;
                if (horizontal) {
                    const x0 = toAxis(from);
                    const x1 = toAxis(to);
                    children.push(<rect key={item.index} x={Math.min(x0, x1)} y={band.at(c) - band.band / 2} width={Math.max(0.5, Math.abs(x1 - x0))} height={band.band} fill={item.color} data-hovered={hover === c || undefined} data-dimmed={dimmed} className={classNames?.bar}/>);
                }
                else {
                    const y0 = toAxis(from);
                    const y1 = toAxis(to);
                    children.push(<rect key={item.index} x={band.at(c) - band.band / 2} y={Math.min(y0, y1)} width={band.band} height={Math.max(0.5, Math.abs(y1 - y0))} fill={item.color} data-hovered={hover === c || undefined} data-dimmed={dimmed} className={classNames?.bar}/>);
                }
            }
        }
        else {
            const barSize = band.band / Math.max(1, visible.length);
            visible.forEach((item, slot) => {
                const value = item.values[c];
                if (value === undefined || !Number.isFinite(value))
                    return;
                const offset = (slot - (visible.length - 1) / 2) * barSize;
                const dimmed = (hover !== null && hover !== c) || (legendHover !== null && legendHover !== item.index) || undefined;
                if (horizontal) {
                    const x0 = toAxis(0);
                    const x1 = toAxis(value);
                    children.push(<rect key={item.index} x={Math.min(x0, x1)} y={band.at(c) + offset - barSize / 2} width={Math.max(0.5, Math.abs(x1 - x0))} height={Math.max(0.5, barSize)} fill={item.color} data-hovered={hover === c || undefined} data-dimmed={dimmed} className={classNames?.bar}/>);
                }
                else {
                    const y0 = toAxis(0);
                    const y1 = toAxis(value);
                    children.push(<rect key={item.index} x={band.at(c) + offset - barSize / 2} y={Math.min(y0, y1)} width={Math.max(0.5, barSize)} height={Math.max(0.5, Math.abs(y1 - y0))} fill={item.color} data-hovered={hover === c || undefined} data-dimmed={dimmed} className={classNames?.bar}/>);
                }
            });
        }
        bars.push(<g key={category} onMouseEnter={() => setHover(c)} onMouseLeave={() => setHover(null)}>
        {children}
      </g>);
    });
    const gridLines = horizontal
        ? ticks.map((tick) => (<line key={tick} x1={toAxis(tick)} x2={toAxis(tick)} y1={margin.top} y2={margin.top + plotHeight}/>))
        : ticks.map((tick) => (<line key={tick} x1={margin.left} x2={margin.left + plotWidth} y1={toAxis(tick)} y2={toAxis(tick)}/>));
    const valueLabels = horizontal
        ? ticks.map((tick) => (<text key={tick} x={toAxis(tick)} y={margin.top + plotHeight + 10} textAnchor="middle" className={classNames?.label} style={styles?.label}>
          {String(tick)}
        </text>))
        : ticks.map((tick) => (<text key={tick} x={margin.left - 8} y={toAxis(tick)} textAnchor="end" dominantBaseline="middle" className={classNames?.label} style={styles?.label}>
          {String(tick)}
        </text>));
    const categoryLabels = categories.map((category, c) => {
        if (c % labelStep !== 0)
            return null;
        return horizontal
            ? (<text key={category} x={margin.left - 8} y={band.at(c)} textAnchor="end" dominantBaseline="middle" className={classNames?.label} style={styles?.label}>
          {category}
        </text>)
            : (<text key={category} x={band.at(c)} y={margin.top + plotHeight + 10} textAnchor="middle" className={classNames?.label} style={styles?.label}>
          {category}
        </text>);
    });
    const legend = showLegend ? (<ChartLegend swatch="square" classNames={classNames?.legend} style={styles?.legend} items={series.map((item, i) => ({ label: item.label, color: item.color ?? palette[i % palette.length] }))} hidden={hidden} onHover={setLegendHover} onToggle={(index) => setHidden((prev) => {
            const next = new Set(prev);
            if (next.has(index))
                next.delete(index);
            else
                next.add(index);
            return next;
        })}/>) : null;
    const hovered = hover !== null ? categories[hover] : undefined;
    const readout = hover === null || hovered === undefined
        ? ""
        : [hovered, ...visible.map((item) => {
                const value = item.values[hover];
                return `${item.label} ${value === undefined || !Number.isFinite(value) ? "-" : format(value)}`;
            })].join(" · ");
    return (<div ref={rootRef} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={styles?.root} {...props}>
      {legend}
      <div className={classNames?.readout}>{readout}</div>
      <svg viewBox={`0 0 ${VIEW_WIDTH} ${viewHeight}`} className={classNames?.svg} style={styles?.svg} role={ariaLabel ? "img" : "presentation"} aria-label={ariaLabel}>
        <g className={classNames?.grid}>{gridLines}</g>
        {bars}
        <g className={classNames?.axis}>
          <line x1={margin.left} x2={margin.left} y1={margin.top} y2={margin.top + plotHeight}/>
          <line x1={margin.left} x2={margin.left + plotWidth} y1={margin.top + plotHeight} y2={margin.top + plotHeight}/>
        </g>
        {valueLabels}
        {categoryLabels}
      </svg>
    </div>);
}
