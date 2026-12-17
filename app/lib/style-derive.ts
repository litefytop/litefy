import {
  clamp01,
  contrastRatio,
  formatOklch,
  parseOklch,
  type Oklch,
} from "./style-color";
import {
  FACTORY_CHART,
  FACTORY_FONT_MONO,
  FACTORY_FONT_SANS,
  FACTORY_RADIUS_BASE,
  FACTORY_SHADOW_INK_DARK,
  FACTORY_SHADOW_INK_LIGHT,
  FACTORY_SHADOW_SERIES,
  FACTORY_SHELF_DARK,
  FACTORY_SHELF_LIGHT,
} from "./factory-snapshot.gen";

export type ThemeMode = "light" | "dark";

export const SHADOW_SERIES = ["soft", "halo", "glow", "inner", "layered", "elevation"] as const;
export type ShadowSeries = (typeof SHADOW_SERIES)[number];

export interface StyleShelf {
  primary: string;
  muted: string;
  accent: string;
  background: string;
}

export interface CustomStyleSnapshot {
  version: 2;
  colors: { light: StyleShelf; dark?: StyleShelf };
  chart?: { light: string; dark?: string };
  radius: { base: string };
  shadow: { series: ShadowSeries; color: string; darkColor?: string };
  fonts: { sans: string; mono: string };
}

export const CUSTOM_STYLE_KEY = "custom-style";
export const CUSTOM_STYLE_LAYER_ID = "custom-style-layer";
export const CUSTOM_STYLE_VERSION = 2;
const CUSTOM_STYLE_EVENT = "custom-style-change";

export const INK: Oklch = { l: 0.145, c: 0, h: 0 };
export const PAPER: Oklch = { l: 0.985, c: 0, h: 0 };
const INK_LITERAL = "oklch(14.5% 0 none)";
const PAPER_LITERAL = "oklch(98.5% 0 none)";
export const DEFAULT_SHADOW_INK = "oklch(20.5% 0 none)";
export const DEFAULT_DARK_SHADOW_INK = FACTORY_SHADOW_INK_DARK;

export const DARK_SHELF: StyleShelf = { ...FACTORY_SHELF_DARK };

export const CHART_ANCHOR = FACTORY_CHART;

export const FACTORY_SNAPSHOT: CustomStyleSnapshot = {
  version: CUSTOM_STYLE_VERSION,
  colors: {
    light: { ...FACTORY_SHELF_LIGHT },
    dark: { ...FACTORY_SHELF_DARK },
  },
  radius: { base: FACTORY_RADIUS_BASE },
  shadow: { series: FACTORY_SHADOW_SERIES, color: FACTORY_SHADOW_INK_LIGHT, darkColor: FACTORY_SHADOW_INK_DARK },
  chart: { light: CHART_ANCHOR, dark: CHART_ANCHOR },
  fonts: {
    sans: FACTORY_FONT_SANS,
    mono: FACTORY_FONT_MONO,
  },
};

function isValidShelf(value: unknown): value is StyleShelf {
  if (!value || typeof value !== "object") return false;
  const shelf = value as Record<string, unknown>;
  return (["primary", "muted", "accent", "background"] as const).every(
    (key) => typeof shelf[key] === "string" && parseOklch(shelf[key] as string) !== null,
  );
}

