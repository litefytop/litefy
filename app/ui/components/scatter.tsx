"use client";
import * as React from "react";
import { niceTicks, scaleLinear } from "../utils/chart-kit";
import { useChartPalette } from "../utils/use-chart-palette";
import { ChartLegend, type ChartLegendClassNames } from "./chart-legend";
export interface ScatterPoint {
    x: number;
    y: number;
    size?: number;
}
export interface ScatterSeries {
    label: string;
    points: ScatterPoint[];
    color?: string;
}
export interface ScatterClassNames {
    root?: string;
    svg?: string;
    grid?: string;
    axis?: string;
    label?: string;
    point?: string;
    readout?: string;
    legend?: ChartLegendClassNames;
}
export interface ScatterStyles {
    root?: React.CSSProperties;
    svg?: React.CSSProperties;
    label?: React.CSSProperties;
    legend?: React.CSSProperties;
}
export interface ScatterProps extends Omit<React.ComponentProps<"div">, "className"> {
    series: ScatterSeries[];
    xDomain?: [number, number];
    yDomain?: [number, number];
    height?: number;
    sizeRange?: [number, number];
    valueFormatter?: (value: number) => string;
    showLegend?: boolean;
    ariaLabel?: string;
    className?: string;
    classNames?: ScatterClassNames;
    styles?: ScatterStyles;
}
const VIEW_WIDTH = 640;
const DEFAULT_SIZE_RANGE: [number, number] = [3.5, 14];
function extentOf(values: number[]): [number, number] | null {
    let min = Infinity;
    let max = -Infinity;
    for (const value of values) {
        if (!Number.isFinite(value))
            continue;
        if (value < min)
            min = value;
        if (value > max)
            max = value;
    }
    return Number.isFinite(min) && Number.isFinite(max) ? [min, max] : null;
}
export function Scatter({ series, xDomain, yDomain, height = 320, sizeRange = DEFAULT_SIZE_RANGE, valueFormatter, showLegend = true, ariaLabel, className, classNames, styles, ...props }: ScatterProps) {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const palette = useChartPalette({ count: Math.max(1, series.length), probeParentRef: rootRef });
    const [hover, setHover] = React.useState<{
        series: number;
        index: number;
    } | null>(null);
    const [legendHover, setLegendHover] = React.useState<number | null>(null);
    const [hidden, setHidden] = React.useState<ReadonlySet<number>>(() => new Set());
    const format = valueFormatter ?? ((value: number) => value.toLocaleString());
    const margin = { left: 48, right: 16, top: 16, bottom: 32 };
    const plotWidth = Math.max(10, VIEW_WIDTH - margin.left - margin.right);
    const plotHeight = Math.max(10, height - margin.top - margin.bottom);
    const visible = series
        .map((item, index) => ({ ...item, index, color: item.color ?? palette[index % palette.length] }))
        .filter((item) => !hidden.has(item.index));
    const points = visible.flatMap((item) => item.points.filter((point) => Number.isFinite(point.x) && Number.isFinite(point.y)));
    let [xLo, xHi] = xDomain ?? extentOf(points.map((point) => point.x)) ?? [0, 1];
    let [yLo, yHi] = yDomain ?? extentOf(points.map((point) => point.y)) ?? [0, 1];
    if (xHi <= xLo) {
        xLo -= 1;
        xHi += 1;
    }
    else if (!xDomain) {
        const pad = (xHi - xLo) * 0.05;
        xLo -= pad;
        xHi += pad;
    }
    if (yHi <= yLo) {
        yLo -= 1;
        yHi += 1;
    }
    else if (!yDomain) {
        const pad = (yHi - yLo) * 0.05;
        yLo -= pad;
        yHi += pad;
    }
    const xTicks = niceTicks(xLo, xHi, Math.max(2, Math.min(8, Math.floor(plotWidth / 90))));
    const yTicks = niceTicks(yLo, yHi, Math.max(3, Math.min(6, Math.round(plotHeight / 56))));
    xLo = Math.min(xLo, xTicks[0] ?? xLo);
    xHi = Math.max(xHi, xTicks.at(-1) ?? xHi);
    yLo = Math.min(yLo, yTicks[0] ?? yLo);
    yHi = Math.max(yHi, yTicks.at(-1) ?? yHi);
    const toX = scaleLinear([xLo, xHi], [margin.left, margin.left + plotWidth]);
    const toY = scaleLinear([yLo, yHi], [margin.top + plotHeight, margin.top]);
    const sizes = visible.flatMap((item) => item.points.map((point) => point.size)).filter((size): size is number => size !== undefined && Number.isFinite(size));
    const sizeMin = sizes.length > 0 ? Math.min(...sizes) : 0;
    const sizeMax = sizes.length > 0 ? Math.max(...sizes) : 0;
    const radiusOf = (point: ScatterPoint) => {
        if (point.size === undefined || !Number.isFinite(point.size) || sizes.length === 0)
            return sizeRange[0];
        if (sizeMax === sizeMin)
            return (sizeRange[0] + sizeRange[1]) / 2;
        const ratio = Math.sqrt(Math.min(Math.max((point.size - sizeMin) / (sizeMax - sizeMin), 0), 1));
        return sizeRange[0] + ratio * (sizeRange[1] - sizeRange[0]);
    };
    const dots = visible.map((item) => (<g key={item.index}>
      {item.points.map((point, index) => {
            if (!Number.isFinite(point.x) || !Number.isFinite(point.y))
                return null;
            const hovered = hover?.series === item.index && hover.index === index;
            const dimmed = (legendHover !== null && legendHover !== item.index) || undefined;
            return (<circle key={`${point.x}:${point.y}`} cx={toX(point.x)} cy={toY(point.y)} r={radiusOf(point)} fill={item.color} data-hovered={hovered || undefined} data-dimmed={dimmed} className={classNames?.point} onMouseEnter={() => setHover({ series: item.index, index })} onMouseLeave={() => setHover(null)}/>);
        })}
    </g>));
    const legend = showLegend ? (<ChartLegend swatch="square" classNames={classNames?.legend} style={styles?.legend} items={series.map((item, i) => ({ label: item.label, color: item.color ?? palette[i % palette.length] }))} hidden={hidden} onHover={setLegendHover} onToggle={(index) => setHidden((prev) => {
            const next = new Set(prev);
            if (next.has(index))
                next.delete(index);
            else
                next.add(index);
            return next;
        })}/>) : null;
    const hoveredPoint = hover ? series[hover.series]?.points[hover.index] : undefined;
    const readout = hover && hoveredPoint ? `${series[hover.series].label} · ${format(hoveredPoint.x)}, ${format(hoveredPoint.y)}` : "";
    return (<div ref={rootRef} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={styles?.root} {...props}>
      {legend}
      <div className={classNames?.readout}>{readout}</div>
      <svg viewBox={`0 0 ${VIEW_WIDTH} ${height}`} className={classNames?.svg} style={styles?.svg} role={ariaLabel ? "img" : "presentation"} aria-label={ariaLabel}>
        <g className={classNames?.grid}>
          {xTicks.map((tick) => (<line key={`x${tick}`} x1={toX(tick)} x2={toX(tick)} y1={margin.top} y2={margin.top + plotHeight}/>))}
          {yTicks.map((tick) => (<line key={`y${tick}`} x1={margin.left} x2={margin.left + plotWidth} y1={toY(tick)} y2={toY(tick)}/>))}
        </g>
        {dots}
        <g className={classNames?.axis}>
          <line x1={margin.left} x2={margin.left} y1={margin.top} y2={margin.top + plotHeight}/>
          <line x1={margin.left} x2={margin.left + plotWidth} y1={margin.top + plotHeight} y2={margin.top + plotHeight}/>
        </g>
        {yTicks.map((tick) => (<text key={tick} x={margin.left - 8} y={toY(tick)} textAnchor="end" dominantBaseline="middle" className={classNames?.label} style={styles?.label}>
          {String(tick)}
        </text>))}
        {xTicks.map((tick) => (<text key={tick} x={toX(tick)} y={margin.top + plotHeight + 10} textAnchor="middle" className={classNames?.label} style={styles?.label}>
          {String(tick)}
        </text>))}
      </svg>
    </div>);
}
