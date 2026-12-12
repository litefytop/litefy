/* 图表取色的固定色码池：Tailwind 22 族 × 11 档（与编辑器颜色墙同读 tailwind-palette），
   把任意锚值落成色码，并给出「锚 → 相邻族同档 → 同族明度邻档」的档序列。
   规则正本见 .agents/blueprints/ui/utils/chart-codes.md（用户定 2026-12-12：只许在固定色码里选）。 */
import { TAILWIND_FAMILIES, TAILWIND_SHADES, type PaletteShade } from "./tailwind-palette";

export interface Oklch {
  l: number;
  c: number;
  h: number;
}

/* ── 色彩度量 ── */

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

/* oklch 直接转线性 sRGB（WCAG 亮度与色域裁剪共用）。 */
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

/* ── 码表 ── */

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

/* 族坐标取该族 600 档的色相与彩度：600 是图表锚的默认档，彩度也最稳。 */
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

/* 锚落码：色相角距压过明度，避免把蓝映射到青；同族内再挑最近明度档。 */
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
  /* 锚是有彩族时跳过灰族（slate / gray 的色相贴在蓝上，但它是灰，不配当"相邻色"）。 */
  const colorful = (FAMILY_CHROMA.get(family) ?? 0) >= SATURATED_CHROMA;
  return TAILWIND_FAMILIES.map((entry) => entry.key)
    .filter((key) => key !== family)
    .filter((key) => !colorful || (FAMILY_CHROMA.get(key) ?? 0) >= SATURATED_CHROMA)
    .toSorted(
      (a, b) => hueGap(FAMILY_HUE.get(a) ?? 0, hue) - hueGap(FAMILY_HUE.get(b) ?? 0, hue),
    )
    .slice(0, count);
}

/* ── 档序 ── */

const GROUP_SIZE = 5;
const DARK_MIN_RATIO = 2;
const DARK_MAX_RATIO = 8;
const LIGHT_MIN_RATIO = 1.5;
const ANCHOR_NEAR_GAP = 40;

/* 对底闸：暗底要亮得出来又不刺眼，亮底只封下限。首档只核下限（锚本身够亮就保留，不压高光）。 */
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

/* 族内先沿 dir 找第一枚过闸的档，找不到再翻另一侧；仍找不到回 null。 */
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

/* 同组内明度至少错开这么多，暖色同明度挨在一起会糊成一片（用户定 2026-12-12）。 */
const MIN_L_GAP = 0.025;

function pushUnique(out: ChartCode[], code: ChartCode | null) {
  if (!code) return;
  if (out.some((entry) => entry.value === code.value)) return;
  if (out.some((entry) => Math.abs(entry.oklch.l - code.oklch.l) < MIN_L_GAP)) return;
  out.push(code);
}

/* 一组 5 个：同色相明度阶梯（靠明度差区分，暖色也不会糊在一起），
   同族可辨档不够时才用相邻色相补。锚组只核下限；后组若整族都过不了带，返回空组让调用方换族。 */
function buildGroup(
  step: ChartCode,
  background: Oklch,
  usedFamilies: Set<string>,
  isAnchor: boolean,
): ChartCode[] {
  const group: ChartCode[] = [];
  /* 方向：亮底默认向深（白底要压暗才清楚），但锚本身已经很深（L < 0.5）时改向浅，
     免得整条阶梯挤到近黑；暗底相反——默认向亮，锚已经很高（L > 0.7）时向深。 */
  const dir =
    background.l >= 0.5 ? (step.oklch.l >= 0.5 ? 1 : -1) : step.oklch.l <= 0.7 ? -1 : 1;
  const floorOk = isAnchor ? meetsFloor(background, step.oklch) : inBand(background, step.oklch);
  const lead = floorOk ? step : fitInFamily(step.family, step.shade, dir, background);
  usedFamilies.add(step.family);
  if (!lead) return group;
  pushUnique(group, lead);

  /* 明度邻档按「先 dir 侧一步、再另一侧一步」交替取，相邻两档至少差一个档位。 */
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

  /* 同族可辨档不够（夜间深档会沉底）才借相邻色相，且只借能过带的档。 */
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

/* fixed 分类色板：8 个交错色相（400 档）打底，超出按角距从族表补 400 档。 */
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

/* anchored 分类色板：首档锚码，其余族表 400 档按角距由近到远；同色相剔除、过近垫后。 */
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

/* mono 阶梯：按组铺开，组与组之间换未用族，色相用尽后循环已用序列。 */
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