export function isCustomStyleSnapshot(value: unknown): value is CustomStyleSnapshot {
  if (!value || typeof value !== "object") return false;
  const s = value as Partial<CustomStyleSnapshot>;
  if (s.version !== CUSTOM_STYLE_VERSION) return false;
  const radius = s.radius as Record<string, unknown> | undefined;
  const shadow = s.shadow as Record<string, unknown> | undefined;
  const fonts = s.fonts as Record<string, unknown> | undefined;
  if (!radius || !shadow || !fonts) return false;
  if (!isValidShelf(s.colors?.light)) return false;
  if (s.colors?.dark !== undefined && !isValidShelf(s.colors.dark)) return false;
  if (typeof radius.base !== "string") return false;
  if (!SHADOW_SERIES.includes(shadow.series as ShadowSeries)) return false;
  if (
    shadow.color !== undefined &&
    (typeof shadow.color !== "string" || !parseOklch(shadow.color))
  ) {
    return false;
  }
  if (
    shadow.darkColor !== undefined &&
    (typeof shadow.darkColor !== "string" || !parseOklch(shadow.darkColor))
  ) {
    return false;
  }
  const chart = s.chart as Record<string, unknown> | undefined;
  if (chart !== undefined) {
    if (!chart || typeof chart !== "object") return false;
    for (const key of ["light", "dark"] as const) {
      const slot = chart[key];
      if (slot === undefined && key === "dark") continue;
      if (typeof slot !== "string" || !parseOklch(slot)) return false;
    }
  }
  return typeof fonts.sans === "string" && typeof fonts.mono === "string";
}

function migrateLegacy(parsed: unknown): CustomStyleSnapshot | null {
  if (!parsed || typeof parsed !== "object") return null;
  const raw = parsed as { version?: unknown; colors?: unknown };
  if (raw.version !== 1 || !raw.colors) return null;
  const migrated = {
    ...(parsed as object),
    version: CUSTOM_STYLE_VERSION,
    colors: { light: raw.colors },
  } as unknown;
  return isCustomStyleSnapshot(migrated) ? migrated : null;
}

export function readSnapshot(): CustomStyleSnapshot | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(CUSTOM_STYLE_KEY) ?? "null");
    const snapshot = isCustomStyleSnapshot(parsed) ? parsed : migrateLegacy(parsed);
    if (!snapshot) return null;
    const shadow = snapshot.shadow as { series: ShadowSeries; color?: string; darkColor?: string };
    return {
      ...snapshot,
      colors: { ...snapshot.colors, dark: snapshot.colors.dark ?? DARK_SHELF },
      shadow: {
        series: shadow.series,
        color: shadow.color ?? DEFAULT_SHADOW_INK,
        darkColor: shadow.darkColor ?? shadow.color ?? DEFAULT_SHADOW_INK,
      },
      chart: {
        light: snapshot.chart?.light ?? CHART_ANCHOR,
        dark: snapshot.chart?.dark ?? snapshot.chart?.light ?? CHART_ANCHOR,
      },
    };
  } catch {
    return null;
  }
}

export function writeSnapshot(snapshot: CustomStyleSnapshot | null) {
  if (typeof localStorage === "undefined") return;
  if (!snapshot) {
    localStorage.removeItem(CUSTOM_STYLE_KEY);
  } else {
    localStorage.setItem(CUSTOM_STYLE_KEY, JSON.stringify(snapshot));
  }
  if (typeof window !== "undefined") window.dispatchEvent(new Event(CUSTOM_STYLE_EVENT));
}

let cachedRaw: string | null | undefined;
let cachedSnapshot: CustomStyleSnapshot | null = null;

export function getSnapshotCached(): CustomStyleSnapshot | null {
  if (typeof localStorage === "undefined") return null;
  const raw = localStorage.getItem(CUSTOM_STYLE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedSnapshot = readSnapshot();
  }
  return cachedSnapshot;
}

export function subscribeSnapshot(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (event: StorageEvent) => {
    if (event.key === CUSTOM_STYLE_KEY) listener();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(CUSTOM_STYLE_EVENT, listener);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(CUSTOM_STYLE_EVENT, listener);
  };
}

function pickForeground(surface: string): string {
  const color = parseOklch(surface);
  if (!color) return INK_LITERAL;
  return contrastRatio(INK, color) >= contrastRatio(PAPER, color) ? INK_LITERAL : PAPER_LITERAL;
}

