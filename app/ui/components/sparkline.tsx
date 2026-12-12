"use client";
import * as React from "react";
import { useChartPalette } from "../utils/use-chart-palette";
import { areaPath, linePath, scaleLinear } from "../utils/chart-kit";
import { type ChartPoint } from "../utils/chart-kit";
export type SparklineVariant = "line" | "area" | "bar";
export type SparklineTone = "chart" | "current" | "trend";
export interface SparklineProps extends Omit<React.ComponentProps<"svg">, "className"> {
    data: number[];
    variant?: SparklineVariant;
    smooth?: boolean;
    tone?: SparklineTone;
    className?: string;
    classNames?: {
        bar?: string;
        area?: string;
        line?: string;
    };
}
export function Sparkline({ data, variant = "line", smooth = false, tone = "chart", className, classNames, ...props }: SparklineProps) {
    const palette = useChartPalette({ count: 1, defaultMode: "mono" });
    const color = tone === "chart" ? palette[0] : "currentColor";
    const geometry = React.useMemo(() => {
        const values = data.length > 0 ? data : [0, 0];
        const [min, max] = values.reduce<[number, number]>(([lo, hi], value) => [value < lo ? value : lo, value > hi ? value : hi], [Infinity, -Infinity]);
        const y = scaleLinear([min, max], [29, 3]);
        if (variant === "bar") {
            const slot = 100 / values.length;
            const barWidth = Math.max(0.5, slot * 0.7);
            return {
                kind: "bar" as const,
                bars: values.map((value, i) => {
                    const top = y(value);
                    const barTone = i === 0 || value >= values[i - 1] ? "up" as const : "down" as const;
                    return { x: i * slot + (slot - barWidth) / 2, y: top, width: barWidth, height: Math.max(0.5, 32 - top), tone: barTone };
                }),
            };
        }
        const stepX = 100 / Math.max(1, values.length - 1);
        const points: ChartPoint[] = values.map((value, i) => ({ x: i * stepX, y: y(value) }));
        const n = values.length;
        let sumX = 0;
        let sumY = 0;
        let sumXY = 0;
        let sumXX = 0;
        for (let i = 0; i < n; i += 1) {
            sumX += i;
            sumY += values[i];
            sumXY += i * values[i];
            sumXX += i * i;
        }
        const denominator = n * sumXX - sumX * sumX;
        const slope = denominator === 0 ? 0 : (n * sumXY - sumX * sumY) / denominator;
        return {
            kind: "path" as const,
            line: linePath(points, smooth),
            area: variant === "area" ? areaPath(points, 31, smooth) : null,
            tone: slope < 0 ? "down" as const : "up" as const,
        };
    }, [data, variant, smooth]);
    return (<svg viewBox="0 0 100 32" preserveAspectRatio="none" className={className} {...props}>
      {geometry.kind === "bar"
            ? geometry.bars.map((bar) => (<rect key={bar.x} x={bar.x} y={bar.y} width={bar.width} height={bar.height} fill={color} data-tone={tone === "trend" ? bar.tone : undefined} className={classNames?.bar}/>))
            : (<>
          {geometry.area !== null && (<path d={geometry.area} fill={color} fillOpacity={0.15} data-tone={tone === "trend" ? geometry.tone : undefined} className={classNames?.area}/>)}
          <path d={geometry.line} fill="none" stroke={color} vectorEffect="non-scaling-stroke" data-tone={tone === "trend" ? geometry.tone : undefined} className={classNames?.line}/>
        </>)}
    </svg>);
}
