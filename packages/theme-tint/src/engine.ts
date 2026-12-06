import {
  clamp01,
  contrastRatio,
  formatOklch,
  parseOklch,
  type Oklch,
} from "./color";

export type ThemeMode = "light" | "dark";

export interface CustomStyleSnapshot {
  version: 1;
  colors: { primary: string; muted: string; accent: string; background: string };
  /* `--radius-md` as a px literal, e.g. "12px". */
  radius: { base: string };
  /* Elevation template parameters: blur / offsetY in px, alpha in %. */
  shadow: { blur: number; alpha: number; offsetY: number };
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

export const FACTORY_SNAPSHOT: CustomStyleSnapshot = {
  version: CUSTOM_STYLE_VERSION,
  colors: {
    primary: "oklch(14.5% 0 none)",
    muted: "oklch(92.2% 0 none)",
    accent: "oklch(87% 0 none)",
    background: "oklch(97% 0 none)",
  },
  radius: { base: "12px" },
  shadow: { blur: 6, alpha: 6, offsetY: 2 },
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
  for (const key of ["blur", "alpha", "offsetY"] as const) {
    if (typeof shadow[key] !== "number" || !Number.isFinite(shadow[key] as number)) return false;
  }
  return typeof fonts.sans === "string" && typeof fonts.mono === "string";
}

export function readSnapshot(): CustomStyleSnapshot | null {
  if (typeof localStorage === "undefined") return null;
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(CUSTOM_STYLE_KEY) ?? "null");
    return isCustomStyleSnapshot(parsed) ? parsed : null;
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

/* Radius ladder distance of the minimal scheme: xs −8, sm −4, lg +4, xl +12. */
function radiusPx(base: string): number {
  const value = Number.parseFloat(base);
  if (!Number.isFinite(value)) return 12;
  const px = base.trim().endsWith("rem") ? value * 16 : value;
  return Math.min(48, Math.max(0, Math.round(px)));
}

function elevation(params: CustomStyleSnapshot["shadow"]): string {
  const offset = Math.max(0, params.offsetY);
  const blur = Math.max(0, params.blur);
  const alpha = Math.min(90, Math.max(0, params.alpha));
  const round = (n: number) => Math.round(n * 10) / 10;
  const ink = (value: number) => `oklch(0% 0 0 / ${round(value)}%)`;
  const layers = [
    `0 ${round(offset)}px ${round(blur)}px -1px ${ink(alpha)}`,
    `0 ${round(offset * 1.5)}px ${round(blur * 1.6)}px -2px ${ink(alpha)}`,
    `0 ${round(offset * 3)}px ${round(blur * 3)}px -4px color-mix(in oklab, var(--primary) 14%, transparent)`,
  ];
  return layers.join(", ");
}

function elevationByScale(params: CustomStyleSnapshot["shadow"]) {
  return {
    "--elevation-faint": elevation({
      blur: params.blur * 0.5,
      alpha: params.alpha * 0.5,
      offsetY: params.offsetY * 0.3,
    }),
    "--elevation-subtle": elevation({
      blur: params.blur * 0.6,
      alpha: params.alpha * 0.6,
      offsetY: params.offsetY * 0.6,
    }),
    "--elevation-base": elevation(params),
    "--elevation-elevated": elevation({
      blur: params.blur * 1.5,
      alpha: params.alpha * 1.5,
      offsetY: params.offsetY * 1.5,
    }),
    "--elevation-pressed": "inset 0 2px 6px 0 var(--accent)",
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
    "--radius-lg": `${md + 4}px`,
    "--radius-xl": `${md + 12}px`,
    ...elevationByScale(snapshot.shadow),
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