function hoverOf(primary: string, mode: ThemeMode): string {
  const color = parseOklch(primary);
  if (!color) return primary;
  const wide = mode === "light" ? color.l < 0.3 : color.l > 0.7;
  const step = (wide ? 0.22 : 0.06) * (mode === "light" ? 1 : -1);
  let next = color.l + step;
  if (next > 1 || next < 0) next = color.l - step;
  return formatOklch({ ...color, l: clamp01(next) });
}

function radiusPx(base: string): number {
  const value = Number.parseFloat(base);
  if (!Number.isFinite(value)) return 12;
  const px = base.trim().endsWith("rem") ? value * 16 : value;
  return Math.min(48, Math.max(0, Math.round(px)));
}

type ElevationScale = "faint" | "subtle" | "base" | "elevated" | "pressed";

type ShadowLayer = readonly [geometry: string, alpha: number];

const SHADOW_RECIPES: Record<ShadowSeries, Record<ElevationScale, readonly ShadowLayer[]>> = {
  soft: {
    faint: [["0 1px 2px 0", 5]],
    subtle: [["0 2px 6px -1px", 6], ["0 1px 2px 0", 4]],
    base: [["0 4px 12px -2px", 8], ["0 1px 3px 0", 6]],
    elevated: [["0 8px 30px -4px", 10], ["0 2px 6px -1px", 6]],
    pressed: [["inset 0 2px 4px 0", 10]],
  },
  halo: {
    faint: [["0 4px 14px -6px", 28]],
    subtle: [["0 6px 20px -8px", 32]],
    base: [["0 8px 30px -8px", 35]],
    elevated: [["0 12px 44px -10px", 45]],
    pressed: [["inset 0 2px 8px 0", 30]],
  },
  glow: {
    faint: [["0 0 8px", 20], ["0 0 16px", 10]],
    subtle: [["0 0 12px", 26], ["0 0 24px", 14]],
    base: [["0 0 15px", 36], ["0 0 30px", 18]],
    elevated: [["0 0 22px", 46], ["0 0 44px", 24]],
    pressed: [["inset 0 0 12px 0", 32]],
  },
  inner: {
    faint: [["inset 0 1px 2px 0", 8]],
    subtle: [["inset 0 2px 5px 0", 10]],
    base: [["inset 0 4px 10px 0", 14]],
    elevated: [["inset 0 6px 16px 0", 18]],
    pressed: [["inset 0 4px 12px 0", 22]],
  },
  layered: {
    faint: [["0 1px 1px", 8], ["0 2px 2px", 6]],
    subtle: [["0 1px 1px", 8], ["0 2px 2px", 6], ["0 4px 4px", 4]],
    base: [["0 1px 1px", 8], ["0 2px 2px", 6], ["0 4px 4px", 4], ["0 8px 8px", 3]],
    elevated: [["0 1px 1px", 8], ["0 2px 2px", 6], ["0 4px 4px", 4], ["0 8px 8px", 3], ["0 16px 16px", 2]],
    pressed: [["inset 0 2px 4px 0", 12]],
  },
  elevation: {
    faint: [["0 1px 1px -1px", 18], ["0 1px 1px 0", 12], ["0 1px 3px 0", 10]],
    subtle: [["0 1px 2px -1px", 20], ["0 2px 2px 0", 14], ["0 1px 5px 0", 12]],
    base: [["0 3px 3px -2px", 20], ["0 3px 4px 0", 14], ["0 1px 8px 0", 12]],
    elevated: [["0 3px 5px -1px", 20], ["0 6px 10px 0", 14], ["0 1px 18px 0", 12]],
    pressed: [["inset 0 2px 6px 0", 18]],
  },
};

const ink = (alpha: number) => `color-mix(in oklab, var(--shadow-ink) ${alpha}%, transparent)`;

const INK_NIGHT_BOOST = 5;
const INK_NIGHT_MAX = 75;

function composeShadow(layers: readonly ShadowLayer[], color: (alpha: number) => string): string {
  return layers.map(([geometry, alpha]) => `${geometry} ${color(alpha)}`).join(", ");
}

