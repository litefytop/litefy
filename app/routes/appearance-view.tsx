import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { ArrowLeft, Bell, ChevronRight } from "@/components/icons";
import { HomeShell } from "@/components/docs-shell";
import { useSiteSkin } from "@/components/site-skin";
import type { SiteSkin } from "@/components/site-skin";
import { copyText } from "@/lib/clipboard";
import { siteUrl } from "@/lib/shared";
import { Dialog } from "@/ui/skins";
import { TAILWIND_FAMILIES, TAILWIND_SHADES } from "@/lib/tailwind-palette";
import {
  DEFAULT_SHADOW_INK,
  FACTORY_SNAPSHOT,
  SHADOW_SERIES,
  formatOklch,
  parseOklch,
  shadowSeriesCss,
  useThemeTint,
  type CustomStyleSnapshot,
} from "@/lib/style-derive";

/* 圆角只给四档（无 / 小 / 中 / 大），阴影只给系列——数值微调全部收掉。 */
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
    shape: "Shape",
    brand: "Brand",
    muted: "Secondary surface",
    accent: "Accent",
    canvas: "Canvas",
    shadowInk: "Shadow colour",
    wall: "Palette",
    custom: "Custom",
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
    fonts: "Fonts",
    fontSans: "Sans",
    fontMono: "Mono",
    reset: "Reset",
    exportCss: "Export CSS",
    copied: "Copied",
    url: "litefy.top — every component, your theme",
    actions: "Actions",
    actionsNote: "Buttons, badges and emphasis.",
    primary: "Primary",
    outline: "Outline",
    text: "Text",
    account: "Create account",
    accountNote: "Inputs and form controls.",
    email: "Email",
    terms: "Accept terms",
    newsletter: "Weekly newsletter",
    signUp: "Sign up",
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
    shape: "形状",
    brand: "品牌色",
    muted: "次要背景",
    accent: "强调",
    canvas: "画布",
    shadowInk: "阴影色",
    wall: "色板",
    custom: "自定义",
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
    fonts: "字体",
    fontSans: "正文",
    fontMono: "等宽",
    reset: "重置",
    exportCss: "导出 CSS",
    copied: "已复制",
    url: "litefy.top — 每个组件，都用您的主题",
    actions: "操作",
    actionsNote: "按钮、徽章与强调。",
    primary: "主要",
    outline: "描边",
    text: "文字",
    account: "创建账户",
    accountNote: "输入框与表单控件。",
    email: "邮箱",
    terms: "接受条款",
    newsletter: "每周简报",
    signUp: "注册",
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

const CHIPS = [
  { key: "primary", label: { zh: "进行中", en: "In progress" } },
  { key: "success", label: { zh: "已完成", en: "Completed" } },
  { key: "destructive", label: { zh: "已取消", en: "Cancelled" } },
] as const;

const SANS_OPTIONS = [
  { value: FACTORY_SNAPSHOT.fonts.sans, label: "Gill Sans" },
  { value: "Inter, system-ui, sans-serif", label: "Inter / System" },
  { value: '"Segoe UI", "Helvetica Neue", system-ui, sans-serif', label: "Segoe UI / Helvetica" },
  { value: 'Georgia, "Times New Roman", serif', label: "Georgia" },
  { value: '"Noto Sans SC", "PingFang SC", system-ui, sans-serif', label: "Noto Sans SC" },
];

const MONO_OPTIONS = [
  { value: FACTORY_SNAPSHOT.fonts.mono, label: "System mono" },
  { value: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace', label: "JetBrains Mono" },
  { value: 'ui-monospace, Consolas, "Courier New", monospace', label: "Consolas" },
];

/* 动效演示砖：类串即教学内容，形同各车道 showcase 交互法则 demo（演示砖豁免静态展示律）。 */
const MOTION_DEMOS = [
  {
    key: "hover",
    code: "hover:bg-accent hover:text-accent-foreground motion-frame",
    brick: "hover:bg-accent hover:text-accent-foreground",
  },
  { key: "press", code: "active:crush motion-frame", brick: "active:crush" },
  { key: "focus", code: "focus-visible:focus-ring motion-frame", brick: "focus-visible:focus-ring" },
] as const;

/* 三档时长实读：微反馈 / 小过渡 / 大过渡 = --duration-sm/md/lg 的计算值。
   减动效偏好下读回 0ms；随根元素 class 与覆盖层变化重读。 */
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
      { rel: "canonical", href: `${siteUrl}/${lang}/tools/appearance` },
    ];
  };
}

function PreviewCard({
  title,
  note,
  children,
  className,
  Card,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
  className?: string;
  Card: SiteSkin["Card"];
}) {
  return (
    <Card className={`max-w-none${className ? ` ${className}` : ""}`} classNames={{ inner: "flex flex-col gap-4 p-4" }}>
      <div className="flex flex-col gap-1">
        <h3 className="text-base font-semibold">{title}</h3>
        <span className="text-xs text-muted-foreground">{note}</span>
      </div>
      {children}
    </Card>
  );
}

