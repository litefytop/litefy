"use client";
import * as React from "react";
import { bandScale, estimateTextWidth, niceTicks, scaleLinear } from "../utils/chart-kit";
import { useChartPalette } from "../utils/use-chart-palette";
import { ChartLegend, type ChartLegendClassNames } from "./chart-legend";

export type DivergingBarSide = "left" | "right";

export interface DivergingBarSeries {
    label: string;
    values: number[];
    side?: DivergingBarSide;
    color?: string;
}

export interface DivergingBarClassNames {
    root?: string;
    svg?: string;
    grid?: string;
    axis?: string;
    label?: string;
    bar?: string;
    hit?: string;
    readout?: string;
    legend?: ChartLegendClassNames;
}

export interface DivergingBarStyles {
    root?: React.CSSProperties;
    svg?: React.CSSProperties;
    label?: React.CSSProperties;
    legend?: React.CSSProperties;
}

export interface DivergingBarProps extends Omit<React.ComponentProps<"div">, "className"> {
    categories: string[];
    series: DivergingBarSeries[];
    height?: number;
    valueFormatter?: (value: number) => string;
    showLegend?: boolean;
    ariaLabel?: string;
    className?: string;
    classNames?: DivergingBarClassNames;
    styles?: DivergingBarStyles;
}

const VIEW_WIDTH = 640;
const LABEL_FONT_SIZE = 12;
const GUTTER_MAX = VIEW_WIDTH * 0.4;
const SIDE_PADDING = 8;
const TOP = 12;
const BOTTOM = 26;

function truncate(text: string, maxWidth: number): string {
    if (estimateTextWidth(text, LABEL_FONT_SIZE) <= maxWidth)
        return text;
    let out = "";
    for (const char of text) {
        if (estimateTextWidth(`${out}${char}…`, LABEL_FONT_SIZE) > maxWidth)
            break;
        out += char;
    }
    return `${out}…`;
}

export function DivergingBar({ categories, series, height, valueFormatter, showLegend = true, ariaLabel, className, classNames, styles, ...props }: DivergingBarProps) {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const palette = useChartPalette({ count: Math.max(1, series.length), defaultMode: "mono", probeParentRef: rootRef });
    const [hover, setHover] = React.useState<number | null>(null);
    const [legendHover, setLegendHover] = React.useState<number | null>(null);
    const [hidden, setHidden] = React.useState<ReadonlySet<number>>(() => new Set());
    const format = valueFormatter ?? ((value: number) => Math.abs(value).toLocaleString());
    const entries = series.map((item, index) => ({
        ...item,
        index,
        side: item.side ?? "left",
        color: item.color ?? palette[index % palette.length],
    }));
    const visible = entries.filter((item) => !hidden.has(item.index));
    const left = visible.find((item) => item.side === "left");
    const right = visible.find((item) => item.side === "right");
    const viewHeight = height ?? Math.max(180, categories.length * 36 + 32);
    const plotHeight = Math.max(10, viewHeight - TOP - BOTTOM);
    let widest = 0;
    for (const category of categories)
        widest = Math.max(widest, estimateTextWidth(category, LABEL_FONT_SIZE));
    const gutter = Math.min(GUTTER_MAX, Math.max(72, Math.ceil(widest) + 24));
    const half = Math.max(10, (VIEW_WIDTH - gutter - SIDE_PADDING * 2) / 2);
    const centerLeft = SIDE_PADDING + half;
    const centerRight = VIEW_WIDTH - SIDE_PADDING - half;
    let maxValue = 0;
    for (const item of [left, right]) {
        if (!item)
            continue;
        for (const value of item.values) {
            if (Number.isFinite(value) && Math.abs(value) > maxValue)
                maxValue = Math.abs(value);
        }
    }
    if (maxValue === 0)
        maxValue = 1;
    const ticks = niceTicks(0, maxValue, Math.max(2, Math.min(6, Math.floor(half / 70))));
    const niceMax = ticks.at(-1) ?? maxValue;
    const toLength = scaleLinear([0, niceMax], [0, half]);
    const band = bandScale(categories.length, TOP, TOP + plotHeight, 0.24);
    const bars: React.ReactNode[] = [];
    categories.forEach((category, c) => {
        for (const item of [left, right]) {
            if (!item)
                continue;
            const value = item.values[c];
            if (value === undefined || !Number.isFinite(value))
                continue;
            const length = Math.max(0.5, toLength(Math.abs(value)));
            const dimmed = (hover !== null && hover !== c) || (legendHover !== null && legendHover !== item.index) || undefined;
            const x = item.side === "left" ? centerLeft - length : centerRight;
            bars.push(<rect key={`${category}-${item.index}`} x={x} y={band.at(c) - band.band / 2} width={length} height={Math.max(0.5, band.band)} fill={item.color} data-hovered={hover === c || undefined} data-dimmed={dimmed} className={classNames?.bar}/>);
        }
    });
    const gridLines: React.ReactNode[] = [];
    for (const tick of ticks) {
        if (tick === 0)
            continue;
        const length = toLength(tick);
        gridLines.push(<line key={`l-${tick}`} x1={centerLeft - length} x2={centerLeft - length} y1={TOP} y2={TOP + plotHeight}/>, <line key={`r-${tick}`} x1={centerRight + length} x2={centerRight + length} y1={TOP} y2={TOP + plotHeight}/>);
    }
    const tickLabels: React.ReactNode[] = [];
    for (const tick of ticks) {
        if (tick === 0) {
            tickLabels.push(<text key="zero" x={VIEW_WIDTH / 2} y={TOP + plotHeight + 12} textAnchor="middle" className={classNames?.label} style={styles?.label}>
          {String(0)}
        </text>);
            continue;
        }
        const length = toLength(tick);
        tickLabels.push(<text key={`l-${tick}`} x={centerLeft - length} y={TOP + plotHeight + 12} textAnchor="middle" className={classNames?.label} style={styles?.label}>
        {String(tick)}
      </text>, <text key={`r-${tick}`} x={centerRight + length} y={TOP + plotHeight + 12} textAnchor="middle" className={classNames?.label} style={styles?.label}>
        {String(tick)}
      </text>);
    }
    const categoryLabels = categories.map((category, c) => (<text key={category} x={VIEW_WIDTH / 2} y={band.at(c)} textAnchor="middle" dominantBaseline="middle" className={classNames?.label} style={styles?.label}>
      {truncate(category, gutter - 16)}
    </text>));
    const hitBands = categories.map((category, c) => (<rect key={category} x={0} y={band.at(c) - band.step / 2} width={VIEW_WIDTH} height={band.step} className={classNames?.hit} onMouseEnter={() => setHover(c)} onMouseLeave={() => setHover(null)}/>));
    const legend = showLegend ? (<ChartLegend swatch="square" classNames={classNames?.legend} style={styles?.legend} items={series.map((item, index) => ({ label: item.label, color: entries[index].color }))} hidden={hidden} onHover={setLegendHover} onToggle={(index) => setHidden((prev) => {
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
        : [hovered, ...[left, right].flatMap((item) => {
                if (!item)
                    return [];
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
          <line x1={SIDE_PADDING} x2={VIEW_WIDTH - SIDE_PADDING} y1={TOP + plotHeight} y2={TOP + plotHeight}/>
          <line x1={centerLeft} x2={centerLeft} y1={TOP} y2={TOP + plotHeight}/>
          <line x1={centerRight} x2={centerRight} y1={TOP} y2={TOP + plotHeight}/>
        </g>
        {tickLabels}
        {categoryLabels}
        {hitBands}
      </svg>
    </div>);
}
