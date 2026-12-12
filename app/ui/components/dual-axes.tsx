"use client";
import * as React from "react";
import { areaPath, bandScale, estimateTextWidth, linePath, scaleLinear } from "../utils/chart-kit";
import { parseOklch, relativeLuminance } from "../utils/chart-codes";
import { useChartPalette } from "../utils/use-chart-palette";
import { ChartLegend, type ChartLegendClassNames } from "./chart-legend";

export type DualAxesSeriesType = "bar" | "line" | "area";
export type DualAxesAxis = "left" | "right";

export interface DualAxesSeries {
    label: string;
    type: DualAxesSeriesType;
    values: number[];
    axis?: DualAxesAxis;
    color?: string;
    smooth?: boolean;
    valueFormatter?: (value: number) => string;
}

export interface DualAxesClassNames {
    root?: string;
    svg?: string;
    grid?: string;
    axis?: string;
    leftAxis?: string;
    rightAxis?: string;
    label?: string;
    bar?: string;
    line?: string;
    area?: string;
    hit?: string;
    readout?: string;
    legend?: ChartLegendClassNames;
}

export interface DualAxesStyles {
    root?: React.CSSProperties;
    svg?: React.CSSProperties;
    label?: React.CSSProperties;
    legend?: React.CSSProperties;
}

export interface DualAxesProps extends Omit<React.ComponentProps<"div">, "className"> {
    categories: string[];
    series: DualAxesSeries[];
    height?: number;
    stacked?: boolean;
    showLegend?: boolean;
    ariaLabel?: string;
    className?: string;
    classNames?: DualAxesClassNames;
    styles?: DualAxesStyles;
}

const VIEW_WIDTH = 640;
const LABEL_FONT_SIZE = 12;
const TICK_GAP = 8;
const STEP_LADDER = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];

const round = (value: number) => Number(value.toFixed(10));

function alignedAxis(min: number, max: number, intervals: number): {
    lo: number;
    hi: number;
    ticks: number[];
} {
    const count = Math.max(1, Math.round(intervals));
    let low = min;
    let high = max;
    if (!Number.isFinite(low) || !Number.isFinite(high) || low >= high) {
        const base = Number.isFinite(low) ? low : 0;
        const pad = Math.max(Math.abs(base) * 0.1, 1);
        low = base - pad;
        high = base + pad;
    }
    const raw = (high - low) / count;
    const magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
    const residual = raw / magnitude;
    let step = magnitude * (STEP_LADDER.find((item) => item >= residual - 1e-9) ?? 10);
    let lo = Math.floor(low / step) * step;
    let guard = 0;
    while (lo + step * count < high - 1e-9 && guard < 5) {
        let next = step * 10;
        for (const candidate of STEP_LADDER) {
            const value = candidate * magnitude;
            if (value > step + 1e-9) {
                next = value;
                break;
            }
        }
        step = next;
        lo = Math.floor(low / step) * step;
        guard += 1;
    }
    const ticks = Array.from({ length: count + 1 }, (_, index) => round(lo + index * step));
    return { lo: round(lo), hi: round(lo + step * count), ticks };
}

function gutterFor(labels: string[], max: number): number {
    let widest = 0;
    for (const label of labels)
        widest = Math.max(widest, estimateTextWidth(label, LABEL_FONT_SIZE));
    return Math.min(max, Math.max(28, Math.ceil(widest) + TICK_GAP));
}

function luminanceOf(value: string): number {
    const oklch = parseOklch(value);
    return oklch ? relativeLuminance(oklch) : Number.NaN;
}

/* 双轴两色必须深浅分开：折线取锚色（深），柱取同族更亮的一档（用户定 2026-12-12），
   显式给了 color 的系列保持原样。 */
function dualAxisColors(series: DualAxesSeries[], palette: string[]): string[] {
    const colors = series.map((item, index) => item.color ?? palette[index % palette.length]);
    const autoBars = series.flatMap((item, index) => (item.type === "bar" && !item.color ? [index] : []));
    const autoLines = series.flatMap((item, index) => (item.type !== "bar" && !item.color ? [index] : []));
    const anchor = palette[0];
    if (autoBars.length === 0 || autoLines.length === 0 || !anchor)
        return colors;
    const anchorLum = luminanceOf(anchor);
    const lighter = Number.isNaN(anchorLum)
        ? palette.slice(1)
        : palette.filter((color) => luminanceOf(color) > anchorLum + 1e-4);
    autoLines.forEach((index, order) => {
        colors[index] = palette[Math.min(order, palette.length - 1)] ?? anchor;
    });
    autoBars.forEach((index, order) => {
        const pick = lighter[Math.min(order, lighter.length - 1)];
        if (pick)
            colors[index] = pick;
    });
    return colors;
}

