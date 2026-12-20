import { PALETTE_COLORS } from "./palette";

export const CUSTOM_STYLE_SCHEME = "custom";
export const STYLE_PRESET_PREFIX = "litefy1.";

export type ThemeMode = "light" | "dark";

export const SHADOW_SERIES = ["soft", "halo", "glow", "inner", "layered", "elevation"] as const;
export type ShadowSeries = (typeof SHADOW_SERIES)[number];

export interface PresetShelf {
  primary: string;
  muted: string;
  accent: string;
  background: string;
}

export interface StylePresetSnapshot {
  version: 2;
  colors: {
    light: PresetShelf;
    dark: PresetShelf;
  };
  chart: {
    light: string;
    dark: string;
  };
  radius: {
    base: string;
  };
  shadow: {
    series: ShadowSeries;
    color: string;
    darkColor: string;
  };
  fonts: {
    sans: string;
    mono: string;
  };
}

export interface Oklch {
  l: number;
  c: number;
  h: number;
}

const OKLCH =
  /^oklch\(\s*(\d+(?:\.\d+)?)(%?)\s+(\d+(?:\.\d+)?|none)\s+(\d+(?:\.\d+)?|none)\s*\)$/iu;
const SAFE_FONT = /^[^;{}<>\\]{1,300}$/u;
const SAFE_RADIUS = /^\d+(?:\.\d+)?(?:px|rem)?$/u;

const INK: Oklch = { l: 0.145, c: 0, h: 0 };
const PAPER: Oklch = { l: 0.985, c: 0, h: 0 };
const INK_LITERAL = "oklch(14.5% 0 none)";
const PAPER_LITERAL = "oklch(98.5% 0 none)";
const DEFAULT_SHADOW_INK = "oklch(20.5% 0 none)";

export const FACTORY_PRESET_SNAPSHOT: StylePresetSnapshot = {
  version: 2,
  colors: {
    light: {
      primary: "oklch(20.8% 0.042 265.755)",
      muted: "oklch(96.8% 0.007 247.896)",
      accent: "oklch(86.9% 0.022 252.894)",
      background: "oklch(98.4% 0.003 247.858)",
    },
    dark: {
      primary: "oklch(92.9% 0.013 255.508)",
      muted: "oklch(44.6% 0.043 257.281)",
      accent: "oklch(92.9% 0.013 255.508)",
      background: "oklch(37.2% 0.044 257.287)",
    },
  },
  chart: { light: "oklch(54.6% 0.245 262.881)", dark: "oklch(54.6% 0.245 262.881)" },
  radius: { base: "12px" },
  shadow: {
    series: "soft",
    color: "oklch(20.8% 0.042 265.755)",
    darkColor: "oklch(20.8% 0.042 265.755)",
  },
  fonts: {
    sans: '"Gill Sans", "Gill Sans MT", Calibri, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", monospace',
  },
};

export interface StyleOverrides {
  primary?: string;
  muted?: string;
  accent?: string;
  background?: string;
  chart?: string;
  shadowColor?: string;
  darkPrimary?: string;
  darkMuted?: string;
  darkAccent?: string;
  darkBackground?: string;
  darkChart?: string;
  darkShadowColor?: string;
  radius?: string;
  shadow?: string;
}

