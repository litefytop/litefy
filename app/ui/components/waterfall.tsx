"use client";
import * as React from "react";
import { useChartInteraction, chartDimmed } from "../utils/chart-scaffold";
import { bandScale, estimateTextWidth, niceTicks, scaleLinear } from "../utils/chart-kit";

export type WaterfallItemType = "delta" | "total";

export interface WaterfallItem {
    label: string;
    value: number;
    type?: WaterfallItemType;
}

export interface WaterfallClassNames {
    root?: string;
    svg?: string;
    grid?: string;
    axis?: string;
    label?: string;
    bar?: string;
    value?: string;
    connector?: string;
    hit?: string;
    readout?: string;
}

export interface WaterfallStyles {
    root?: React.CSSProperties;
    svg?: React.CSSProperties;
    label?: React.CSSProperties;
}

export interface WaterfallProps extends Omit<React.ComponentProps<"div">, "className"> {
    items: WaterfallItem[];
    height?: number;
    valueFormatter?: (value: number) => string;
    ariaLabel?: string;
    className?: string;
    classNames?: WaterfallClassNames;
    styles?: WaterfallStyles;
}

const VIEW_WIDTH = 640;
const LABEL_FONT_SIZE = 12;
const LABEL_OFFSET = 5;
const TOP = 22;
const BOTTOM = 30;

export function Waterfall({ items, height = 260, valueFormatter, ariaLabel, className, classNames, styles, ...props }: WaterfallProps) {
    const chart = useChartInteraction();
    const format = valueFormatter ?? ((value: number) => value.toLocaleString());
    const plotHeight = Math.max(10, height - TOP - BOTTOM);
    const segments: { from: number; to: number; total: boolean; value: number }[] = [];
    let running = 0;
    for (const item of items) {
        const value = Number.isFinite(item.value) ? item.value : 0;
        const total = item.type === "total";
        const from = total ? 0 : running;
        const to = from + value;
        running = total ? value : to;
        segments.push({ from, to, total, value });
    }
    let min = 0;
    let max = 0;
    for (const segment of segments) {
        min = Math.min(min, segment.from, segment.to);
        max = Math.max(max, segment.from, segment.to);
    }
    if (min === max)
        max = min + 1;
    const ticks = niceTicks(min, max, Math.max(3, Math.min(6, Math.round(plotHeight / 56))));
    const lo = Math.min(min, ticks[0] ?? min);
    const hi = Math.max(max, ticks.at(-1) ?? max);
    let widest = 0;
    for (const tick of ticks)
        widest = Math.max(widest, estimateTextWidth(String(tick)));
    const padLeft = Math.min(VIEW_WIDTH * 0.24, Math.max(38, Math.ceil(widest) + 8));
    const margin = { left: padLeft, right: 12 };
    const plotWidth = Math.max(10, VIEW_WIDTH - margin.left - margin.right);
    const band = bandScale(items.length, margin.left, margin.left + plotWidth, 0.3);
    const toY = scaleLinear([lo, hi], [TOP + plotHeight, TOP]);
    const baseline = segments[0]?.total ? segments[0].to : 0;
    const bars = segments.map((segment, index) => {
        const y0 = toY(segment.from);
        const y1 = toY(segment.to);
        const dimmed = chartDimmed(chart.hover, null, index, index) || undefined;
        const tone = index === 0
            ? "up"
            : segment.total
                ? (segment.to >= baseline ? "up" : "down")
                : (segment.value >= 0 ? "up" : "down");
        return (<rect key={items[index].label} x={band.at(index) - band.band / 2} y={Math.min(y0, y1)} width={Math.max(0.5, band.band)} height={Math.max(0.5, Math.abs(y1 - y0))} fill="currentColor" data-tone={tone} data-hovered={chart.hover === index || undefined} data-dimmed={dimmed} className={classNames?.bar}/>);
    });
    const connectors: React.ReactNode[] = [];
    for (let index = 0; index < segments.length - 1; index++) {
        const x1 = band.at(index) + band.band / 2;
        const x2 = band.at(index + 1) - band.band / 2;
        if (x2 <= x1)
            continue;
        const y = toY(segments[index].to);
        connectors.push(<line key={items[index].label} x1={x1} x2={x2} y1={y} y2={y} className={classNames?.connector}/>);
    }
    const gridLines = ticks.map((tick) => (<line key={tick} x1={margin.left} x2={margin.left + plotWidth} y1={toY(tick)} y2={toY(tick)}/>));
    const valueLabels = ticks.map((tick) => (<text key={tick} x={margin.left - 8} y={toY(tick)} textAnchor="end" dominantBaseline="middle" className={classNames?.label} style={styles?.label}>
      {String(tick)}
    </text>));
    const categoryLabels = items.map((item, index) => (<text key={item.label} x={band.at(index)} y={TOP + plotHeight + 10} textAnchor="middle" className={classNames?.label} style={styles?.label}>
      {item.label}
    </text>));
    const segmentLabels = segments.map((segment, index) => {
        if (segment.total)
            return null;
        const text = segment.value > 0 ? `+${format(segment.value)}` : format(segment.value);
        if (estimateTextWidth(text, LABEL_FONT_SIZE) > band.step - 4)
            return null;
        const top = Math.min(toY(segment.from), toY(segment.to));
        return (<text key={items[index].label} x={band.at(index)} y={top - LABEL_OFFSET} textAnchor="middle" className={classNames?.value} data-dimmed={(chart.hover !== null && chart.hover !== index) || undefined}>
        {text}
      </text>);
    });
    const hitBands = items.map((item, index) => (<rect key={item.label} x={band.at(index) - band.step / 2} y={TOP} width={band.step} height={plotHeight} className={classNames?.hit} onMouseEnter={() => chart.setHover(index)} onMouseLeave={() => chart.setHover(null)}/>));
    const hovered = chart.hover !== null ? items[chart.hover] : undefined;
    const readout = chart.hover === null || hovered === undefined || segments[chart.hover] === undefined
        ? ""
        : `${hovered.label} ${format(segments[chart.hover].to)}`;
    return (<div className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={styles?.root} {...props}>
      <div className={classNames?.readout}>{readout}</div>
      <svg viewBox={`0 0 ${VIEW_WIDTH} ${height}`} className={classNames?.svg} style={styles?.svg} role={ariaLabel ? "img" : "presentation"} aria-label={ariaLabel}>
        <g className={classNames?.grid}>{gridLines}</g>
        {bars}
        {connectors}
        <g className={classNames?.axis}>
          <line x1={margin.left} x2={margin.left} y1={TOP} y2={TOP + plotHeight}/>
          <line x1={margin.left} x2={margin.left + plotWidth} y1={TOP + plotHeight} y2={TOP + plotHeight}/>
        </g>
        {valueLabels}
        {categoryLabels}
        {segmentLabels}
        {hitBands}
      </svg>
    </div>);
}
