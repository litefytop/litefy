import {
  clamp01,
  contrastRatio,
  formatOklch,
  parseOklch,
  type Oklch,
} from "./color";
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

/* 阴影风格只有「系列」这一层可选：大中小由组件自己取 faint / subtle / base /
   elevated / pressed，编辑器和导出都不再暴露数值。 */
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
  /* 日档必填；夜档缺省 = `DARK_SHELF` 默认夜档（不做派生，用户定 2026-12-10），
     夜档选过色才落盘。 */
  colors: { light: StyleShelf; dark?: StyleShelf };
  /* 图表锚定色按档（夜档缺省回退日档）：图表是数据色，只允许彩色，故单独成槽、
     不进 `colors` 四组；缺省答出厂锚（用户定 2026-12-12）。 */
  chart?: { light: string; dark?: string };
  /* `--radius-md` as a px literal, e.g. "12px". */
  radius: { base: string };
  /* 阴影色是六套系列（含 halo / glow）在同一档内共用的唯一色源；按档各取一色
     （color = 日档、darkColor = 夜档）。darkColor 缺省时夜档回退 color，老快照
     因此保持日夜同色。 */
  shadow: { series: ShadowSeries; color: string; darkColor?: string };
  fonts: { sans: string; mono: string };
}

export const CUSTOM_STYLE_KEY = "custom-style";
export const CUSTOM_STYLE_LAYER_ID = "custom-style-layer";
export const CUSTOM_STYLE_VERSION = 2;
const CUSTOM_STYLE_EVENT = "custom-style-change";

/* Two fixed ends of the ink ladder — a derived foreground is always one of
   these, never a mix, so contrast stays predictable. */
export const INK: Oklch = { l: 0.145, c: 0, h: 0 };
export const PAPER: Oklch = { l: 0.985, c: 0, h: 0 };
const INK_LITERAL = "oklch(14.5% 0 none)";
const PAPER_LITERAL = "oklch(98.5% 0 none)";
/* 兼容回退墨色（用户定 2026-12-10）：只在老快照缺 `color` 槽时充当读取
   回退（boot 脚本内同值插值）。它不属于出厂脸，不参与单一权威律。 */
export const DEFAULT_SHADOW_INK = "oklch(20.5% 0 none)";
/* 出厂墨色：日/夜同用一色（slate-900），由 sync 脚本从 minimal index.css 的
   --shadow-ink 生成。老快照缺 darkColor 时夜档回退日档色，不受默认值影响。 */
export const DEFAULT_DARK_SHADOW_INK = FACTORY_SHADOW_INK_DARK;

/* 默认夜档四槽：由 sync 脚本从 minimal index.css 的 .dark 块生成。夜档不做
   派生——深色化算法不可靠，缺省就答这套出厂夜色，想要自己的夜色去夜档选色
   （用户定 2026-12-10）。 */
export const DARK_SHELF: StyleShelf = { ...FACTORY_SHELF_DARK };

/* 图表锚定色：图表是数据色，不随品牌换色——品牌可以无彩（出厂就是近黑），
   图表系列不能落到无彩，所以锚定色独立成槽，每案 :root 规定一枚彩色。
   自定义车道可在编辑器里按档改它，缺省答出厂锚。 */
export const CHART_ANCHOR = FACTORY_CHART;

/* 出厂快照 = 编辑器初始值。单一权威律（用户定 2026-12-11）：令牌只写在
   minimal 静态出厂脸 app/ui/schemes/minimal/index.css，本快照及其引用的
   夜档 / 墨色 / 圆角 / 字体全部由 scripts/sync-factory-snapshot.mjs 从该
   文件生成的 factory-snapshot.gen.ts 读取，派生结果与静态 CSS 逐槽一致；
   tests/factory-face-sync.test.ts 锁定两侧同步，改令牌只改 index.css。 */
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
  /* `color` 是后加的槽：老快照没有它也要照样认，读出来再补默认墨色。
     `darkColor` 是更晚加的夜档槽：同样可缺省，若给出必须合法。 */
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
  /* `chart` 是后加的槽：缺省合法（读侧补出厂锚）；给出时两档都必须合法。 */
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