export function DualAxes({ categories, series, height = 300, stacked = false, showLegend = true, ariaLabel, className, classNames, styles, ...props }: DualAxesProps) {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const palette = useChartPalette({ count: Math.max(2, series.length) + 1, defaultMode: "mono", probeParentRef: rootRef });
    const [hover, setHover] = React.useState<number | null>(null);
    const [legendHover, setLegendHover] = React.useState<number | null>(null);
    const [hidden, setHidden] = React.useState<ReadonlySet<number>>(() => new Set());
    const defaultFormat = (value: number) => value.toLocaleString();
    const colors = dualAxisColors(series, palette);
    const visible = series
        .map((item, index) => ({ ...item, index, color: colors[index] }))
        .filter((item) => !hidden.has(item.index));
    const barSeries = visible.filter((item) => item.type === "bar");
    const leftLines = visible.filter((item) => item.type !== "bar" && (item.axis ?? "left") === "left");
    const rightLines = visible.filter((item) => item.type !== "bar" && item.axis === "right");
    const hasRight = rightLines.length > 0;
    const top = 12;
    const bottom = 30;
    const plotHeight = Math.max(10, height - top - bottom);
    const intervals = Math.max(3, Math.min(5, Math.round(plotHeight / 64)));
    let leftMin = 0;
    let leftMax = 0;
    let rightMin = Infinity;
    let rightMax = -Infinity;
    for (let c = 0; c < categories.length; c++) {
        if (stacked) {
            let positive = 0;
            let negative = 0;
            for (const item of barSeries) {
                const value = item.values[c];
                if (value === undefined || !Number.isFinite(value))
                    continue;
                if (value >= 0)
                    positive += value;
                else
                    negative += value;
            }
            if (positive > leftMax)
                leftMax = positive;
            if (negative < leftMin)
                leftMin = negative;
        }
        else {
            for (const item of barSeries) {
                const value = item.values[c];
                if (value === undefined || !Number.isFinite(value))
                    continue;
                if (value > leftMax)
                    leftMax = value;
                if (value < leftMin)
                    leftMin = value;
            }
        }
        for (const item of leftLines) {
            const value = item.values[c];
            if (value === undefined || !Number.isFinite(value))
                continue;
            if (value > leftMax)
                leftMax = value;
            if (value < leftMin)
                leftMin = value;
        }
        for (const item of rightLines) {
            const value = item.values[c];
            if (value === undefined || !Number.isFinite(value))
                continue;
            if (value > rightMax)
                rightMax = value;
            if (value < rightMin)
                rightMin = value;
        }
    }
    const left = alignedAxis(leftMin, leftMax, intervals);
    const right = hasRight ? alignedAxis(rightMin, rightMax, intervals) : null;
    const leftFormat = (leftLines[0] ?? barSeries[0])?.valueFormatter ?? String;
    const rightFormat = rightLines[0]?.valueFormatter ?? String;
    const leftLabels = left.ticks.map((tick) => leftFormat(tick));
    const rightLabels = right ? right.ticks.map((tick) => rightFormat(tick)) : [];
    const margin = {
        left: gutterFor(leftLabels, VIEW_WIDTH * 0.24),
        right: right ? gutterFor(rightLabels, VIEW_WIDTH * 0.2) : 12,
    };
    const plotWidth = Math.max(10, VIEW_WIDTH - margin.left - margin.right);
    const band = bandScale(categories.length, margin.left, margin.left + plotWidth);
    const toLeft = scaleLinear([left.lo, left.hi], [top + plotHeight, top]);
    const toRight = right ? scaleLinear([right.lo, right.hi], [top + plotHeight, top]) : toLeft;
    const labelBudget = Math.floor(plotWidth / 70);
    const labelStep = Math.max(1, Math.ceil(categories.length / Math.max(1, labelBudget)));
    const barMarks: React.ReactNode[] = [];
    const slot = stacked ? band.band : band.band / Math.max(1, barSeries.length);
    categories.forEach((_, c) => {
        let positive = 0;
        let negative = 0;
        barSeries.forEach((item, order) => {
            const value = item.values[c];
            if (value === undefined || !Number.isFinite(value))
                return;
            const dimmed = (hover !== null && hover !== c) || (legendHover !== null && legendHover !== item.index) || undefined;
            let x = band.at(c) + (order - (barSeries.length - 1) / 2) * slot - slot / 2;
            let from = 0;
            if (stacked) {
                from = value >= 0 ? positive : negative;
                if (value >= 0)
                    positive = from + value;
                else
                    negative = from + value;
                x = band.at(c) - band.band / 2;
            }
            const y0 = toLeft(from);
            const y1 = toLeft(from + value);
            barMarks.push(<rect key={`${c}-${item.index}`} x={Math.max(x, 0)} y={Math.min(y0, y1)} width={Math.max(0.5, stacked ? band.band : slot)} height={Math.max(0.5, Math.abs(y1 - y0))} fill={item.color} data-hovered={hover === c || undefined} data-dimmed={dimmed} className={classNames?.bar}/>);
        });
    });
    const lineMarks: React.ReactNode[] = [];
    for (const item of visible) {
        if (item.type === "bar")
            continue;
        const toAxis = item.axis === "right" && right ? toRight : toLeft;
        const points: { x: number; y: number }[] = [];
        categories.forEach((_, c) => {
            const value = item.values[c];
            if (value === undefined || !Number.isFinite(value))
                return;
            points.push({ x: band.at(c), y: toAxis(value) });
        });
        if (points.length === 0)
            continue;
        const dimmed = (legendHover !== null && legendHover !== item.index) || undefined;
        if (item.type === "area") {
            lineMarks.push(<path key={`${item.index}-area`} d={areaPath(points, top + plotHeight, item.smooth)} fill={item.color} fillOpacity={0.18} data-hovered={hover !== null || undefined} data-dimmed={dimmed} className={classNames?.area}/>);
        }
        lineMarks.push(<path key={item.index} d={linePath(points, item.smooth)} stroke={item.color} data-hovered={hover !== null || undefined} data-dimmed={dimmed} className={classNames?.line}/>);
    }
    const gridLines = left.ticks.map((tick) => (<line key={tick} x1={margin.left} x2={margin.left + plotWidth} y1={toLeft(tick)} y2={toLeft(tick)}/>));
    const leftTicks = left.ticks.map((tick, index) => (<text key={tick} x={margin.left - TICK_GAP} y={toLeft(tick)} textAnchor="end" dominantBaseline="middle" className={classNames?.label} style={styles?.label}>
        {leftLabels[index]}
      </text>));
    const rightTicks = right
        ? right.ticks.map((tick, index) => (<text key={tick} x={margin.left + plotWidth + TICK_GAP} y={toRight(tick)} textAnchor="start" dominantBaseline="middle" className={classNames?.label} style={styles?.label}>
          {rightLabels[index]}
        </text>))
        : null;
    const categoryLabels = categories.map((category, c) => {
        if (c % labelStep !== 0)
            return null;
        return (<text key={category} x={band.at(c)} y={top + plotHeight + 10} textAnchor="middle" className={classNames?.label} style={styles?.label}>
        {category}
      </text>);
    });
    const hitBands = categories.map((category, c) => (<rect key={category} x={band.at(c) - band.step / 2} y={top} width={band.step} height={plotHeight} className={classNames?.hit} onMouseEnter={() => setHover(c)} onMouseLeave={() => setHover(null)}/>));
    const legend = showLegend ? (<ChartLegend swatch="square" classNames={classNames?.legend} style={styles?.legend} items={series.map((item, index) => ({ label: item.label, color: colors[index] }))} hidden={hidden} onHover={setLegendHover} onToggle={(index) => setHidden((prev) => {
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
                return `${item.label} ${value === undefined || !Number.isFinite(value) ? "-" : (item.valueFormatter ?? defaultFormat)(value)}`;
            })].join(" · ");
    return (<div ref={rootRef} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={styles?.root} {...props}>
      {legend}
      <div className={classNames?.readout}>{readout}</div>
      <svg viewBox={`0 0 ${VIEW_WIDTH} ${height}`} className={classNames?.svg} style={styles?.svg} role={ariaLabel ? "img" : "presentation"} aria-label={ariaLabel}>
        <g className={classNames?.grid}>{gridLines}</g>
        {barMarks}
        {lineMarks}
        <g className={classNames?.axis}>
          <line x1={margin.left} x2={margin.left} y1={top} y2={top + plotHeight}/>
          <line x1={margin.left} x2={margin.left + plotWidth} y1={top + plotHeight} y2={top + plotHeight}/>
          {hasRight ? <line x1={margin.left + plotWidth} x2={margin.left + plotWidth} y1={top} y2={top + plotHeight}/> : null}
        </g>
        <g className={classNames?.leftAxis}>{leftTicks}</g>
        <g className={classNames?.rightAxis}>{rightTicks}</g>
        {categoryLabels}
        {hitBands}
      </svg>
    </div>);
}
