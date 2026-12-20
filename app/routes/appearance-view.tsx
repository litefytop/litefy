import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { ArrowLeft, ChevronRight } from "@/components/icons";
import { HomeShell } from "@/components/docs-shell";
import { useSiteSkin } from "@/components/site-skin";
import { contrastRatio, resolveColor as resolveTokenColor } from "@/lib/color";
import { copyText } from "@/lib/clipboard";
import { siteUrl } from "@/lib/shared";
import { Dialog } from "@/ui/skins";
import { useTheme } from "@/ui/utils/use-theme";
import { TAILWIND_FAMILIES, TAILWIND_SHADES } from "@/ui/utils/tailwind-palette";
import {
  CHART_ANCHOR,
  DARK_SHELF,
  DEFAULT_SHADOW_INK,
  FACTORY_SNAPSHOT,
  SHADOW_SERIES,
  shadowSeriesCss,
  type CustomStyleSnapshot,
  type ThemeMode,
} from "@/lib/style-derive";
import { formatOklch, parseOklch } from "@/lib/style-color";
import { encodeStylePreset } from "@/lib/style-preset";
import { useThemeTint } from "@/lib/use-theme-tint";

function resolveShelf(theme: "light" | "dark" | "system"): ThemeMode {
  if (theme !== "system") return theme;
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

const RADIUS_PRESETS = [
  { key: "none", px: 0, zh: "无", en: "None" },
  { key: "sm", px: 6, zh: "小", en: "Small" },
  { key: "md", px: 12, zh: "中", en: "Medium" },
  { key: "lg", px: 18, zh: "大", en: "Large" },
] as const;
const ELEVATION_SCALES = [
  { token: "--elevation-faint", zh: "微弱", en: "Faint" },
  { token: "--elevation-subtle", zh: "轻", en: "Subtle" },
  { token: "--elevation-base", zh: "基础", en: "Base" },
  { token: "--elevation-elevated", zh: "悬浮", en: "Elevated" },
  { token: "--elevation-pressed", zh: "按下", en: "Pressed" },
] as const;

const LABELS = {
  en: {
    title: "Theme Editor",
    heading: "Theme Editor",
    sub: "Tune the custom style's colours and shape, preview it live.",
    back: "Back",
    palette: "Colours",
    shelf: "Light / dark shelf",
    shelves: { light: "Light", dark: "Dark" } satisfies Record<ThemeMode, string>,
    shape: "Shape",
    brand: "Brand",
    muted: "Secondary surface",
    accent: "Accent",
    canvas: "Canvas",
    shadowInk: "Shadow colour",
    wall: "Palette",
    custom: "Custom",
    reserved: "Reserved for semantic colours",
    wallNote:
      "Danger, info, success and warning keep their status colours. The theme colour does not repeat them — an identical value would make statuses stop reading as statuses.",
    chartColor: "Chart colour",
    chartNote: "Chart colour takes chromatic families only — series never read as grey.",
    radius: "Corner radius",
    shadow: "Shadow",
    series: {
      soft: "Soft",
      halo: "Halo",
      glow: "Glow",
      inner: "Inner",
      layered: "Layered",
      elevation: "Elevation",
    },
    shadowNote: "Pick a series; sizes are chosen per component.",
    shadowHint: {
      bright: "Pairs well with a bright shadow colour — pick a light tone for a glow.",
      dark: "Pairs well with a dark shadow colour — pick a deep tone for a drop shadow.",
    },
    fonts: "Fonts",
    fontSans: "Sans",
    fontMono: "Mono",
    reset: "Reset",
    presetCode: "Copy preset code",
    presetCopied: "Preset code copied",
    exportPrompt: "Export prompt",
    promptCopied: "Prompt copied",
    url: "litefy.top — every component, your theme",
    contrast: "Colour contrast",
    contrastNote:
      "WCAG ratios for the pairs your colours set — AA ≥ 4.5, AAA ≥ 7, large ≥ 3.",
    gradeLarge: "Large",
    gradeFail: "Fail",
    activity: "Weekly activity",
    activityNote: "Five chart colours.",
    browse: "Browse components",
    motion: {
      tags: { hover: "Hover — colour swap", press: "Press — dim", focus: "Focus — visible ring" },
      demos: { hover: "Hover me", press: "Press me", focus: "Focus me" },
      notes: {
        hover: "Background switches to the hover tier — timing and easing ride the motion-frame tokens.",
        press: "Press dims the fill — the lane answers 0 translate; it continues from the current value and reverses mid-flight.",
        focus: "Press Tab to see the 2px focus ring.",
      },
      timing: "Micro-feedback {sm} · Small {md} · Large {lg}",
    },
  },
  zh: {
    title: "主题编辑器",
    heading: "主题编辑器",
    sub: "调整自定义风格的配色与形状，实时预览。",
    back: "返回",
    palette: "配色",
    shelf: "日/夜档位",
    shelves: { light: "日档", dark: "夜档" } satisfies Record<ThemeMode, string>,
    shape: "形状",
    brand: "品牌色",
    muted: "次要背景",
    accent: "强调",
    canvas: "画布",
    shadowInk: "阴影色",
    wall: "色板",
    custom: "自定义",
    reserved: "语义色保留",
    wallNote:
      "危险 / 信息 / 成功 / 警告四色留给状态色，主题色不再重复取它们——同值会让状态失去辨识。",
    chartColor: "图表色",
    chartNote: "图表色只给彩色家族——图表系列不能落成灰。",
    radius: "圆角",
    shadow: "阴影",
    series: {
      soft: "柔和",
      halo: "光晕",
      glow: "辉光",
      inner: "内阴影",
      layered: "分层",
      elevation: "层级",
    },
    shadowNote: "选系列即可，大小由组件决定。",
    shadowHint: {
      bright: "适合亮色阴影，想要发光感就选亮色。",
      dark: "适合暗色阴影，想要投影感就选暗色。",
    },
    fonts: "字体",
    fontSans: "正文",
    fontMono: "等宽",
    reset: "重置",
    presetCode: "复制预设码",
    presetCopied: "已复制预设码",
    exportPrompt: "导出 Prompt",
    promptCopied: "已复制 Prompt",
    url: "litefy.top — 每个组件，都用您的主题",
    contrast: "颜色对比",
    contrastNote: "所选配色各配对的 WCAG 对比值——AA ≥ 4.5，AAA ≥ 7，大字 ≥ 3。",
    gradeLarge: "大字",
    gradeFail: "未通过",
    activity: "每周活跃",
    activityNote: "五种图表配色。",
    browse: "浏览组件",
    motion: {
      tags: { hover: "悬停换色", press: "按压压暗", focus: "聚焦环" },
      demos: { hover: "悬停我", press: "按住我", focus: "聚焦我" },
      notes: {
        hover: "背景换 hover 档——时长与缓动随 motion-frame 令牌。",
        press: "按压压暗——本车道位移档答 0，从当前值接续、可反向打断。",
        focus: "按 Tab 查看 2px 焦点环。",
      },
      timing: "微反馈 {sm} · 小过渡 {md} · 大过渡 {lg}",
    },
  },
} as const;

const CONTRAST_PAIRS = [
  { fg: "foreground", bg: "background", zh: "文字 / 画布", en: "Text / canvas" },
  { fg: "muted-fg", bg: "background", zh: "次要文字 / 画布", en: "Secondary text / canvas" },
  { fg: "primary-fg", bg: "primary", zh: "品牌文字 / 品牌色", en: "Brand text / brand" },
  { fg: "muted-fg", bg: "muted", zh: "次要文字 / 次要背景", en: "Secondary text / surface" },
  { fg: "accent-fg", bg: "accent", zh: "强调文字 / 强调色", en: "Accent text / accent" },
] as const;

type ContrastGrade = "aaa" | "aa" | "large" | "fail";

function contrastGradeOf(ratio: number | null): ContrastGrade | null {
  if (ratio === null) return null;
  if (ratio >= 7) return "aaa";
  if (ratio >= 4.5) return "aa";
  if (ratio >= 3) return "large";
  return "fail";
}

function ContrastPreview({ lang }: { lang: "zh" | "en" }) {
  const t = LABELS[lang];
  const [rows, setRows] = useState<
    { key: string; fg: string; bg: string; label: string; ratio: number | null }[]
  >([]);
  useEffect(() => {
    const read = () => {
      setRows(
        CONTRAST_PAIRS.map((pair) => {
          const bg = resolveTokenColor(`var(--${pair.bg})`);
          const fg = resolveTokenColor(`var(--${pair.fg})`);
          return {
            key: `${pair.fg}-on-${pair.bg}`,
            fg: pair.fg,
            bg: pair.bg,
            label: pair[lang],
            ratio: bg && fg ? contrastRatio(bg, fg) : null,
          };
        }),
      );
    };
    read();
    const mode = new MutationObserver(read);
    mode.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });
    const layer = new MutationObserver(read);
    layer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => {
      mode.disconnect();
      layer.disconnect();
    };
  }, [lang]);
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map((row) => {
        const grade = contrastGradeOf(row.ratio);
        const gradeText =
          grade === null
            ? "—"
            : grade === "aaa"
              ? "AAA"
              : grade === "aa"
                ? "AA"
                : grade === "large"
                  ? t.gradeLarge
                  : t.gradeFail;
        return (
          <div
            key={row.key}
            className="flex min-h-20 flex-col justify-between rounded-sm border border-border p-3"
            style={{ backgroundColor: `var(--${row.bg})`, color: `var(--${row.fg})` }}
          >
            <span className="text-2xl font-bold leading-none">Aa</span>
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-xs font-medium">{row.label}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-semibold">
                  {row.ratio === null ? "—" : row.ratio.toFixed(2)}
                </span>
                <span
                  className={`inline-flex h-5 items-center rounded-sm px-1.5 text-xs leading-4 font-medium ${
                    grade === null
                      ? "bg-muted text-muted-fg"
                      : grade === "fail"
                        ? "bg-destructive text-destructive-fg"
                        : "bg-success text-success-fg"
                  }`}
                >
                  {gradeText}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const SANS_OPTIONS = [
  { value: FACTORY_SNAPSHOT.fonts.sans, label: "Gill Sans" },
  { value: "Inter, system-ui, sans-serif", label: "Inter / System" },
  { value: '"Segoe UI", "Helvetica Neue", system-ui, sans-serif', label: "Segoe UI / Helvetica" },
  { value: 'Georgia, "Times New Roman", serif', label: "Georgia" },
  { value: '"Noto Sans SC", "PingFang SC", system-ui, sans-serif', label: "Noto Sans SC" },
];

const MONO_OPTIONS = [
  { value: FACTORY_SNAPSHOT.fonts.mono, label: "System mono" },
  { value: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, "PingFang SC", "Microsoft YaHei", "Noto Sans SC", monospace', label: "JetBrains Mono" },
  { value: 'ui-monospace, Consolas, "Courier New", "PingFang SC", "Microsoft YaHei", "Noto Sans SC", monospace', label: "Consolas" },
];

const MOTION_DEMOS = [
  {
    key: "hover",
    code: "hover:bg-accent hover:text-accent-fg motion-frame",
    brick: "hover:bg-accent hover:text-accent-fg",
  },
  { key: "press", code: "active:crush motion-frame", brick: "active:crush" },
  { key: "focus", code: "focus-visible:focus-ring motion-frame", brick: "focus-visible:focus-ring" },
] as const;

function useSchemeDurations() {
  const [durations, setDurations] = useState({ sm: "", md: "", lg: "" });
  useEffect(() => {
    const read = () => {
      const cs = getComputedStyle(document.documentElement);
      setDurations({
        sm: cs.getPropertyValue("--duration-sm").trim(),
        md: cs.getPropertyValue("--duration-md").trim(),
        lg: cs.getPropertyValue("--duration-lg").trim(),
      });
    };
    read();
    const mode = new MutationObserver(read);
    mode.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const layer = new MutationObserver(read);
    layer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => {
      mode.disconnect();
      layer.disconnect();
    };
  }, []);
  return durations;
}

export function appearanceMeta() {
  return ({ params }: { params: { lang?: string } }) => {
    const lang = params.lang === "zh" ? "zh" : "en";
    const t = LABELS[lang];
    return [
      { title: `${t.title} - Litefy UI` },
      { name: "description", content: t.sub },
      { name: "robots", content: "index, follow" },
      { rel: "canonical", href: `${siteUrl}/${lang}/showcase/custom` },
    ];
  };
}

function PreviewCard({
  title,
  note,
  children,
  className,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`card bg-card text-card-fg max-w-none${className ? ` ${className}` : ""}`}>
      <div className="flex flex-col gap-4 p-4">
        <div className="flex flex-col gap-1">
          <h3 className="text-base font-semibold">{title}</h3>
          <span className="text-xs typo-secondary">{note}</span>
        </div>
        {children}
      </div>
    </div>
  );
}


function colorDistance(a: string, b: string) {
  const x = parseOklch(a);
  const y = parseOklch(b);
  if (!x || !y) return null;
  const dh = Math.abs((((x.h - y.h) % 360) + 540) % 360 - 180);
  const dl = Math.abs(x.l - y.l);
  const dc = Math.abs(x.c - y.c);
  if (dl > 0.005 || dc > 0.004) return null;
  if (x.c >= 0.002 && y.c >= 0.002 && dh > 1.5) return null;
  return dl + dc + (x.c >= 0.002 && y.c >= 0.002 ? dh / 360 : 0);
}

function resolveColor(value: string, lang: "zh" | "en") {
  let best: { family: string; shade: number; name: string; distance: number } | null = null;
  for (const family of TAILWIND_FAMILIES) {
    for (const shade of TAILWIND_SHADES) {
      const distance = colorDistance(family.shades[shade], value);
      if (distance === null) continue;
      if (best && best.distance <= distance) continue;
      best = { family: family.key, shade, name: `${family.label[lang]} ${shade}`, distance };
    }
  }
  return best;
}

type Slot = "primary" | "muted" | "accent" | "background" | "shadowColor" | "chart";

const NEUTRAL_FAMILIES = new Set(["slate", "gray", "zinc", "neutral", "stone"]);

const SEMANTIC_SLOTS = ["destructive", "info", "success", "warning"] as const;
const SEMANTIC_BLOCKED_SLOTS = new Set<Slot>(["primary", "accent"]);

function ColorRow({
  label,
  value,
  name,
  onOpen,
}: {
  label: string;
  value: string;
  name: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onOpen}
      className="flex w-full items-center gap-2 rounded-sm border-hair border-border px-2 py-1.5 text-left text-foreground hover:bg-accent hover:text-accent-fg"
    >
      <span
        aria-hidden="true"
        className="size-4 shrink-0 rounded-xs border-hair border-border"
        style={{ backgroundColor: value }}
      />
      <span className="text-sm font-medium">{label}</span>
      <span className="ms-auto truncate text-xs">{name}</span>
      <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
    </button>
  );
}

function ColorWall({
  label,
  value,
  lang,
  blockSemantic = false,
  chromaticOnly = false,
  onPick,
}: {
  label: string;
  value: string;
  lang: "zh" | "en";
  blockSemantic?: boolean;
  chromaticOnly?: boolean;
  onPick: (value: string) => void;
}) {
  const t = LABELS[lang];
  const current = resolveColor(value, lang);
  const families = chromaticOnly
    ? TAILWIND_FAMILIES.filter((family) => !NEUTRAL_FAMILIES.has(family.key))
    : TAILWIND_FAMILIES;
  const semantic =
    blockSemantic && typeof document !== "undefined"
      ? SEMANTIC_SLOTS.map((slot) =>
          getComputedStyle(document.documentElement).getPropertyValue(`--${slot}`).trim(),
        ).filter(Boolean)
      : [];
  const reservedBy = (cellValue: string) =>
    semantic.find((token) => colorDistance(token, cellValue) !== null);

  return (
    <div role="group" aria-label={`${label} ${t.wall}`} className="max-h-[62vh] overflow-auto">
      {blockSemantic && (
        <p className="mb-2 text-xs typo-secondary">{t.wallNote}</p>
      )}
      {chromaticOnly && (
        <p className="mb-2 text-xs typo-secondary">{t.chartNote}</p>
      )}
      {families.map((family, index) => (
        <div
          key={family.key}
          className={index < families.length - 1 ? "border-b border-border pb-3" : ""}
        >
          <span className="mb-1.5 block text-sm typo-secondary">{family.label[lang]}</span>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(2.75rem,1fr))] gap-2">
            {TAILWIND_SHADES.map((shade) => {
              const cellValue = family.shades[shade];
              const selected = current?.family === family.key && current.shade === shade;
              const name = `${family.label[lang]} ${shade}`;
              const reserved = reservedBy(cellValue);
              return (
                <button
                  key={shade}
                  type="button"
                  aria-label={reserved ? `${name} · ${t.reserved}` : name}
                  aria-pressed={selected}
                  disabled={Boolean(reserved)}
                  title={reserved ? `${name} · ${t.reserved}` : name}
                  onClick={() => {
                    const parsed = parseOklch(cellValue);
                    if (parsed) onPick(formatOklch(parsed));
                  }}
                  className={
                    reserved
                      ? "flex cursor-not-allowed flex-col items-center gap-1 opacity-35"
                      : "flex flex-col items-center gap-1"
                  }
                >
                  <span
                    className="block aspect-square w-full rounded-xs border-hair border-border focus-visible:focus-ring"
                    style={{ backgroundColor: cellValue }}
                  />
                  <span
                    className={
                      selected
                        ? "rounded-full border border-foreground px-1.5 text-[11px] font-medium tabular-nums text-foreground"
                        : "px-1.5 text-[11px] tabular-nums typo-secondary"
                    }
                  >
                    {shade}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function styleAiPrompt(code: string, lang: "zh" | "en"): string {
  if (lang === "zh") {
    return `请在我的 Litefy 项目根目录执行下面这条命令，把主题编辑器里的这套自定义风格应用进去：\n\nnpx litefy style --preset "${code}"\n\n它只会重写 styles/index.css 与 styles/design.md，并在 litefy.json 记下 scheme: "custom" 与 stylePreset，不要改动组件、皮肤或依赖；执行完请重新阅读 styles/design.md 再编写 UI。`;
  }
  return `Apply this custom style from the Litefy theme editor to my project by running this command in the project root:\n\nnpx litefy style --preset "${code}"\n\nIt only rewrites styles/index.css and styles/design.md and stores scheme: "custom" plus stylePreset in litefy.json — leave components, skins and dependencies untouched, then re-read styles/design.md before writing UI.`;
}

export function AppearanceView() {
  const params = useParams<{ lang: string }>();
  const { key } = useLocation();
  const navigate = useNavigate();
  const lang = params.lang === "zh" ? "zh" : "en";
  const t = LABELS[lang];
  const {
    Button,
    SegmentGroup,
    Select,
    cn,
  } = useSiteSkin();
  const tint = useThemeTint();
  const value: CustomStyleSnapshot = tint.snapshot ?? FACTORY_SNAPSHOT;
  const radius = Math.round(Number.parseFloat(value.radius.base) || 0);
  const [editingColor, setEditingColor] = useState<Slot | null>(null);
  const { theme, setTheme } = useTheme();
  const shelf: ThemeMode = resolveShelf(theme);
  const shelfColors =
    shelf === "dark" ? (value.colors.dark ?? DARK_SHELF) : value.colors.light;
  const shadowColor =
    shelf === "dark"
      ? value.shadow.darkColor || value.shadow.color || DEFAULT_SHADOW_INK
      : value.shadow.color || DEFAULT_SHADOW_INK;
  const chartColor =
    shelf === "dark"
      ? (value.chart?.dark ?? value.chart?.light ?? CHART_ANCHOR)
      : (value.chart?.light ?? CHART_ANCHOR);
  const colorSlots: { key: Slot; label: string; value: string }[] = [
    { key: "primary", label: t.brand, value: shelfColors.primary },
    { key: "chart", label: t.chartColor, value: chartColor },
    { key: "muted", label: t.muted, value: shelfColors.muted },
    { key: "accent", label: t.accent, value: shelfColors.accent },
    { key: "background", label: t.canvas, value: shelfColors.background },
    { key: "shadowColor", label: t.shadowInk, value: shadowColor },
  ];
  const editingSlot = colorSlots.find((slot) => slot.key === editingColor) ?? null;
  const [presetCopied, setPresetCopied] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);
  const durations = useSchemeDurations();
  const timingLine = t.motion.timing
    .replace("{sm}", durations.sm)
    .replace("{md}", durations.md)
    .replace("{lg}", durations.lg);

  const docsHref = `/${lang}/docs`;
  const goBack = () => {
    if (key && key !== "default") navigate(-1);
    else navigate(docsHref);
  };

  const copyPresetCode = async () => {
    if (await copyText(encodeStylePreset(value))) {
      setPresetCopied(true);
      window.setTimeout(() => setPresetCopied(false), 2000);
    }
  };

  const exportPrompt = async () => {
    if (await copyText(styleAiPrompt(encodeStylePreset(value), lang))) {
      setPromptCopied(true);
      window.setTimeout(() => setPromptCopied(false), 2000);
    }
  };

  const withFont = (options: { value: string; label: string }[], current: string) =>
    options.some((option) => option.value === current)
      ? options
      : [{ value: current, label: current.split(",")[0].replaceAll('"', "") }, ...options];

  return (
    <HomeShell locale={lang}>
      <section className="mx-auto flex w-full max-w-288 flex-col gap-6 px-4 py-8 md:px-6 lg:px-8">
        <header className="flex flex-col gap-1">
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-2xl font-bold">{t.heading}</h1>
            <Button
              data-variant="outline"
              icon={<ArrowLeft aria-hidden />}
              aria-label={t.back}
              title={t.back}
              onClick={goBack}
              className="size-10 shrink-0"
            />
          </div>
          <p className="text-sm text-foreground">{t.sub}</p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[20rem_minmax(0,1fr)]">
          <div className="card bg-card text-card-fg max-w-none">
            <div className="flex flex-col gap-6 p-3">
            <section className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold">{t.palette}</h2>
                <SegmentGroup
                  aria-label={t.shelf}
                  className="min-w-0"
                  value={shelf}
                  options={(["light", "dark"] as const).map((mode) => ({
                    value: mode,
                    label: t.shelves[mode],
                  }))}
                  onValueChange={(next) => setTheme(next as "light" | "dark")}
                />
              </div>
              <div className="flex flex-col gap-2">
                {colorSlots.map((slot) => (
                  <ColorRow
                    key={slot.key}
                    label={slot.label}
                    value={slot.value}
                    name={resolveColor(slot.value, lang)?.name ?? t.custom}
                    onOpen={() => setEditingColor(slot.key)}
                  />
                ))}
              </div>
            </section>

            <section className="flex flex-col gap-3 border-t pt-4">
              <h2 className="text-lg font-semibold">{t.shape}</h2>
              <div className="flex flex-col gap-2">
                <h3 className="m-0 text-sm font-semibold text-foreground">{t.radius}</h3>
                <div
                  role="group"
                  aria-label={t.radius}
                  className="grid w-full max-w-[20rem] grid-cols-4 gap-1 rounded-md border-hair border-border p-1"
                >
                  {RADIUS_PRESETS.map((preset) => {
                    const active = radius === preset.px;
                    return (
                      <button
                        key={preset.key}
                        type="button"
                        aria-pressed={active}
                        aria-label={`${t.radius} ${preset[lang]}`}
                        onClick={() => tint.setRadius(`${preset.px}px`)}
                        className={cn(
                          "flex flex-col items-center gap-1 rounded-sm py-2 motion-frame focus-visible:focus-ring",
                          active ? "bg-primary text-primary-fg" : "text-foreground hover:bg-muted hover:text-muted-fg",
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className="size-8 border-t-2 border-l-2 border-current"
                          style={{ borderTopLeftRadius: preset.px }}
                        />
                        <span
                          className={cn(
                            "text-[11px]",
                            active ? "text-primary-fg" : "text-inherit",
                          )}
                        >
                          {preset[lang]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="m-0 text-sm font-semibold text-foreground">{t.shadow}</h3>
                <div
                  role="group"
                  aria-label={t.shadow}
                  className="grid w-full max-w-[20rem] grid-cols-3 gap-x-3 gap-y-6 py-1"
                >
                  {SHADOW_SERIES.map((series) => {
                    const active = value.shadow.series === series;
                    return (
                      <button
                        key={series}
                        type="button"
                        aria-pressed={active}
                        onClick={() => tint.setShadowSeries(series)}
                        className={cn(
                          "flex h-9 items-center justify-center rounded-xs border-hair bg-background text-[11px] motion-frame focus-visible:focus-ring",
                          active
                            ? "border-primary font-medium text-primary-independent"
                            : "border-border typo-secondary hover:border-foreground hover:text-foreground",
                        )}
                        style={{ boxShadow: shadowSeriesCss(series, shelf) }}
                      >
                        {t.series[series]}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs typo-secondary">
                  {value.shadow.series === "soft" ||
                  value.shadow.series === "halo" ||
                  value.shadow.series === "glow"
                    ? t.shadowHint.bright
                    : t.shadowHint.dark}
                </span>
              </div>
            </section>

            <section className="flex flex-col gap-3 border-t pt-4">
              <h2 className="text-lg font-semibold">{t.fonts}</h2>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-foreground">{t.fontSans}</span>
                <Select
                  aria-label={t.fontSans}
                  options={withFont(SANS_OPTIONS, value.fonts.sans)}
                  value={value.fonts.sans}
                  onValueChange={(next) => tint.setFonts(next, value.fonts.mono)}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-foreground">{t.fontMono}</span>
                <Select
                  aria-label={t.fontMono}
                  options={withFont(MONO_OPTIONS, value.fonts.mono)}
                  value={value.fonts.mono}
                  onValueChange={(next) => tint.setFonts(value.fonts.sans, next)}
                />
              </label>
            </section>

            <div className="flex flex-col gap-2 border-t pt-4">
              <Button data-variant="primary" onClick={() => void copyPresetCode()}>
                {presetCopied ? t.presetCopied : t.presetCode}
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button data-variant="outline" onClick={() => void exportPrompt()}>
                  {promptCopied ? t.promptCopied : t.exportPrompt}
                </Button>
                <Button data-variant="outline" onClick={() => void tint.reset()}>
                  {t.reset}
                </Button>
              </div>
            </div>
          </div>
          </div>

          {}
          <div className={cn("card bg-card text-card-fg", "hidden lg:block")}>
            <div className="flex items-center gap-3 bg-muted px-4 py-2.5">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-pill bg-destructive-fill" />
                <span className="size-2.5 rounded-pill bg-warning-fill" />
                <span className="size-2.5 rounded-pill bg-success-fill" />
              </div>
              <span className="truncate font-mono text-xs text-muted-fg">{t.url}</span>
            </div>

            <div className="grid gap-4 p-4 sm:grid-cols-2">
              <PreviewCard title={t.contrast} note={t.contrastNote} className="sm:col-span-2">
                <ContrastPreview lang={lang} />
              </PreviewCard>

              <PreviewCard title={t.shadow} note={t.shadowNote}>
                <div className="grid grid-cols-5 gap-3 rounded-sm bg-muted px-3 py-4">
                  {ELEVATION_SCALES.map((scale) => (
                    <div key={scale.token} className="flex min-w-0 flex-col items-center gap-2">
                      <div
                        aria-hidden="true"
                        className="aspect-square w-full rounded-sm bg-background"
                        style={{ boxShadow: `var(${scale.token})` }}
                      />
                      <span className="truncate text-[10px] text-muted-fg">{scale[lang]}</span>
                    </div>
                  ))}
                </div>
              </PreviewCard>

              {MOTION_DEMOS.map((demo) => (
                <PreviewCard
                  key={demo.key}
                  title={t.motion.tags[demo.key]}
                  note={t.motion.notes[demo.key]}
                >
                  <code className="font-mono text-xs typo-secondary">{demo.code}</code>
                  <div className="flex justify-center rounded-sm bg-muted px-4 py-4">
                    <button
                      type="button"
                      className={cn(
                        "cursor-pointer rounded-xs border-hair border-border bg-background px-4 py-2 text-sm font-semibold text-foreground motion-frame focus-visible:focus-ring",
                        demo.brick,
                      )}
                    >
                      {t.motion.demos[demo.key]}
                    </button>
                  </div>
                  {demo.key === "focus" && (
                    <span className="font-mono text-xs tabular-nums typo-secondary">
                      {timingLine}
                    </span>
                  )}
                </PreviewCard>
              ))}
            </div>

            <div className="border-t-hair px-4 py-3 text-center">
              <Link to={`/${lang}`} className="text-sm hover:underline underline-offset-4">
                {t.browse}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {editingSlot && (
        <Dialog
          open
          title={editingSlot.label}
          close="icon"
          classNames={{ content: "sm:max-w-[40rem]" }}
          onOpenChange={(next: boolean) => {
            if (!next) setEditingColor(null);
          }}
        >
          <ColorWall
            label={editingSlot.label}
            value={editingSlot.value}
            lang={lang}
            blockSemantic={SEMANTIC_BLOCKED_SLOTS.has(editingSlot.key)}
            chromaticOnly={editingSlot.key === "chart"}
            onPick={(next) => {
              if (editingSlot.key === "chart") tint.setChartColor(shelf, next);
              else if (editingSlot.key === "shadowColor") tint.setShadowColor(shelf, next);
              else tint.setColor(shelf, editingSlot.key, next);
              setEditingColor(null);
            }}
          />
        </Dialog>
      )}
    </HomeShell>
  );
}