/* v1 老快照（单套基色）读取时迁移成 v2：原值落日档、夜档落默认夜档。
   迁移只发生在读取侧，下一次写盘自然是 v2 整包。 */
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
      /* 夜档缺省补默认夜档（v1 迁移产物与手写快照都可能不带）；
         shadow.color 同律补默认日档色；darkColor 缺省回退日档色，老快照因此
         保持日夜同色。 */
      colors: { ...snapshot.colors, dark: snapshot.colors.dark ?? DARK_SHELF },
      shadow: {
        series: shadow.series,
        color: shadow.color ?? DEFAULT_SHADOW_INK,
        darkColor: shadow.darkColor ?? shadow.color ?? DEFAULT_SHADOW_INK,
      },
      /* 图表锚只补缺省：老快照没有该槽 → 日档答出厂锚、夜档跟随日档。 */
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
   At base 0 the whole ladder answers 0, and the pill is binary:
   zero radius flattens capsules, any positive base keeps them round. */
function radiusPx(base: string): number {
  const value = Number.parseFloat(base);
  if (!Number.isFinite(value)) return 12;
  const px = base.trim().endsWith("rem") ? value * 16 : value;
  return Math.min(48, Math.max(0, Math.round(px)));
}

/* 阴影只留五个高度档（组件自己挑档）。六套系列共用同一色源 `--shadow-ink`
   ——即用户在「阴影色」槽选的色；几何配方按系列分，色源不按系列分。换色只需
   改这一个令牌，六套小样与落地值全部同步。配方只存「几何 + 浓度」。 */
type ElevationScale = "faint" | "subtle" | "base" | "elevated" | "pressed";

/* 一层阴影 = 几何（偏移 / 扩散 / inset）+ 颜色浓度%。 */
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

/* 夜档阴影加深（用户定 2026-12-10：方案 2 不反相 + 同日六套统一裁定）。
   影子的可感知度来自相对明度差，而 L* 在暗端被压缩——白底 8% 影 ΔL*≈13，
   27% 灰底同 alpha 只有 ΔL*≈1，夜档浓度 ×5（钳 ≤75%）才有与日档同级的
   明度差，口径对齐 minimal 自家夜档（黑影 40~65%）。六套一律同律。 */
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

/* 编辑器里的系列小样：每格预览该系列的 base 一档；mode 传当前主题，
   小样与落地值同源同档（色源同为 --shadow-ink）。 */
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

/* The one derivation law shared by the editor, the root sync, the export and
   the published hook. Pure: no DOM, no storage. */
export function derive(snapshot: CustomStyleSnapshot, mode: ThemeMode): Record<string, string> {
  /* 日/夜各读各的档：夜档缺省时整档答默认夜档。 */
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
    "--primary-foreground": pickForeground(colors.primary),
    "--muted-foreground": pickForeground(colors.muted),
    "--accent-foreground": pickForeground(colors.accent),
    "--primary-hover": hoverOf(colors.primary, mode),
    /* 图表锚定色按档取：夜档读 chart.dark（缺省回退日档），日档读 chart.light，
       整体缺省答出厂锚；不参与品牌派生（品牌可以无彩，图表不许）。 */
    "--chart":
      (mode === "dark"
        ? (snapshot.chart?.dark ?? snapshot.chart?.light)
        : snapshot.chart?.light) ?? CHART_ANCHOR,
    "--radius-xs": `${Math.max(0, md - 8)}px`,
    "--radius-sm": `${Math.max(0, md - 4)}px`,
    "--radius-md": `${md}px`,
    "--radius-lg": `${md === 0 ? 0 : md + 4}px`,
    "--radius-xl": `${md === 0 ? 0 : md + 12}px`,
    /* 胶囊两态：无圆角一律归零（方角钮），其余档维持全圆。
       通道钳制 `--padding-pill-x` 会随 `--radius-pill` 自动退成基础 px。 */
    "--radius-pill": md === 0 ? "0px" : "9999px",
    /* 阴影色按档取：夜档读 darkColor（缺省回退日档色），日档读 color。
       六套 elevation 与面状轨道内阴影都引用这个令牌，按档同步。 */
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