function shadowSet(series: ShadowSeries, mode: ThemeMode): Record<ElevationScale, string> {
  const recipe = SHADOW_RECIPES[series];
  const color = (alpha: number) =>
    ink(mode === "dark" ? Math.min(INK_NIGHT_MAX, alpha * INK_NIGHT_BOOST) : alpha);
  return Object.fromEntries(
    (Object.keys(recipe) as ElevationScale[]).map((scale) => [scale, composeShadow(recipe[scale], color)]),
  ) as Record<ElevationScale, string>;
}

export function shadowSeriesCss(series: ShadowSeries, mode: ThemeMode = "light"): string {
  return shadowSet(series, mode).base;
}

function elevationByScale(series: ShadowSeries, mode: ThemeMode) {
  const set = shadowSet(series, mode);
  return {
    "--elevation-faint": set.faint,
    "--elevation-subtle": set.subtle,
    "--elevation-base": set.base,
    "--elevation-elevated": set.elevated,
    "--elevation-pressed": set.pressed,
  } satisfies Record<string, string>;
}

export function derive(snapshot: CustomStyleSnapshot, mode: ThemeMode): Record<string, string> {
  const colors =
    mode === "dark" ? (snapshot.colors.dark ?? DARK_SHELF) : snapshot.colors.light;
  const { radius, fonts } = snapshot;
  const md = radiusPx(radius.base);
  return {
    "--primary": colors.primary,
    "--muted": colors.muted,
    "--accent": colors.accent,
    "--background": colors.background,
    "--foreground": pickForeground(colors.background),
    "--primary-fg": pickForeground(colors.primary),
    "--muted-fg": pickForeground(colors.muted),
    "--accent-fg": pickForeground(colors.accent),
    "--primary-hover": hoverOf(colors.primary, mode),
    "--chart":
      (mode === "dark"
        ? (snapshot.chart?.dark ?? snapshot.chart?.light)
        : snapshot.chart?.light) ?? CHART_ANCHOR,
    "--radius-xs": `${Math.max(0, md - 6)}px`,
    "--radius-sm": `${Math.max(0, md - 2)}px`,
    "--radius-md": `${md}px`,
    "--radius-lg": `${md === 0 ? 0 : md + 2}px`,
    "--radius-xl": `${md === 0 ? 0 : md + 6}px`,
    "--radius-pill": md === 0 ? "0px" : "9999px",
    "--shadow-ink":
      mode === "dark"
        ? snapshot.shadow.darkColor || snapshot.shadow.color || DEFAULT_SHADOW_INK
        : snapshot.shadow.color || DEFAULT_SHADOW_INK,
    ...elevationByScale(snapshot.shadow.series, mode),
    "--font-sans": fonts.sans,
    "--font-mono": fonts.mono,
  };
}

export function apply(snapshot: CustomStyleSnapshot) {
  if (typeof document === "undefined") return;
  let layer = document.getElementById(CUSTOM_STYLE_LAYER_ID);
  if (!layer) {
    layer = document.createElement("style");
    layer.id = CUSTOM_STYLE_LAYER_ID;
  }
  layer.textContent = layerCss(snapshot);
  document.head.append(layer);
}

export function clear() {
  if (typeof document === "undefined") return;
  document.getElementById(CUSTOM_STYLE_LAYER_ID)?.remove();
}

export function layerCss(snapshot: CustomStyleSnapshot): string {
  const block = (selector: string, vars: Record<string, string>) =>
    `${selector} {\n${Object.entries(vars)
      .map(([name, value]) => `  ${name}: ${value};`)
      .join("\n")}\n}`;
  return `${block(":root", derive(snapshot, "light"))}\n\n${block(".dark", derive(snapshot, "dark"))}\n`;
}

export function exportCss(snapshot: CustomStyleSnapshot): string {
  return `/* Custom override — generated by Litefy theme editor */\n${layerCss(snapshot)}`;
}
