"use client";
import * as React from "react";
import { useChartInteraction, chartDimmed } from "../utils/chart-scaffold";
import { estimateTextWidth } from "../utils/chart-kit";
import { useChartPalette } from "../utils/use-chart-palette";

export interface TreemapItem {
    label: string;
    value: number;
}

export interface TreemapClassNames {
    root?: string;
    svg?: string;
    tile?: string;
    label?: string;
    readout?: string;
}

export interface TreemapStyles {
    root?: React.CSSProperties;
    svg?: React.CSSProperties;
    label?: React.CSSProperties;
}

export interface TreemapProps extends Omit<React.ComponentProps<"div">, "className"> {
    data: TreemapItem[];
    height?: number;
    valueFormatter?: (value: number) => string;
    ariaLabel?: string;
    className?: string;
    classNames?: TreemapClassNames;
    styles?: TreemapStyles;
}

const VIEW_WIDTH = 640;
const LABEL_FONT_SIZE = 12;
const LABEL_INSET = 8;
const TILE_GAP = 1;

interface Tile {
    x: number;
    y: number;
    w: number;
    h: number;
}

function worstRatio(row: number[], side: number): number {
    let sum = 0;
    let max = 0;
    let min = Infinity;
    for (const area of row) {
        sum += area;
        if (area > max)
            max = area;
        if (area < min)
            min = area;
    }
    if (!(sum > 0) || !(side > 0) || !(min > 0))
        return Infinity;
    const side2 = side * side;
    const sum2 = sum * sum;
    return Math.max((side2 * max) / sum2, sum2 / (side2 * min));
}

function squarify(areas: number[], width: number, height: number): Tile[] {
    const tiles: Tile[] = [];
    let rest = areas.slice();
    let x = 0;
    let y = 0;
    let w = width;
    let h = height;
    while (rest.length > 0 && w > 0.01 && h > 0.01) {
        const side = Math.min(w, h);
        let row: number[] = [];
        let head = 0;
        while (head < rest.length) {
            const candidate = row.concat(rest[head]);
            if (row.length > 0 && worstRatio(candidate, side) > worstRatio(row, side))
                break;
            row = candidate;
            head += 1;
        }
        rest = rest.slice(head);
        const rowArea = row.reduce((sum, area) => sum + area, 0);
        if (w >= h) {
            const column = rowArea / h;
            let cursor = y;
            for (const area of row) {
                const tileHeight = column > 0 ? area / column : 0;
                tiles.push({ x, y: cursor, w: column, h: tileHeight });
                cursor += tileHeight;
            }
            x += column;
            w -= column;
        }
        else {
            const rowHeight = rowArea / w;
            let cursor = x;
            for (const area of row) {
                const tileWidth = rowHeight > 0 ? area / rowHeight : 0;
                tiles.push({ x: cursor, y, w: tileWidth, h: rowHeight });
                cursor += tileWidth;
            }
            y += rowHeight;
            h -= rowHeight;
        }
    }
    return tiles;
}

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

export function Treemap({ data, height = 320, valueFormatter, ariaLabel, className, classNames, styles, ...props }: TreemapProps) {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const palette = useChartPalette({ count: Math.min(8, Math.max(2, data.length + 1)), mode: "mono", probeParentRef: rootRef });
    const chart = useChartInteraction();
    const format = valueFormatter ?? ((value: number) => value.toLocaleString());
    const rank = data
        .map((item, index) => ({ ...item, index }))
        .filter((item) => Number.isFinite(item.value) && item.value > 0)
        .toSorted((a, b) => b.value - a.value);
    const total = rank.reduce((sum, item) => sum + item.value, 0);
    const shades = palette.slice(1);
    const tiles = squarify(rank.map((item) => (item.value / total) * VIEW_WIDTH * height), VIEW_WIDTH, height);
    const marks = rank.map((item, order) => {
        const tile = tiles[order];
        if (!tile)
            return null;
        const x = tile.x + TILE_GAP;
        const y = tile.y + TILE_GAP;
        const w = Math.max(0, tile.w - TILE_GAP * 2);
        const h = Math.max(0, tile.h - TILE_GAP * 2);
        const showLabel = w >= 72 && h >= 30;
        const showValue = w >= 72 && h >= 52;
        const dimmed = chartDimmed(chart.hover, null, item.index, item.index) || undefined;
        return (<g key={item.label} onMouseEnter={() => chart.setHover(item.index)} onMouseLeave={() => chart.setHover(null)}>
          <rect x={x} y={y} width={w} height={h} fill={shades[order % Math.max(1, shades.length)]} data-hovered={chart.hover === item.index || undefined} data-dimmed={dimmed} className={classNames?.tile}/>
          {showLabel ? (<text x={x + LABEL_INSET} y={y + LABEL_INSET + 10} className={classNames?.label} style={styles?.label}>
              {truncate(item.label, w - LABEL_INSET * 2)}
            </text>) : null}
          {showValue ? (<text x={x + LABEL_INSET} y={y + LABEL_INSET + 28} className={classNames?.label} style={styles?.label}>
              {format(item.value)}
            </text>) : null}
        </g>);
    });
    const hovered = chart.hover !== null ? rank.find((item) => item.index === chart.hover) : undefined;
    const readout = hovered && total > 0
        ? `${hovered.label} ${format(hovered.value)} · ${((hovered.value / total) * 100).toFixed(1)}%`
        : "";
    return (<div ref={rootRef} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined} style={styles?.root} {...props}>
      <div className={classNames?.readout}>{readout}</div>
      <svg viewBox={`0 0 ${VIEW_WIDTH} ${height}`} className={classNames?.svg} style={styles?.svg} role={ariaLabel ? "img" : "presentation"} aria-label={ariaLabel}>
        {marks}
      </svg>
    </div>);
}
