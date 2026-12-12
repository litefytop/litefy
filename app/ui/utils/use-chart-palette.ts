"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
    anchoredSeries,
    buildSeries,
    fixedCodes,
    parseOklch,
    srgbToOklch,
    type Oklch,
} from "./chart-codes";
interface ProbedColor {
    raw: string;
    oklch: Oklch;
}
const CHART_VAR = "--chart";
const BACKGROUND_VAR = "--background";
const COLOR_COUNT = 8;
const ANCHOR_FALLBACK = "oklch(54.6% 0.245 262.881)";
export type ChartPaletteMode = "fixed" | "anchored" | "mono";
export interface ChartPaletteOptions {
    mode?: ChartPaletteMode;
    defaultMode?: ChartPaletteMode;
    count?: number;
    probeParentRef?: RefObject<HTMLElement | null>;
}
const BLACK: Oklch = { l: 0, c: 0, h: 0 };
const PAPER_PROBE: ProbedColor = { raw: "oklch(100% 0 none)", oklch: { l: 1, c: 0, h: 0 } };
const ANCHOR_PROBE: ProbedColor = { raw: ANCHOR_FALLBACK, oklch: parseOklch(ANCHOR_FALLBACK) ?? BLACK };
function parseRgbComponent(raw: string): number {
    const v = raw.trim();
    if (v.endsWith("%"))
        return parseFloat(v) / 100;
    return parseFloat(v) / 255;
}
function parseRgb(value: string): Oklch | null {
    const match = value.match(/^rgba?\(([^)]+)\)$/u);
    if (!match)
        return null;
    const parts = match[1].split(/[\s,/]+/u).filter(Boolean);
    if (parts.length < 3)
        return null;
    return srgbToOklch(parseRgbComponent(parts[0]), parseRgbComponent(parts[1]), parseRgbComponent(parts[2]));
}
function parseSrgbColor(value: string): Oklch | null {
    const match = value.match(/^color\(srgb\s+([\d.]+%?)\s+([\d.]+%?)\s+([\d.]+%?)\s*\)/u);
    if (!match)
        return null;
    const parse = (raw: string) => (raw.endsWith("%") ? parseFloat(raw) / 100 : parseFloat(raw));
    return srgbToOklch(parse(match[1]), parse(match[2]), parse(match[3]));
}
function parseHex(value: string): Oklch | null {
    const match = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/iu);
    if (!match)
        return null;
    const raw = match[1];
    const full = raw.length === 3 ? raw.split("").map((c) => c + c).join("") : raw;
    return srgbToOklch(parseInt(full.slice(0, 2), 16) / 255, parseInt(full.slice(2, 4), 16) / 255, parseInt(full.slice(4, 6), 16) / 255);
}
function parseColor(value: string): Oklch | null {
    return parseOklch(value) ?? parseRgb(value) ?? parseSrgbColor(value) ?? parseHex(value);
}
function readVarColor(name: string, parent?: HTMLElement | null, fallback: ProbedColor = ANCHOR_PROBE): ProbedColor {
    if (typeof document === "undefined")
        return fallback;
    const probe = document.createElement("span");
    probe.style.display = "none";
    probe.style.color = `var(${name}, ${fallback.raw})`;
    (parent ?? document.body).append(probe);
    const computed = getComputedStyle(probe).color;
    probe.remove();
    const normalized = computed.replaceAll(/\bnone\b/gu, "0");
    const parsed = parseColor(normalized);
    return parsed ? { raw: normalized, oklch: parsed } : fallback;
}
function computePalette(mode: ChartPaletteMode, count: number, parent?: HTMLElement | null): string[] {
    /* 图表取色的唯一锚是 `--chart`（品牌可以无彩，图表不许；编辑器按档可改）。
       三档的色值一律来自 chart-codes 的固定色码，不做插值（用户定 2026-12-12）。 */
    const chart = readVarColor(CHART_VAR, parent, ANCHOR_PROBE);
    if (mode === "mono")
        return buildSeries(chart.oklch, readVarColor(BACKGROUND_VAR, parent, PAPER_PROBE).oklch, count);
    if (mode === "anchored")
        return anchoredSeries(chart.oklch, count);
    return fixedCodes(chart.oklch, count);
}
function sameColors(a: string[], b: string[]): boolean {
    return a.length === b.length && a.every((color, i) => color === b[i]);
}
function readPaletteMode(parent?: HTMLElement | null): ChartPaletteMode | null {
    if (!parent || typeof getComputedStyle !== "function")
        return null;
    const value = getComputedStyle(parent).getPropertyValue("--chart-palette-mode").trim();
    return value === "fixed" || value === "anchored" || value === "mono" ? value : null;
}
function resolveMode(explicit: ChartPaletteMode | null, count: number, defaultMode: ChartPaletteMode | undefined): ChartPaletteMode {
    return explicit ?? (count === 1 ? "mono" : defaultMode ?? "fixed");
}
export function useChartPalette(options?: ChartPaletteOptions): string[] {
    const mode = options?.mode;
    const defaultMode = options?.defaultMode;
    const count = Math.max(1, options?.count ?? COLOR_COUNT);
    const probeParentRef = options?.probeParentRef;
    const [palette, setPalette] = useState<string[]>(() => fixedCodes(BLACK, count));
    useEffect(() => {
        const apply = () => {
            const parent = probeParentRef?.current ?? null;
            const next = computePalette(resolveMode(mode ?? readPaletteMode(parent), count, defaultMode), count, parent);
            setPalette((prev) => (sameColors(prev, next) ? prev : next));
        };
        apply();
        const observer = new MutationObserver(apply);
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class", "style"],
        });
        return () => observer.disconnect();
    }, [mode, defaultMode, count, probeParentRef]);
    return palette;
}
export function useSameFamilyShades(count: number): string[] {
    const [shades, setShades] = useState<string[]>(() => buildSeries(ANCHOR_PROBE.oklch, PAPER_PROBE.oklch, count));
    const shadesRef = useRef(shades);
    useEffect(() => {
        shadesRef.current = shades;
    });
    useEffect(() => {
        const resolve = () => buildSeries(readVarColor(CHART_VAR, undefined, ANCHOR_PROBE).oklch, readVarColor(BACKGROUND_VAR, undefined, PAPER_PROBE).oklch, count);
        const next = resolve();
        if (!sameColors(shadesRef.current, next)) {
            shadesRef.current = next;
            setShades(next);
        }
        const observer = new MutationObserver(() => {
            const recomputed = resolve();
            setShades((prev) => (sameColors(prev, recomputed) ? prev : recomputed));
        });
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ["class", "style"],
        });
        return () => observer.disconnect();
    }, [count]);
    return shades;
}