/* 一个槽位收起时只有一行：当前色 + 槽名 + 命中名 + 箭头。点开是整面 Tailwind 颜色墙
   （22 个色相家族 × 11 档明度），点任一格即写入快照并收起，不需要手调。 */

/* 色板字面量与快照值格式不同（多一位小数、色相两位），按解析后的分量比较；
   归一化后多个家族可能撞车（中性灰与锌灰的 100 只差 0.001），取分量距离最近的那个。 */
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
      if (distance === null || (best && best.distance <= distance)) continue;
      best = { family: family.key, shade, name: `${family.label[lang]} ${shade}`, distance };
    }
  }
  return best;
}

type Slot = "primary" | "muted" | "accent" | "background" | "shadowColor";

/* 槽位收起时只有一行（当前色点 + 槽名 + 命中档位 + 右箭头）；点开才挂出弹窗，
   弹窗里是整面 Tailwind 色墙：22 个色相家族为纵轴、11 档明度为横轴，点格即应用并关窗。 */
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
      className="flex w-full items-center gap-2 rounded-sm border-hair border-border px-2 py-1.5 text-left hover:bg-muted"
    >
      <span
        aria-hidden="true"
        className="size-4 shrink-0 rounded-xs border-hair border-border"
        style={{ backgroundColor: value }}
      />
      <span className="text-sm font-medium text-foreground">{label}</span>
      <span className="ms-auto truncate text-xs text-muted-foreground">{name}</span>
      <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    </button>
  );
}

