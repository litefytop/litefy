"use client";
import * as React from "react";
import { useChartPalette } from "../utils/use-chart-palette";
import { ChartLegend, type ChartLegendClassNames } from "./chart-legend";
export interface FunnelStage {
    label: string;
    value: number;
    color?: string;
}
export interface FunnelClassNames {
    root?: string;
    svg?: string;
    band?: string;
    label?: string;
    value?: string;
    legend?: ChartLegendClassNames;
}
export interface FunnelStyles {
    root?: React.CSSProperties;
    svg?: React.CSSProperties;
    label?: React.CSSProperties;
    value?: React.CSSProperties;
    legend?: React.CSSProperties;
}
export interface FunnelProps extends Omit<React.ComponentProps<"div">, "className"> {
    data: FunnelStage[];
    gap?: number;
    valueFormatter?: (value: number) => string;
    showLegend?: boolean;
    ariaLabel?: string;
    className?: string;
    classNames?: FunnelClassNames;
    styles?: FunnelStyles;
}
const VIEW_WIDTH = 640;
const BAND_MAX = 300;
const CENTER_X = 190;
const LABEL_X = 360;
export function Funnel({ data, gap = 4, valueFormatter, showLegend = false, ariaLabel, className, classNames, styles, ...props }: FunnelProps) {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const palette = useChartPalette({ count: Math.max(1, data.length), defaultMode: "mono", probeParentRef: rootRef });
    const [hover, setHover] = React.useState<number | null>(null);
    const [hidden, setHidden] = React.useState<ReadonlySet<number>>(() => new Set());
    const format = valueFormatter ?? ((value: number) => value.toLocaleString());
    const count = data.length;
    const viewHeight = Math.max(160, count * 56);
    const bandHeight = Math.max(4, (viewHeight - 16) / Math.max(1, count) - gap);
    const colorOf = (index: number) => data[index].color ?? palette[index % palette.length];
    const visible = data.map((_, index) => index).filter((index) => !hidden.has(index));
    const ceiling = Math.max(1, ...visible.map((index) => Math.max(0, data[index].value)));
    const ratioOf = (index: number) => Math.max(0, data[index].value) / ceiling;
    const nextVisible = (index: number) => visible.find((value) => value > index);
    const bands: React.ReactNode[] = [];
    for (const index of visible) {
        const y0 = 8 + index * (bandHeight + gap);
        const topWidth = ratioOf(index) * BAND_MAX;
        const next = nextVisible(index);
        const bottomWidth = next === undefined ? topWidth : ratioOf(next) * BAND_MAX;
        const path = `M${CENTER_X - topWidth / 2} ${y0}L${CENTER_X + topWidth / 2} ${y0}L${CENTER_X + bottomWidth / 2} ${y0 + bandHeight}L${CENTER_X - bottomWidth / 2} ${y0 + bandHeight}Z`;
        bands.push(<path key={data[index].label} d={path} fill={colorOf(index)} data-hovered={hover === index || undefined} data-dimmed={(hover !== null && hover !== index) || undefined} className={classNames?.band} onMouseEnter={() => setHover(index)} onMouseLeave={() => setHover(null)}/>);
    }
    const labels = data.map((stage, index) => {
        if (hidden.has(index))
            return null;
        const y = 8 + index * (bandHeight + gap) + bandHeight / 2;
        return (<g key={stage.label}>
        <text x={LABEL_X} y={y - 2} className={classNames?.label} style={styles?.label}>
          {stage.label}
        </text>
        <text x={LABEL_X} y={y + 14} className={classNames?.value} style={styles?.value}>
          {format(stage.value)}
        </text>
      </g>);
    });
    const legend = showLegend ? (<ChartLegend swatch="square" classNames={classNames?.legend} style={styles?.legend} items={data.map((stage, index) => ({ label: stage.label, color: colorOf(index) }))} hidden={hidden} onHover={setHover} onToggle={(index) => setHidden((prev) => {
            const next = new Set(prev);
            if (next.has(index))
                next.delete(index);
            else
                next.add(index);
            return next;
        })}/>) : null;
    return (<div ref={rootRef} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={styles?.root} {...props}>
      {legend}
      <svg viewBox={`0 0 ${VIEW_WIDTH} ${viewHeight}`} className={classNames?.svg} style={styles?.svg} role={ariaLabel ? "img" : "presentation"} aria-label={ariaLabel}>
        {bands}
        {labels}
      </svg>
    </div>);
}
