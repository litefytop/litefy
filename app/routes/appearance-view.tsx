import { useMemo, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import { ArrowLeft, Bell } from "@/components/icons";
import { HomeShell } from "@/components/docs-shell";
import { LiveSwatches } from "@/components/live-swatches";
import { useSiteSkin } from "@/components/site-skin";
import type { SiteSkin } from "@/components/site-skin";
import { copyText } from "@/lib/clipboard";
import { parseColorString } from "@/lib/color";
import { siteUrl } from "@/lib/shared";
import {
  FACTORY_SNAPSHOT,
  derive,
  formatOklch,
  parseOklch,
  srgbToOklch,
  useThemeTint,
  type CustomStyleSnapshot,
} from "@/lib/style-derive";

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
    radius: "Corner radius",
    radiusNote: "xs / sm / lg / xl follow the base",
    shadow: "Shadow",
    shadowBlur: "Blur",
    shadowAlpha: "Opacity",
    shadowOffset: "Offset",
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
    team: "Team",
    teamNote: "Avatars and identity.",
    online: "8 online now",
    browse: "Browse components",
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
    radius: "圆角",
    radiusNote: "xs / sm / lg / xl 跟随基准",
    shadow: "阴影",
    shadowBlur: "模糊",
    shadowAlpha: "不透明度",
    shadowOffset: "偏移",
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
    team: "团队",
    teamNote: "头像与身份。",
    online: "8 人当前在线",
    browse: "浏览组件",
  },
} as const;

const CHIPS = [
  { key: "primary", label: { zh: "进行中", en: "In progress" } },
  { key: "success", label: { zh: "已完成", en: "Completed" } },
  { key: "destructive", label: { zh: "已取消", en: "Cancelled" } },
] as const;

/* 柱高是静态装饰档（数字乘道类，不进 JS）；颜色读五枚语义令牌。 */
const WEEK_BARS = [
  { day: { zh: "周一", en: "Mon" }, barClass: "h-11", token: "--primary" },
  { day: { zh: "周二", en: "Tue" }, barClass: "h-18", token: "--info" },
  { day: { zh: "周三", en: "Wed" }, barClass: "h-14", token: "--success" },
  { day: { zh: "周四", en: "Thu" }, barClass: "h-22", token: "--warning" },
  { day: { zh: "周五", en: "Fri" }, barClass: "h-16", token: "--destructive" },
] as const;

const AVATARS = [
  { initials: "RD", face: "bg-primary text-primary-foreground" },
  { initials: "AK", face: "bg-info text-info-foreground" },
  { initials: "JM", face: "bg-success text-success-foreground" },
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
  Card,
}: {
  title: string;
  note: string;
  children: React.ReactNode;
  Card: SiteSkin["Card"];
}) {
  return (
    <Card className="max-w-none" classNames={{ inner: "flex flex-col gap-4 p-4" }}>
      <div className="flex flex-col gap-1">
        <h3 className="text-base font-semibold">{title}</h3>
        <span className="text-xs text-muted-foreground">{note}</span>
      </div>
      {children}
    </Card>
  );
}

/* One base colour: hue slider (keeps L / C) plus a raw value box that accepts
   any CSS colour and normalises it to an oklch literal on commit. */