function parseOklch(input: string): Oklch | null {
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

function formatOklch({ l, c, h }: Oklch): string {
  const light = clamp01(l);
  const chroma = Math.max(0, c);
  const hue = ((h % 360) + 360) % 360;
  return `oklch(${(light * 100).toFixed(2)}% ${chroma.toFixed(4)} ${hue.toFixed(2)})`;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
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

function luminance(color: Oklch): number {
  const hue = (color.h * Math.PI) / 180;
  const [r, g, b] = oklabToLinearRgb(color.l, color.c * Math.cos(hue), color.c * Math.sin(hue));
  const channel = (value: number) => clamp01(value);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(a: Oklch, b: Oklch): number {
  const la = luminance(a);
  const lb = luminance(b);
  const [hi, lo] = la >= lb ? [la, lb] : [lb, la];
  return (hi + 0.05) / (lo + 0.05);
}

function srgbToOklch(r: number, g: number, b: number): Oklch {
  const toLinear = (channel: number) =>
    channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
  const [lr, lg, lb] = [toLinear(clamp01(r)), toLinear(clamp01(g)), toLinear(clamp01(b))];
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

export function resolveColorInput(input: string, optionName: string): string {
  const raw = input.trim();
  const palette = PALETTE_COLORS[raw.toLowerCase()];
  if (palette) return palette;
  if (OKLCH.test(raw) && parseOklch(raw)) return raw;
  const hex = /^#([0-9a-f]{6})$/iu.exec(raw);
  if (hex) {
    const value = Number.parseInt(hex[1], 16);
    const color = srgbToOklch(((value >> 16) & 0xff) / 255, ((value >> 8) & 0xff) / 255, (value & 0xff) / 255);
    return formatOklch(color);
  }
  throw new Error(
    `Invalid colour "${input}" for ${optionName}: use a Tailwind palette token (e.g. slate-900), an oklch(...) literal, or a #rrggbb hex.`,
  );
}

export function encodeStylePreset(snapshot: StylePresetSnapshot): string {
  return `${STYLE_PRESET_PREFIX}${Buffer.from(JSON.stringify(snapshot), "utf8").toString("base64url")}`;
}

export function applyStyleOverrides(base: StylePresetSnapshot, overrides: StyleOverrides): StylePresetSnapshot {
  const next: StylePresetSnapshot = {
    version: 2,
    colors: { light: { ...base.colors.light }, dark: { ...base.colors.dark } },
    chart: { ...base.chart },
    radius: { ...base.radius },
    shadow: { ...base.shadow },
    fonts: { ...base.fonts },
  };
  const setShelf = (
    mode: ThemeMode,
    key: keyof PresetShelf,
    value: string | undefined,
    optionName: string,
  ) => {
    if (value === undefined) return;
    next.colors[mode][key] = resolveColorInput(value, optionName);
  };
  setShelf("light", "primary", overrides.primary, "--primary");
  setShelf("light", "muted", overrides.muted, "--muted");
  setShelf("light", "accent", overrides.accent, "--accent");
  setShelf("light", "background", overrides.background, "--background");
  setShelf("dark", "primary", overrides.darkPrimary, "--dark-primary");
  setShelf("dark", "muted", overrides.darkMuted, "--dark-muted");
  setShelf("dark", "accent", overrides.darkAccent, "--dark-accent");
  setShelf("dark", "background", overrides.darkBackground, "--dark-background");
  if (overrides.chart !== undefined) next.chart.light = resolveColorInput(overrides.chart, "--chart");
  if (overrides.darkChart !== undefined) next.chart.dark = resolveColorInput(overrides.darkChart, "--dark-chart");
  if (overrides.shadowColor !== undefined) {
    next.shadow.color = resolveColorInput(overrides.shadowColor, "--shadow-color");
  }
  if (overrides.darkShadowColor !== undefined) {
    next.shadow.darkColor = resolveColorInput(overrides.darkShadowColor, "--dark-shadow-color");
  }
  if (overrides.radius !== undefined) {
    const radius = overrides.radius.trim();
    if (!SAFE_RADIUS.test(radius)) {
      throw new Error(`Invalid --radius "${overrides.radius}": use a px or rem value such as 6px.`);
    }
    next.radius.base = radius;
  }
  if (overrides.shadow !== undefined) {
    const series = overrides.shadow.trim() as ShadowSeries;
    if (!SHADOW_SERIES.includes(series)) {
      throw new Error(`Invalid --shadow "${overrides.shadow}": use one of ${SHADOW_SERIES.join(", ")}.`);
    }
    next.shadow.series = series;
  }
  return next;
}

function invalid(message: string): never {
  throw new Error(`Invalid style preset code: ${message}`);
}

function readColor(value: unknown, label: string): string {
  if (typeof value !== "string" || !parseOklch(value)) invalid(`${label} must be an oklch colour.`);
  return value;
}

function readShelf(value: unknown, label: string): PresetShelf {
  if (!value || typeof value !== "object") invalid(`${label} is missing.`);
  const shelf = value as Record<string, unknown>;
  return {
    primary: readColor(shelf.primary, `${label}.primary`),
    muted: readColor(shelf.muted, `${label}.muted`),
    accent: readColor(shelf.accent, `${label}.accent`),
    background: readColor(shelf.background, `${label}.background`),
  };
}

export function decodeStylePreset(input: string): StylePresetSnapshot {
  const code = (input ?? "").trim();
  if (!code.startsWith(STYLE_PRESET_PREFIX)) {
    throw new Error(`Not a Litefy style preset code: expected the "${STYLE_PRESET_PREFIX}" prefix from the theme editor.`);
  }
  const payload = code.slice(STYLE_PRESET_PREFIX.length);
  if (!/^[A-Za-z0-9_-]+$/u.test(payload)) {
    throw new Error("Not a Litefy style preset code: the payload contains invalid characters — copy the whole code again.");
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    throw new Error("Not a Litefy style preset code: the payload could not be decoded — copy the whole code again.");
  }
  if (!parsed || typeof parsed !== "object") invalid("payload is not an object.");
  const raw = parsed as Record<string, unknown>;
  if (raw.version !== 2) invalid(`unsupported version ${String(raw.version)} (expected 2).`);
  const colors = raw.colors as Record<string, unknown> | undefined;
  if (!colors || typeof colors !== "object") invalid("colors is missing.");
  const chart = raw.chart as Record<string, unknown> | undefined;
  if (!chart || typeof chart !== "object") invalid("chart is missing.");
  const radius = raw.radius as Record<string, unknown> | undefined;
  if (!radius || typeof radius !== "object") invalid("radius is missing.");
  const shadow = raw.shadow as Record<string, unknown> | undefined;
  if (!shadow || typeof shadow !== "object") invalid("shadow is missing.");
  const fonts = raw.fonts as Record<string, unknown> | undefined;
  if (!fonts || typeof fonts !== "object") invalid("fonts is missing.");
  if (typeof radius.base !== "string" || !SAFE_RADIUS.test(radius.base.trim())) {
    invalid("radius.base must be a px or rem value such as 12px.");
  }
  if (!SHADOW_SERIES.includes(shadow.series as ShadowSeries)) {
    invalid(`shadow.series must be one of: ${SHADOW_SERIES.join(", ")}.`);
  }
  if (typeof fonts.sans !== "string" || !SAFE_FONT.test(fonts.sans.trim())) {
    invalid("fonts.sans must be a plain font stack.");
  }
  if (typeof fonts.mono !== "string" || !SAFE_FONT.test(fonts.mono.trim())) {
    invalid("fonts.mono must be a plain font stack.");
  }
  return {
    version: 2,
    colors: {
      light: readShelf(colors.light, "colors.light"),
      dark: readShelf(colors.dark, "colors.dark"),
    },
    chart: {
      light: readColor(chart.light, "chart.light"),
      dark: readColor(chart.dark, "chart.dark"),
    },
    radius: { base: radius.base.trim() },
    shadow: {
      series: shadow.series as ShadowSeries,
      color: readColor(shadow.color, "shadow.color"),
      darkColor: readColor(shadow.darkColor, "shadow.darkColor"),
    },
    fonts: { sans: fonts.sans.trim(), mono: fonts.mono.trim() },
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

export function derive(snapshot: StylePresetSnapshot, mode: ThemeMode): Record<string, string> {
  const colors = mode === "dark" ? snapshot.colors.dark : snapshot.colors.light;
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
    "--chart": mode === "dark" ? snapshot.chart.dark : snapshot.chart.light,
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

export function layerCss(snapshot: StylePresetSnapshot): string {
  const block = (selector: string, vars: Record<string, string>) =>
    `${selector} {\n${Object.entries(vars)
      .map(([name, value]) => `  ${name}: ${value};`)
      .join("\n")}\n}`;
  return `${block(":root", derive(snapshot, "light"))}\n\n${block(".dark", derive(snapshot, "dark"))}\n`;
}

export function presetOverrideCss(snapshot: StylePresetSnapshot): string {
  return `/* Custom override — generated by Litefy theme editor */\n${layerCss(snapshot)}`;
}

function designBody(design: string): string {
  const trimmed = design.trimStart();
  const match = /^---\r?\n[\s\S]*?\r?\n---\r?\n?/u.exec(trimmed);
  return (match ? trimmed.slice(match[0].length) : trimmed).trim();
}

export function presetDesign(snapshot: StylePresetSnapshot, baseDesign = ""): string {
  const light = derive(snapshot, "light");
  const dark = derive(snapshot, "dark");
  const rows = Object.keys(light).map(
    (name) => `- \`${name}\`: light \`${light[name]}\`; dark \`${dark[name]}\``,
  );
  const grammar = designBody(baseDesign);
  return [
    "# Litefy UI — Custom style reference",
    "",
    "Generated from a custom Litefy style (`litefy style --preset` or semantic flags). The stylesheet is the `minimal` scheme's stylesheet plus derived token overrides; the component grammar is the `minimal` design language, reproduced below after the generated token reference.",
    "",
    "Where this file's generated token values and the prose disagree on a token value, the generated values here win; every rule in the prose still applies. How to use: the Litefy skill decides what to use and when; the generated tokens and the design language below decide how it looks.",
    "",
    "## Snapshot",
    `- Light shelf: primary \`${snapshot.colors.light.primary}\`, muted \`${snapshot.colors.light.muted}\`, accent \`${snapshot.colors.light.accent}\`, background \`${snapshot.colors.light.background}\``,
    `- Dark shelf: primary \`${snapshot.colors.dark.primary}\`, muted \`${snapshot.colors.dark.muted}\`, accent \`${snapshot.colors.dark.accent}\`, background \`${snapshot.colors.dark.background}\``,
    `- Chart: light \`${snapshot.chart.light}\`, dark \`${snapshot.chart.dark}\``,
    `- Shadow: series \`${snapshot.shadow.series}\`, ink light \`${snapshot.shadow.color}\`, ink dark \`${snapshot.shadow.darkColor}\``,
    `- Radius base: \`${snapshot.radius.base}\``,
    `- Fonts: sans \`${snapshot.fonts.sans}\`, mono \`${snapshot.fonts.mono}\``,
    "",
    "## Derived tokens",
    "",
    ...rows,
    "",
    "## Rules",
    "",
    "- Use semantic tokens only; never hard-code colour values in components or skins.",
    "- Tokens not listed above (status colours `destructive` / `info` / `success` / `warning`, borders, spacing, motion, typography scale) follow the `minimal` scheme and are not changed by the preset.",
    "- `styles/index.css` is the single source of truth for token values.",
    ...(grammar
      ? ["", "---", "", "# Design language (minimal grammar carried by this custom style)", "", grammar]
      : []),
    "",
  ].join("\n");
}