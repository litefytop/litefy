"use client";
import * as React from "react";
import { polar } from "../utils/chart-kit";
import { useChartPalette } from "../utils/use-chart-palette";
export interface GaugeClassNames {
    root?: string;
    svg?: string;
    track?: string;
    arc?: string;
    readout?: string;
    label?: string;
}
export interface GaugeStyles {
    root?: React.CSSProperties;
    svg?: React.CSSProperties;
    readout?: React.CSSProperties;
    label?: React.CSSProperties;
}
export interface GaugeProps extends Omit<React.ComponentProps<"div">, "className"> {
    value: number;
    min?: number;
    max?: number;
    label?: string;
    valueFormatter?: (value: number) => string;
    thickness?: number;
    color?: string;
    ariaLabel?: string;
    className?: string;
    classNames?: GaugeClassNames;
    styles?: GaugeStyles;
}
const VIEW_WIDTH = 240;
const VIEW_HEIGHT = 150;
const CENTER_X = 120;
const CENTER_Y = 120;
const RADIUS = 90;
export function Gauge({ value, min = 0, max = 100, label, valueFormatter, thickness = 16, color, ariaLabel, className, classNames, styles, ...props }: GaugeProps) {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const palette = useChartPalette({ count: 1, probeParentRef: rootRef });
    const format = valueFormatter ?? ((amount: number) => amount.toLocaleString());
    const ratio = max > min ? Math.min(Math.max((value - min) / (max - min), 0), 1) : 0;
    const stroke = color ?? palette[0];
    const start = polar(CENTER_X, CENTER_Y, RADIUS, -180);
    const end = polar(CENTER_X, CENTER_Y, RADIUS, 0);
    const d = `M${start.x} ${start.y}A${RADIUS} ${RADIUS} 0 0 1 ${end.x} ${end.y}`;
    return (<div ref={rootRef} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={styles?.root} {...props}>
      <svg viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} className={classNames?.svg} style={styles?.svg} role={ariaLabel ? "img" : "presentation"} aria-label={ariaLabel}>
        <path d={d} fill="none" strokeWidth={thickness} strokeLinecap="round" className={classNames?.track}/>
        <path d={d} fill="none" strokeWidth={thickness} strokeLinecap="round" stroke={stroke} pathLength={100} strokeDasharray={`${ratio * 100} 100`} className={classNames?.arc}/>
        <text x={CENTER_X} y={104} textAnchor="middle" className={classNames?.readout} style={styles?.readout}>
          {format(value)}
        </text>
        {label ? (<text x={CENTER_X} y={128} textAnchor="middle" className={classNames?.label} style={styles?.label}>
            {label}
          </text>) : null}
      </svg>
    </div>);
}
