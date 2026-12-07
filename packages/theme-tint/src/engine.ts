import {
  clamp01,
  contrastRatio,
  formatOklch,
  parseOklch,
  type Oklch,
} from "./color";

export type ThemeMode = "light" | "dark";

/* 阴影风格只有「系列」这一层可选：大中小由组件自己取 faint / subtle / base /
   elevated / pressed，编辑器和导出都不再暴露数值。 */
export const SHADOW_SERIES = ["soft", "halo", "glow", "inner", "layered", "elevation"] as const;
export type ShadowSeries = (typeof SHADOW_SERIES)[number];

export interface CustomStyleSnapshot {
  version: 1;
  colors: { primary: string; muted: string; accent: string; background: string };
  /* `--radius-md` as a px literal, e.g. "12px". */
  radius: { base: string };
  /* 阴影色只喂墨色层（soft / inner / layered / elevation）；halo、glow 仍读品牌色。 */
  shadow: { series: ShadowSeries; color: string };
  fonts: { sans: string; mono: string };
}

export const CUSTOM_STYLE_KEY = "custom-style";
export const CUSTOM_STYLE_LAYER_ID = "custom-style-layer";
export const CUSTOM_STYLE_VERSION = 1;
const CUSTOM_STYLE_EVENT = "custom-style-change";

/* Two fixed ends of the ink ladder — a derived foreground is always one of
   these, never a mix, so contrast stays predictable. */
export const INK: Oklch = { l: 0.145, c: 0, h: 0 };
export const PAPER: Oklch = { l: 0.985, c: 0, h: 0 };
const INK_LITERAL = "oklch(14.5% 0 none)";
const PAPER_LITERAL = "oklch(98.5% 0 none)";
/* 阴影墨色的默认值 = 墨阶最深的一档，跟色墙里的「中性灰 950」是同一个值。 */
export const DEFAULT_SHADOW_INK = INK_LITERAL;

