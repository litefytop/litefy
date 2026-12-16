"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { TAILWIND_FAMILIES, TAILWIND_SHADES, type PaletteShade } from "./tailwind-palette";

export interface Oklch {
  l: number;
  c: number;
  h: number;
}

export function srgbToOklch(r: number, g: number, b: number): Oklch {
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
  if (h < 0) h += 360;
  return { l: L, c, h };
}

export function oklchToSrgb({ l, c, h }: Oklch): [number, number, number] {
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

function inGamut(rgb: [number, number, number]): boolean {
  return rgb.every((v) => v >= -1e-4 && v <= 1 + 1e-4);
}

export function clampChroma(color: Oklch): Oklch {
  if (inGamut(oklchToSrgb(color))) return color;
  let low = 0;
  let high = color.c;
  for (let i = 0; i < 16; i++) {
    const mid = (low + high) / 2;
    if (inGamut(oklchToSrgb({ ...color, c: mid }))) low = mid;
    else high = mid;
  }
  return { ...color, c: low };
}

export function relativeLuminance({ l, c, h }: Oklch): number {
  const [r, g, b] = oklchToSrgb({ l, c, h }).map((v) => Math.min(1, Math.max(0, v)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: Oklch, b: Oklch): number {
  const ya = relativeLuminance(a);
  const yb = relativeLuminance(b);
  return (Math.max(ya, yb) + 0.05) / (Math.min(ya, yb) + 0.05);
}

export function parseOklch(value: string): Oklch | null {
  const match = value.match(
    /^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*(?:\/\s*[\d.]+%?)?\s*\)$/u,
  );
  if (!match) return null;
  const l = match[1].endsWith("%") ? parseFloat(match[1]) / 100 : parseFloat(match[1]);
  return { l, c: parseFloat(match[2]), h: parseFloat(match[3]) };
}

export interface ChartCode {
  family: string;
  shade: PaletteShade;
  value: string;
  oklch: Oklch;
}

export const CHART_CODES: ChartCode[] = /* @__PURE__ */ TAILWIND_FAMILIES.flatMap((family) =>
  TAILWIND_SHADES.map((shade) => {
    const value = family.shades[shade];
    return {
      family: family.key,
      shade,
      value,
      oklch: parseOklch(value) ?? { l: 0.5, c: 0, h: 0 },
    };
  }),
);

export function codesOfFamily(family: string): ChartCode[] {
  return CHART_CODES.filter((code) => code.family === family).toSorted(
    (a, b) => TAILWIND_SHADES.indexOf(a.shade) - TAILWIND_SHADES.indexOf(b.shade),
  );
}

function hueGap(a: number, b: number): number {
  const diff = Math.abs(a - b) % 360;
  return diff > 180 ? 360 - diff : diff;
}

const FAMILY_HUE = /* @__PURE__ */ new Map<string, number>(
  TAILWIND_FAMILIES.map(
    (family) => [family.key, parseOklch(family.shades[600])?.h ?? 0] as [string, number],
  ),
);
const FAMILY_CHROMA = /* @__PURE__ */ new Map<string, number>(
  TAILWIND_FAMILIES.map(
    (family) => [family.key, parseOklch(family.shades[600])?.c ?? 0] as [string, number],
  ),
);
const SATURATED_CHROMA = 0.05;

const HUE_WEIGHT = 0.03;

export function nearestCode(color: Oklch): ChartCode {
  const chromaWeight = color.c > 0.02 ? 1 : 0;
  let best = CHART_CODES[0];
  let bestCost = Number.POSITIVE_INFINITY;
  for (const code of CHART_CODES) {
    const cost =
      hueGap(code.oklch.h, color.h) * HUE_WEIGHT * chromaWeight +
      Math.abs(code.oklch.l - color.l) +
      Math.abs(code.oklch.c - color.c) * 0.5;
    if (cost < bestCost) {
      bestCost = cost;
      best = code;
    }
  }
  return best;
}

export function neighborFamilies(family: string, count = 2): string[] {
  const hue = FAMILY_HUE.get(family) ?? 0;
  const colorful = (FAMILY_CHROMA.get(family) ?? 0) >= SATURATED_CHROMA;
  return TAILWIND_FAMILIES.map((entry) => entry.key)
    .filter((key) => key !== family)
    .filter((key) => !colorful || (FAMILY_CHROMA.get(key) ?? 0) >= SATURATED_CHROMA)
    .toSorted(
      (a, b) => hueGap(FAMILY_HUE.get(a) ?? 0, hue) - hueGap(FAMILY_HUE.get(b) ?? 0, hue),
    )
    .slice(0, count);
}

const GROUP_SIZE = 5;
const DARK_MIN_RATIO = 2;
const DARK_MAX_RATIO = 8;
const LIGHT_MIN_RATIO = 1.5;
const ANCHOR_NEAR_GAP = 40;

function meetsFloor(background: Oklch, color: Oklch): boolean {
  const ratio = contrastRatio(color, background);
  return background.l >= 0.5 ? ratio >= LIGHT_MIN_RATIO : ratio >= DARK_MIN_RATIO;
}

function inBand(background: Oklch, color: Oklch): boolean {
  const ratio = contrastRatio(color, background);
  return background.l >= 0.5 ? ratio >= LIGHT_MIN_RATIO : ratio >= DARK_MIN_RATIO && ratio <= DARK_MAX_RATIO;
}

function shadeIndex(shade: PaletteShade): number {
  return TAILWIND_SHADES.indexOf(shade);
}

function fitInFamily(
  family: string,
  from: PaletteShade,
  dir: number,
  background: Oklch,
): ChartCode | null {
  const codes = codesOfFamily(family);
  const start = codes.findIndex((code) => code.shade === from);
  if (start < 0) return null;
  for (const direction of [dir, -dir]) {
    for (let step = 0; step < TAILWIND_SHADES.length; step++) {
      const index = start + step * direction;
      if (index < 0 || index >= codes.length) break;
      if (inBand(background, codes[index].oklch)) return codes[index];
    }
  }
  return null;
}

const MIN_L_GAP = 0.025;

function pushUnique(out: ChartCode[], code: ChartCode | null) {
  if (!code) return;
  if (out.some((entry) => entry.value === code.value)) return;
  if (out.some((entry) => Math.abs(entry.oklch.l - code.oklch.l) < MIN_L_GAP)) return;
  out.push(code);
}

function buildGroup(
  step: ChartCode,
  background: Oklch,
  usedFamilies: Set<string>,
  isAnchor: boolean,
): ChartCode[] {
  const group: ChartCode[] = [];
  const dir =
    background.l >= 0.5 ? (step.oklch.l >= 0.5 ? 1 : -1) : step.oklch.l <= 0.7 ? -1 : 1;
  const floorOk = isAnchor ? meetsFloor(background, step.oklch) : inBand(background, step.oklch);
  const lead = floorOk ? step : fitInFamily(step.family, step.shade, dir, background);
  usedFamilies.add(step.family);
  if (!lead) return group;
  pushUnique(group, lead);

  const start = shadeIndex(step.shade);
  for (let offset = 1; offset < TAILWIND_SHADES.length && group.length < GROUP_SIZE; offset++) {
    for (const direction of [dir, -dir]) {
      if (group.length >= GROUP_SIZE) break;
      const index = start + offset * direction;
      if (index < 0 || index >= TAILWIND_SHADES.length) continue;
      const code = codeAt(step.family, TAILWIND_SHADES[index]);
      if (code && inBand(background, code.oklch)) pushUnique(group, code);
    }
  }

  for (const neighbor of neighborFamilies(step.family, 2)) {
    if (group.length >= GROUP_SIZE) break;
    const code = fitInFamily(neighbor, step.shade, dir, background);
    if (!code) continue;
    pushUnique(group, code);
    usedFamilies.add(neighbor);
  }
  return group;
}

const FIXED_FAMILIES = ["red", "green", "blue", "orange", "cyan", "violet", "amber", "pink"];
const SHADE_400 = 400 as PaletteShade;

export function codeAt(family: string, shade: PaletteShade): ChartCode | null {
  return codesOfFamily(family).find((code) => code.shade === shade) ?? null;
}

export function fixedCodes(anchor: Oklch, count: number): string[] {
  const base = FIXED_FAMILIES.map((family) => codeAt(family, SHADE_400)?.value).filter(
    (value): value is string => Boolean(value),
  );
  if (count <= base.length) return base.slice(0, count);
  const overflow = neighborFamilies(nearestCode(anchor).family, TAILWIND_FAMILIES.length)
    .map((family) => codeAt(family, SHADE_400)?.value)
    .filter((value): value is string => typeof value === "string" && !base.includes(value));
  return [...base, ...overflow.slice(0, count - base.length)];
}

export function anchoredSeries(anchorOklch: Oklch, count: number): string[] {
  const anchor = nearestCode(anchorOklch);
  if (count <= 1) return [anchor.value];
  const ranked = CHART_CODES.filter((code) => code.shade === SHADE_400 && code.value !== anchor.value)
    .map((code) => ({ code, gap: hueGap(code.oklch.h, anchor.oklch.h) }))
    .toSorted((a, b) => a.gap - b.gap);
  const distinct = ranked.filter((entry) => entry.gap >= ANCHOR_NEAR_GAP);
  const similar = ranked.filter((entry) => entry.gap >= 1 && entry.gap < ANCHOR_NEAR_GAP);
  return [
    anchor.value,
    ...[...distinct, ...similar].slice(0, count - 1).map((entry) => entry.code.value),
  ];
}

export function buildSeries(anchorOklch: Oklch, background: Oklch, count: number): string[] {
  const anchor = nearestCode(anchorOklch);
  const out: string[] = [];
  const usedFamilies = new Set<string>();
  let step: ChartCode | null = anchor;
  let isAnchor = true;
  while (out.length < count && step) {
    const group = buildGroup(step, background, usedFamilies, isAnchor);
    isAnchor = false;
    for (const code of group) {
      if (out.length >= count) break;
      if (!out.includes(code.value)) out.push(code.value);
    }
    const nextFamily: string | null =
      neighborFamilies(step.family, TAILWIND_FAMILIES.length).find(
        (family) => !usedFamilies.has(family),
      ) ?? null;
    const nextStep: ChartCode | null = nextFamily
      ? codeAt(nextFamily, step.shade) ?? codeAt(nextFamily, 500 as PaletteShade)
      : null;
    step = nextStep;
  }
  for (let i = 0; out.length < count; i++) {
    out.push(out[i % Math.max(1, out.length)] ?? anchor.value);
  }
  return out;
}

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