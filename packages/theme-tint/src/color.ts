/* OKLCH parsing, luminance and contrast — self-contained on purpose: the engine
   ships as its own package and must not import site code. The site's
   `app/lib/color.ts` keeps its broader CSS-colour parser for labels and copy
   helpers; both answer the same oklab → sRGB matrix. */

export interface Oklch {
  l: number;
  c: number;
  h: number;
}

const OKLCH = /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+|none)\s+([\d.]+|none)\s*(?:\/.*)?\)$/iu;

export function parseOklch(input: string): Oklch | null {
  const match = OKLCH.exec((input ?? "").trim());
  if (!match) return null;
  const l = Number.parseFloat(match[1]);
  if (!Number.isFinite(l)) return null;
  return {
    l: match[2] === "%" ? l / 100 : l,
    c: match[3] === "none" ? 0 : Number.parseFloat(match[3]),
    h: match[4] === "none" ? 0 : Number.parseFloat(match[4]),
  };
}

export function formatOklch({ l, c, h }: Oklch): string {
  const light = Math.min(1, Math.max(0, l));
  const chroma = Math.max(0, c);
  const hue = ((h % 360) + 360) % 360;
  return `oklch(${(light * 100).toFixed(2)}% ${chroma.toFixed(4)} ${hue.toFixed(2)})`;
}

export function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function linearToSrgb(c: number): number {
  return c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;
}

function srgbToLinear(c: number): number {
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

function oklabToLinearRgb(l: number, a: number, b: number): [number, number, number] {
  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.291485548 * b;
  const l3 = l_ * l_ * l_;
  const m3 = m_ * m_ * m_;
  const s3 = s_ * s_ * s_;
  return [
    4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3,
    -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3,
    -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3,
  ];
}

export function oklchToRgb(color: Oklch): [number, number, number] {
  const hue = (color.h * Math.PI) / 180;
  const [r, g, b] = oklabToLinearRgb(color.l, color.c * Math.cos(hue), color.c * Math.sin(hue));
  return [clamp01(linearToSrgb(clamp01(r))), clamp01(linearToSrgb(clamp01(g))), clamp01(linearToSrgb(clamp01(b)))];
}

/* WCAG relative luminance, straight off the linear-light channels. */
export function luminance(color: Oklch): number {
  const hue = (color.h * Math.PI) / 180;
  const [r, g, b] = oklabToLinearRgb(color.l, color.c * Math.cos(hue), color.c * Math.sin(hue));
  const channel = (value: number) => clamp01(value);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function contrastRatio(a: Oklch, b: Oklch): number {
  const la = luminance(a);
  const lb = luminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

/* sRGB 0–1 channels → OKLCH, for colour pickers normalising a hex input. */
export function srgbToOklch(r: number, g: number, b: number): Oklch {
  const [lr, lg, lb] = [srgbToLinear(clamp01(r)), srgbToLinear(clamp01(g)), srgbToLinear(clamp01(b))];
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const okL = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const okA = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const okB = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const chroma = Math.sqrt(okA * okA + okB * okB);
  const hue = (Math.atan2(okB, okA) * 180) / Math.PI;
  return { l: okL, c: chroma, h: hue < 0 ? hue + 360 : hue };
}