export const FACTORY_SNAPSHOT: CustomStyleSnapshot = {
  version: CUSTOM_STYLE_VERSION,
  colors: {
    primary: "oklch(14.5% 0 none)",
    muted: "oklch(92.2% 0 none)",
    accent: "oklch(87% 0 none)",
    background: "oklch(97% 0 none)",
  },
  radius: { base: "12px" },
  shadow: { series: "soft", color: INK_LITERAL },
  fonts: {
    sans: '"Gill Sans", "Gill Sans MT", Calibri, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  },
};

export function isCustomStyleSnapshot(value: unknown): value is CustomStyleSnapshot {
  if (!value || typeof value !== "object") return false;
  const s = value as Partial<CustomStyleSnapshot>;
  if (s.version !== CUSTOM_STYLE_VERSION) return false;
  const colors = s.colors as Record<string, unknown> | undefined;
  const radius = s.radius as Record<string, unknown> | undefined;
  const shadow = s.shadow as Record<string, unknown> | undefined;
  const fonts = s.fonts as Record<string, unknown> | undefined;
  if (!colors || !radius || !shadow || !fonts) return false;
  for (const key of ["primary", "muted", "accent", "background"] as const) {
    if (typeof colors[key] !== "string" || !parseOklch(colors[key] as string)) return false;
  }
  if (typeof radius.base !== "string") return false;
  if (!SHADOW_SERIES.includes(shadow.series as ShadowSeries)) return false;
  /* `color` 是后加的槽：老快照没有它也要照样认，读出来再补默认墨色。 */
  if (
    shadow.color !== undefined &&
    (typeof shadow.color !== "string" || !parseOklch(shadow.color))
  ) {
    return false;
  }
  return typeof fonts.sans === "string" && typeof fonts.mono === "string";
}

export function readSnapshot(): CustomStyleSnapshot | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(CUSTOM_STYLE_KEY) ?? "null");
    if (!isCustomStyleSnapshot(parsed)) return null;
    const shadow = parsed.shadow as { series: ShadowSeries; color?: string };
    return {
      ...parsed,
      shadow: { series: shadow.series, color: shadow.color ?? DEFAULT_SHADOW_INK },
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

/* Stable-identity read for `useSyncExternalStore`: the parsed object is only
   rebuilt when the stored string actually changes, so React never sees a new
   reference on every render. */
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

/* Same-tab writers announce through a custom event; other tabs arrive as
   `storage` events. Server rendering has no snapshot to show. */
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

/* Hover stays derived and uneditable: same hue/chroma, only L moves — up on the
   light shelf, down on the dark one, with a wider step when the base already
   sits at the far end of its ramp. */
function hoverOf(primary: string, mode: ThemeMode): string {
  const color = parseOklch(primary);
  if (!color) return primary;
  const wide = mode === "light" ? color.l < 0.3 : color.l > 0.7;
  const step = (wide ? 0.22 : 0.06) * (mode === "light" ? 1 : -1);
  let next = color.l + step;
  if (next > 1 || next < 0) next = color.l - step;
  return formatOklch({ ...color, l: clamp01(next) });
}

/* Radius ladder distance of the minimal scheme: xs −8, sm −4, lg +4, xl +12.
   At base 0 the whole ladder answers 0, and the pill / disc pair is binary:
   zero radius flattens capsules and discs, any positive base keeps them round. */
function radiusPx(base: string): number {
  const value = Number.parseFloat(base);
  if (!Number.isFinite(value)) return 12;
  const px = base.trim().endsWith("rem") ? value * 16 : value;
  return Math.min(48, Math.max(0, Math.round(px)));
}

/* 阴影只留五个高度档（组件自己挑档），每档由系列给出整串值；
   墨色用纯黑 / 品牌色混出，跟着主题走，不写死颜色。 */
type ElevationScale = "faint" | "subtle" | "base" | "elevated" | "pressed";

/* 墨色层读 `--shadow-ink`（快照里的阴影色），品牌层读 `--primary`：系列字符串
   因此与颜色无关，换阴影色只需改一个令牌。 */
const ink = (alpha: number) => `color-mix(in oklab, var(--shadow-ink) ${alpha}%, transparent)`;
const brand = (alpha: number) => `color-mix(in oklab, var(--primary) ${alpha}%, transparent)`;

const SHADOW_SETS: Record<ShadowSeries, Record<ElevationScale, string>> = {
  soft: {
    faint: `0 1px 2px 0 ${ink(5)}`,
    subtle: `0 2px 6px -1px ${ink(6)}, 0 1px 2px 0 ${ink(4)}`,
    base: `0 4px 12px -2px ${ink(8)}, 0 1px 3px 0 ${ink(6)}`,
    elevated: `0 8px 30px -4px ${ink(10)}, 0 2px 6px -1px ${ink(6)}`,
    pressed: `inset 0 2px 4px 0 ${ink(10)}`,
  },
  halo: {
    faint: `0 4px 14px -6px ${brand(28)}`,
    subtle: `0 6px 20px -8px ${brand(32)}`,
    base: `0 8px 30px -8px ${brand(35)}`,
    elevated: `0 12px 44px -10px ${brand(45)}`,
    pressed: `inset 0 2px 8px 0 ${brand(30)}`,
  },
  glow: {
    faint: `0 0 8px ${brand(20)}, 0 0 16px ${brand(10)}`,
    subtle: `0 0 12px ${brand(26)}, 0 0 24px ${brand(14)}`,
    base: `0 0 15px ${brand(36)}, 0 0 30px ${brand(18)}`,
    elevated: `0 0 22px ${brand(46)}, 0 0 44px ${brand(24)}`,
    pressed: `inset 0 0 12px 0 ${brand(32)}`,
  },
  inner: {
    faint: `inset 0 1px 2px 0 ${ink(8)}`,
    subtle: `inset 0 2px 5px 0 ${ink(10)}`,
    base: `inset 0 4px 10px 0 ${ink(14)}`,
    elevated: `inset 0 6px 16px 0 ${ink(18)}`,
    pressed: `inset 0 4px 12px 0 ${ink(22)}`,
  },
  layered: {
    faint: `0 1px 1px ${ink(8)}, 0 2px 2px ${ink(6)}`,
    subtle: `0 1px 1px ${ink(8)}, 0 2px 2px ${ink(6)}, 0 4px 4px ${ink(4)}`,
    base: `0 1px 1px ${ink(8)}, 0 2px 2px ${ink(6)}, 0 4px 4px ${ink(4)}, 0 8px 8px ${ink(3)}`,
    elevated: `0 1px 1px ${ink(8)}, 0 2px 2px ${ink(6)}, 0 4px 4px ${ink(4)}, 0 8px 8px ${ink(3)}, 0 16px 16px ${ink(2)}`,
    pressed: `inset 0 2px 4px 0 ${ink(12)}`,
  },
  elevation: {
    faint: `0 1px 1px -1px ${ink(18)}, 0 1px 1px 0 ${ink(12)}, 0 1px 3px 0 ${ink(10)}`,
    subtle: `0 1px 2px -1px ${ink(20)}, 0 2px 2px 0 ${ink(14)}, 0 1px 5px 0 ${ink(12)}`,
    base: `0 3px 3px -2px ${ink(20)}, 0 3px 4px 0 ${ink(14)}, 0 1px 8px 0 ${ink(12)}`,
    elevated: `0 3px 5px -1px ${ink(20)}, 0 6px 10px 0 ${ink(14)}, 0 1px 18px 0 ${ink(12)}`,
    pressed: `inset 0 2px 6px 0 ${ink(18)}`,
  },
};

/* 编辑器里的系列小样：每格预览该系列的 base 一档。 */
export function shadowSeriesCss(series: ShadowSeries): string {
  return SHADOW_SETS[series].base;
}

function elevationByScale(series: ShadowSeries) {
  const set = SHADOW_SETS[series];
  return {
    "--elevation-faint": set.faint,
    "--elevation-subtle": set.subtle,
    "--elevation-base": set.base,
    "--elevation-elevated": set.elevated,
    "--elevation-pressed": set.pressed,
  } satisfies Record<string, string>;
}

/* The one derivation law shared by the editor, the root sync, the export and
   the published hook. Pure: no DOM, no storage. */
export function derive(snapshot: CustomStyleSnapshot, mode: ThemeMode): Record<string, string> {
  const { colors, radius, fonts } = snapshot;
  const md = radiusPx(radius.base);
  return {
    "--primary": colors.primary,
    "--muted": colors.muted,
    "--accent": colors.accent,
    "--background": colors.background,
    "--foreground": pickForeground(colors.background),
    "--primary-foreground": pickForeground(colors.primary),
    "--muted-foreground": pickForeground(colors.muted),
    "--accent-foreground": pickForeground(colors.accent),
    "--primary-hover": hoverOf(colors.primary, mode),
    "--radius-xs": `${Math.max(0, md - 8)}px`,
    "--radius-sm": `${Math.max(0, md - 4)}px`,
    "--radius-md": `${md}px`,
    "--radius-lg": `${md === 0 ? 0 : md + 4}px`,
    "--radius-xl": `${md === 0 ? 0 : md + 12}px`,
    /* 胶囊两态：无圆角一律归零（方角钮），其余档维持全圆。
       通道钳制 `--padding-pill-x` 会随 `--radius-pill` 自动退成基础 px。 */
    "--radius-pill": md === 0 ? "0px" : "9999px",
    "--radius-disc": md === 0 ? "0px" : "9999px",
    "--shadow-ink": snapshot.shadow.color || DEFAULT_SHADOW_INK,
    ...elevationByScale(snapshot.shadow.series),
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
  /* Re-append on every apply: route changes add their own `<link>`s, and equal
     specificity means the last declaration in the document wins. */
  document.head.append(layer);
}

/* Taking the layer out hands the tokens back to the scheme's own CSS — no
   per-variable bookkeeping, and nothing to leave behind. */
export function clear() {
  if (typeof document === "undefined") return;
  document.getElementById(CUSTOM_STYLE_LAYER_ID)?.remove();
}

/* The override layer is a stylesheet, not inline attributes: `:root` carries the
   light shelf, `.dark` the dark one, so a mode flip is pure CSS and hydration
   never sees an attribute it did not render. */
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