function ColorWall({
  label,
  value,
  lang,
  onPick,
}: {
  label: string;
  value: string;
  lang: "zh" | "en";
  onPick: (value: string) => void;
}) {
  const { cn } = useSiteSkin();
  const t = LABELS[lang];
  const current = resolveColor(value, lang);

  return (
    <div role="group" aria-label={`${label} ${t.wall}`} className="max-h-[62vh] overflow-auto">
      <div className="sm:min-w-[21.25rem]">
        <div className="sm:sticky sm:top-0 sm:z-10 sm:bg-background hidden sm:grid sm:grid-cols-[4.5rem_repeat(11,minmax(0,1fr))] sm:items-center sm:gap-1">
          <span aria-hidden="true" />
          {TAILWIND_SHADES.map((shade) => (
            <span key={shade} className="text-center text-xs tabular-nums text-muted-foreground">
              {shade}
            </span>
          ))}
        </div>
        {TAILWIND_FAMILIES.map((family, index) => (
          <div
            key={family.key}
            className={cn(
              "flex flex-col gap-2 pb-3 sm:grid sm:grid-cols-[4.5rem_repeat(11,minmax(0,1fr))] sm:items-center sm:gap-1 sm:pb-0",
              index < TAILWIND_FAMILIES.length - 1 && "border-b border-border",
              "sm:border-b-0",
            )}
          >
            <span className="text-sm text-muted-foreground sm:truncate sm:pe-1">{family.label[lang]}</span>
            <div className="grid grid-cols-4 gap-2 sm:contents">
              {TAILWIND_SHADES.map((shade) => {
                const cellValue = family.shades[shade];
                const selected = current?.family === family.key && current.shade === shade;
                const name = `${family.label[lang]} ${shade}`;
                return (
                  <button
                    key={shade}
                    type="button"
                    aria-label={name}
                    aria-pressed={selected}
                    title={name}
                    onClick={() => {
                      const parsed = parseOklch(cellValue);
                      if (parsed) onPick(formatOklch(parsed));
                    }}
                    className="flex flex-col items-center gap-1 sm:block"
                  >
                    <span
                      className={cn(
                        "block aspect-square w-full rounded-xs border-hair border-border focus-visible:focus-ring",
                        selected && "outline-2 outline-offset-1 outline-foreground",
                      )}
                      style={{ backgroundColor: cellValue }}
                    />
                    <span className="text-[11px] tabular-nums text-muted-foreground sm:hidden">
                      {shade}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function AppearanceView() {
  const params = useParams<{ lang: string }>();
  const { key } = useLocation();
  const navigate = useNavigate();
  const lang = params.lang === "zh" ? "zh" : "en";
  const t = LABELS[lang];
  const {
    Badge,
    Button,
    Card,
    Checkbox,
    Input,
    Select,
    Switch,
    cardClasses,
    chipBase,
    chipVariants,
    cn,
  } = useSiteSkin();
  const tint = useThemeTint();
  const value: CustomStyleSnapshot = tint.snapshot ?? FACTORY_SNAPSHOT;
  const radius = Math.round(Number.parseFloat(value.radius.base) || 0);
  const [editingColor, setEditingColor] = useState<Slot | null>(null);
  const shadowColor = value.shadow.color || DEFAULT_SHADOW_INK;
  const colorSlots: { key: Slot; label: string; value: string }[] = [
    { key: "primary", label: t.brand, value: value.colors.primary },
    { key: "muted", label: t.muted, value: value.colors.muted },
    { key: "accent", label: t.accent, value: value.colors.accent },
    { key: "background", label: t.canvas, value: value.colors.background },
    { key: "shadowColor", label: t.shadowInk, value: shadowColor },
  ];
  const editingSlot = colorSlots.find((slot) => slot.key === editingColor) ?? null;
  const [copied, setCopied] = useState(false);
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

  const exportCss = async () => {
    if (await copyText(tint.exportCss())) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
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
          <Card
            className="max-w-none"
            classNames={{ inner: "flex flex-col gap-6 p-3" }}
          >
            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold">{t.palette}</h2>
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
                          active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted hover:text-muted-foreground",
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
                            active ? "text-primary-foreground" : "text-muted-foreground",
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
                            ? "border-primary font-medium text-primary"
                            : "border-border text-muted-foreground hover:border-foreground hover:text-foreground",
                        )}
                        style={{ boxShadow: shadowSeriesCss(series) }}
                      >
                        {t.series[series]}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs text-muted-foreground">{t.shadowNote}</span>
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
              <Button data-variant="primary" onClick={() => void exportCss()}>
                {copied ? t.copied : t.exportCss}
              </Button>
              <Button data-variant="outline" onClick={() => tint.reset()}>
                {t.reset}
              </Button>
            </div>
          </Card>

          {/* 预览区只在桌面出现：手机上编辑卡自上而下铺满，滑到底再看预览意义不大。 */}
          <div className={cn(cardClasses, "hidden lg:block")}>
            <div className="flex items-center gap-3 bg-muted px-4 py-2.5">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-pill bg-destructive" />
                <span className="size-2.5 rounded-pill bg-warning" />
                <span className="size-2.5 rounded-pill bg-success" />
              </div>
              <span className="truncate font-mono text-xs text-muted-foreground">{t.url}</span>
            </div>

            <div className="grid gap-4 p-4 sm:grid-cols-2">
              <PreviewCard title={t.actions} note={t.actionsNote} Card={Card}>
                <div className="flex flex-wrap items-center gap-3">
                  <Button>{t.primary}</Button>
                  <Button data-variant="outline">{t.outline}</Button>
                  <Button data-variant="text">{t.text}</Button>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {CHIPS.map((chip) => (
                    <span key={chip.key} className={cn(chipBase, chipVariants[chip.key])}>
                      {chip.label[lang]}
                    </span>
                  ))}
                  <Badge label={3}>
                    <Bell className="size-5" />
                  </Badge>
                </div>
              </PreviewCard>

              <PreviewCard title={t.account} note={t.accountNote} Card={Card}>
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-medium text-foreground">{t.email}</span>
                  <Input type="email" placeholder="you@company.com" aria-label={t.email} />
                </label>
                <Checkbox defaultChecked>{t.terms}</Checkbox>
                <Switch defaultChecked>{t.newsletter}</Switch>
                <Button className="w-full">{t.signUp}</Button>
              </PreviewCard>

              <PreviewCard title={t.shadow} note={t.shadowNote} Card={Card}>
                <div className="grid grid-cols-5 gap-3 rounded-sm bg-muted px-3 py-4">
                  {ELEVATION_SCALES.map((scale) => (
                    <div key={scale.token} className="flex min-w-0 flex-col items-center gap-2">
                      <div
                        aria-hidden="true"
                        className="aspect-square w-full rounded-sm bg-background"
                        style={{ boxShadow: `var(${scale.token})` }}
                      />
                      <span className="truncate text-[10px] text-muted-foreground">{scale[lang]}</span>
                    </div>
                  ))}
                </div>
              </PreviewCard>

              {MOTION_DEMOS.map((demo) => (
                <PreviewCard
                  key={demo.key}
                  title={t.motion.tags[demo.key]}
                  note={t.motion.notes[demo.key]}
                  Card={Card}
                >
                  <code className="font-mono text-xs text-muted-foreground">{demo.code}</code>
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
                    <span className="font-mono text-xs tabular-nums text-muted-foreground">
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
            value={editingSlot.key === "shadowColor" ? shadowColor : value.colors[editingSlot.key]}
            lang={lang}
            onPick={(next) => {
              if (editingSlot.key === "shadowColor") tint.setShadowColor(next);
              else tint.setColor(editingSlot.key, next);
              setEditingColor(null);
            }}
          />
        </Dialog>
      )}
    </HomeShell>
  );
}
