"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
type Oklch = {
    l: number;
    c: number;
    h: number;
};
interface ProbedColor {
    raw: string;
    oklch: Oklch;
}
const PRIMARY_VAR = "--primary";
const BACKGROUND_VAR = "--background";
const COLOR_COUNT = 8;
const ACHROMATIC_HUE = 250;
const GOLDEN_ANGLE = 137.508;
const FAMILY_SPAN = 0.34;
const FAMILY_L_MIN = 0.15;
const FAMILY_L_MAX = 0.95;
const TAILWIND = [
    "oklch(70.4% 0.191 22.216)",
    "oklch(79.2% 0.209 151.711)",
    "oklch(70.7% 0.165 254.624)",
    "oklch(75% 0.183 55.934)",
    "oklch(78.9% 0.154 211.53)",
    "oklch(70.2% 0.183 293.541)",
    "oklch(82.8% 0.189 84.429)",
    "oklch(71.8% 0.202 349.761)",
];
export type ChartPaletteMode = "fixed" | "mono";
export interface ChartPaletteOptions {
    mode?: ChartPaletteMode;
    defaultMode?: ChartPaletteMode;
    count?: number;
    probeParentRef?: RefObject<HTMLElement | null>;
}
const BLACK: Oklch = { l: 0, c: 0, h: 0 };
const BLACK_PROBE: ProbedColor = { raw: "#000000", oklch: BLACK };
const PAPER_PROBE: ProbedColor = { raw: "oklch(100% 0 none)", oklch: { l: 1, c: 0, h: 0 } };
function srgbToOklch(r: number, g: number, b: number): Oklch {
    const lin = (v: number) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    const R = lin(r);
    const G = lin(g);
    const B = lin(b);
    const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
    const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
    const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
    const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
    const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const Bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    const c = Math.sqrt(A * A + Bb * Bb);
    let h = (Math.atan2(Bb, A) * 180) / Math.PI;
    if (h < 0)
        h += 360;
    return { l: L, c, h };
}
function oklchToSrgb({ l, c, h }: Oklch): [
    number,
    number,
    number
] {
    const rad = (h * Math.PI) / 180;
    const a = c * Math.cos(rad);
    const b = c * Math.sin(rad);
    const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = l - 0.0894841775 * a - 1.291485548 * b;
    const L = l_ * l_ * l_;
    const M = m_ * m_ * m_;
    const S = s_ * s_ * s_;
    return [
        4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
        -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
        -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
    ];
}
function inGamut(rgb: [
    number,
    number,
    number
]): boolean {
    return rgb.every((v) => v >= -1e-4 && v <= 1 + 1e-4);
}
function clampChroma(color: Oklch): Oklch {
    if (inGamut(oklchToSrgb(color)))
        return color;
    let low = 0;
    let high = color.c;
    for (let i = 0; i < 16; i++) {
        const mid = (low + high) / 2;
        if (inGamut(oklchToSrgb({ ...color, c: mid }))) {
            low = mid;
        }
        else {
            high = mid;
        }
    }
    return { ...color, c: low };
}
function toOklch(color: Oklch): string {
    return `oklch(${color.l.toFixed(3)} ${color.c.toFixed(3)} ${color.h.toFixed(1)})`;
}
function parseOklch(value: string): Oklch | null {
    const match = value.match(/^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*(?:\/\s*[\d.]+%?)?\s*\)$/u);
    if (!match)
        return null;
    const l = match[1].endsWith("%") ? parseFloat(match[1]) / 100 : parseFloat(match[1]);
    return { l, c: parseFloat(match[2]), h: parseFloat(match[3]) };
}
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
function readVarColor(name: string, parent?: HTMLElement | null, fallback: ProbedColor = BLACK_PROBE): ProbedColor {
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
function buildFixed(primary: Oklch, count: number): string[] {
    const colors = TAILWIND.slice(0, count);
    const hueBase = primary.c > 1e-4 ? primary.h : ACHROMATIC_HUE;
    const chroma = Math.min(Math.max(primary.c, 0.14), 0.28);
    const lMid = 0.52;
    const lAlt = 0.09;
    for (let i = colors.length; i < count; i++) {
        const h = (hueBase + (i - colors.length) * GOLDEN_ANGLE) % 360;
        const l = Math.min(0.85, Math.max(0.3, lMid + ((i - colors.length) % 2 === 0 ? -lAlt : lAlt)));
        colors.push(toOklch(clampChroma({ l, c: chroma, h })));
    }
    return colors;
}
function buildFamilyRamp(primary: ProbedColor, background: Oklch, count: number): string[] {
    const base = primary.oklch;
    const hue = base.c > 1e-4 ? base.h : ACHROMATIC_HUE;
    const direction = background.l > 0.5 ? 1 : -1;
    const towardBackground = base.l + direction * FAMILY_SPAN;
    const weakL = towardBackground > FAMILY_L_MAX || towardBackground < FAMILY_L_MIN
        ? base.l - direction * FAMILY_SPAN
        : towardBackground;
    const colors: string[] = [];
    for (let i = 0; i < count; i++) {
        const t = count === 1 ? 1 : i / (count - 1);
        if (t === 1) {
            colors.push(primary.raw);
            continue;
        }
        const l = weakL + (base.l - weakL) * t;
        colors.push(toOklch(clampChroma({
            l: Math.min(FAMILY_L_MAX, Math.max(FAMILY_L_MIN, l)),
            c: base.c * (0.35 + 0.65 * t),
            h: hue,
        })));
    }
    return colors;
}
function computePalette(mode: ChartPaletteMode, count: number, parent?: HTMLElement | null): string[] {
    const primary = readVarColor(PRIMARY_VAR, parent);
    if (mode === "mono")
        return buildFamilyRamp(primary, readVarColor(BACKGROUND_VAR, parent, PAPER_PROBE).oklch, count);
    return buildFixed(primary.oklch, count);
}
function sameColors(a: string[], b: string[]): boolean {
    return a.length === b.length && a.every((color, i) => color === b[i]);
}
function readPaletteMode(parent?: HTMLElement | null): ChartPaletteMode | null {
    if (!parent || typeof getComputedStyle !== "function")
        return null;
    const value = getComputedStyle(parent).getPropertyValue("--chart-palette-mode").trim();
    return value === "fixed" || value === "mono" ? value : null;
}
function resolveMode(explicit: ChartPaletteMode | null, count: number, defaultMode: ChartPaletteMode | undefined): ChartPaletteMode {
    return explicit ?? (count === 1 ? "mono" : defaultMode ?? "fixed");
}
export function useChartPalette(options?: ChartPaletteOptions): string[] {
    const mode = options?.mode;
    const defaultMode = options?.defaultMode;
    const count = Math.max(1, options?.count ?? COLOR_COUNT);
    const probeParentRef = options?.probeParentRef;
    const [palette, setPalette] = useState<string[]>(() => buildFixed(BLACK, count));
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
    const [shades, setShades] = useState<string[]>(() => buildFamilyRamp(BLACK_PROBE, PAPER_PROBE.oklch, count));
    const shadesRef = useRef(shades);
    useEffect(() => {
        shadesRef.current = shades;
    });
    useEffect(() => {
        const resolve = () => buildFamilyRamp(readVarColor(PRIMARY_VAR), readVarColor(BACKGROUND_VAR, undefined, PAPER_PROBE).oklch, count);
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