function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const { Input, Slider, cn } = useSiteSkin();
  const [draft, setDraft] = useState(value);
  const [seen, setSeen] = useState(value);
  const color = parseOklch(value);

  /* External change (slider, reset, another tab) refills the box without an
     effect: adjusting state during render is the sanctioned pattern here. */
  if (seen !== value) {
    setSeen(value);
    setDraft(value);
  }

  const commit = () => {
    const parsed = parseColorString(draft.trim());
    if (!parsed) {
      setDraft(value);
      return;
    }
    onChange(formatOklch(srgbToOklch(parsed.r, parsed.g, parsed.b)));
  };

  return (
    <div className="flex flex-col gap-1.5">
      <span className="flex items-center gap-2 text-xs font-medium text-foreground">
        <span
          aria-hidden="true"
          className={cn("size-4 shrink-0 rounded-sm border-hair border-border")}
          style={{ backgroundColor: value }}
        />
        {label}
      </span>
      <Slider
        aria-label={label}
        min={0}
        max={360}
        step={1}
        value={Math.round(color?.h ?? 0)}
        hideValue
        onChange={(hue) => onChange(formatOklch({ l: color?.l ?? 0.5, c: color?.c ?? 0, h: hue }))}
      />
      <Input
        value={draft}
        aria-label={`${label} value`}
        spellCheck={false}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") commit();
        }}
      />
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
    Avatar,
    Badge,
    Button,
    Card,
    Checkbox,
    Input,
    Select,
    Slider,
    Switch,
    cardClasses,
    chipBase,
    chipVariants,
    cn,
  } = useSiteSkin();
  const tint = useThemeTint();
  const value: CustomStyleSnapshot = tint.snapshot ?? FACTORY_SNAPSHOT;
  const radius = Math.round(Number.parseFloat(value.radius.base) || 0);
  const radiusLadder = useMemo(() => derive(value, "light"), [value]);
  const [copied, setCopied] = useState(false);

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
          <Card className="max-w-none lg:sticky lg:top-16" classNames={{ inner: "flex flex-col gap-6 p-4" }}>
            <section className="flex flex-col gap-3">
              <h2 className="text-lg font-semibold">{t.palette}</h2>
              <div className="flex flex-col gap-4">
                <ColorField
                  label={t.brand}
                  value={value.colors.primary}
                  onChange={(next) => tint.setColor("primary", next)}
                />
                <ColorField
                  label={t.muted}
                  value={value.colors.muted}
                  onChange={(next) => tint.setColor("muted", next)}
                />
                <ColorField
                  label={t.accent}
                  value={value.colors.accent}
                  onChange={(next) => tint.setColor("accent", next)}
                />
                <ColorField
                  label={t.canvas}
                  value={value.colors.background}
                  onChange={(next) => tint.setColor("background", next)}
                />
              </div>
              <LiveSwatches lang={lang} />
            </section>

            <section className="flex flex-col gap-3 border-t pt-4">
              <h2 className="text-lg font-semibold">{t.shape}</h2>
              <div className="flex flex-col gap-1">
                <Slider
                  aria-label={t.radius}
                  label={t.radius}
                  min={0}
                  max={24}
                  step={1}
                  value={radius}
                  onChange={(next) => tint.setRadius(`${next}px`)}
                />
                <span className="text-xs text-muted-foreground">
                  {t.radiusNote} · {["--radius-xs", "--radius-sm", "--radius-lg", "--radius-xl"].map((token) => radiusLadder[token]).join(" / ")}
                </span>
              </div>

              <h3 className="m-0 text-sm font-semibold text-foreground">{t.shadow}</h3>
              <Slider
                aria-label={t.shadowBlur}
                label={t.shadowBlur}
                min={0}
                max={24}
                step={1}
                value={value.shadow.blur}
                onChange={(next) => tint.setShadow({ blur: next })}
              />
              <Slider
                aria-label={t.shadowAlpha}
                label={t.shadowAlpha}
                min={0}
                max={20}
                step={1}
                value={value.shadow.alpha}
                onChange={(next) => tint.setShadow({ alpha: next })}
              />
              <Slider
                aria-label={t.shadowOffset}
                label={t.shadowOffset}
                min={0}
                max={8}
                step={1}
                value={value.shadow.offsetY}
                onChange={(next) => tint.setShadow({ offsetY: next })}
              />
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

          <div className={cardClasses}>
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

              <PreviewCard title={t.activity} note={t.activityNote} Card={Card}>
                <div className="flex items-end gap-3">
                  {WEEK_BARS.map((bar) => (
                    <div key={bar.token} className="flex min-w-0 flex-1 flex-col items-center gap-2">
                      <div
                        aria-hidden="true"
                        className={cn("w-full border border-border", bar.barClass)}
                        style={{ backgroundColor: `var(${bar.token})` }}
                      />
                      <span className="text-xs text-muted-foreground">{bar.day[lang]}</span>
                    </div>
                  ))}
                </div>
              </PreviewCard>

              <PreviewCard title={t.team} note={t.teamNote} Card={Card}>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex -space-x-2">
                    {AVATARS.map((avatar) => (
                      <Avatar
                        key={avatar.initials}
                        className="size-9"
                        fallback={
                          <span
                            className={cn(
                              "flex size-full items-center justify-center text-xs font-strong",
                              avatar.face,
                            )}
                          >
                            {avatar.initials}
                          </span>
                        }
                      />
                    ))}
                    <Avatar
                      className="size-9"
                      fallback={
                        <span className="flex size-full items-center justify-center bg-muted text-xs font-strong text-muted-foreground">
                          +5
                        </span>
                      }
                    />
                  </div>
                  <span className="text-sm text-muted-foreground">{t.online}</span>
                </div>
              </PreviewCard>
            </div>

            <div className="border-t-hair px-4 py-3 text-center">
              <Link to={`/${lang}`} className="text-sm hover:underline underline-offset-4">
                {t.browse}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </HomeShell>
  );
}
