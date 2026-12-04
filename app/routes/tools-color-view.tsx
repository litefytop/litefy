import { HomeShell } from "@/components/docs-shell";
import { useLocation, useNavigate, useParams } from "react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowUpDown, Check, Copy } from "@/components/icons";
import { copyText } from "@/lib/clipboard";
import { useSiteSkin } from "@/components/site-skin";
import {
  blend,
  contrastRatio,
  resolveColor,
  toHex,
  toRgbString,
  type RGBA,
} from "@/lib/color";
import { siteUrl } from "@/lib/shared";
import { toSchemeHref } from "@/lib/style-templates";

const LABELS = {
  en: {
    title: "Color Tools",
    heading: "Color Tools",
    sub: "Alpha compositing and WCAG contrast over plain colors — browse the active scheme's tokens below.",
    effective: "Effective color",
    foreground: "Foreground color",
    base: "Base color",
    alpha: "Alpha",
    swap: "Swap colors",
    contrast: "Contrast checker",
    text: "Text color",
    background: "Background color",
    ratio: "Ratio",
    aaNormal: "AA body",
    aaaNormal: "AAA body",
    aaLarge: "AA large",
    aaaLarge: "AAA large",
    ui: "UI components",
    need3: "≥ 3.0",
    need45: "≥ 4.5",
    need7: "≥ 7.0",
    invalid: "Unparseable color",
    copied: "Copied",
    back: "Back",
    effNote: "alpha composited over the base color",
    preview: "Sample text preview",
    tokens: "Scheme tokens",
    tokensNote: "Click a swatch to copy the token's raw value",
    pairs: "Token pairs",
    pairsNote: "Sample text uses each token's paired foreground — display only",
    gradeAAA: "AAA",
    gradeAA: "AA",
    gradeLarge: "Large only",
    gradeFail: "Fail",
  },
  zh: {
    title: "颜色工具",
    heading: "颜色工具",
    sub: "透明度合成与 WCAG 对比度——纯颜色计算；方案令牌取色见下方令牌模块。",
    effective: "实际颜色",
    foreground: "前景色",
    base: "背景色",
    alpha: "透明度",
    swap: "互换颜色",
    contrast: "对比度检查",
    text: "文字色",
    background: "背景色",
    ratio: "比值",
    aaNormal: "AA 正文",
    aaaNormal: "AAA 正文",
    aaLarge: "AA 大字",
    aaaLarge: "AAA 大字",
    ui: "UI 组件",
    need3: "≥ 3.0",
    need45: "≥ 4.5",
    need7: "≥ 7.0",
    invalid: "无法解析的颜色",
    copied: "已复制",
    back: "返回",
    effNote: "透明度已对背景色合成",
    preview: "示例文字预览",
    tokens: "方案令牌",
    tokensNote: "点击色块复制令牌原值",
    pairs: "令牌配对",
    pairsNote: "示例文字取配对前景色——仅展示",
    gradeAAA: "AAA",
    gradeAA: "AA",
    gradeLarge: "仅大字",
    gradeFail: "未通过",
  },
} as const;

const TOKEN_NAMES = [
  "background",
  "foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "disabled",
  "disabled-foreground",
    "border",
  "primary",
  "primary-foreground",
  "primary-hover",
  "destructive",
  "destructive-foreground",
  "destructive-hover",
  "info",
  "info-foreground",
  "info-hover",
  "success",
  "success-foreground",
  "success-hover",
  "warning",
  "warning-foreground",
  "warning-hover",
] as const;

const TOKEN_PAIRS = [
  "background",
  "muted",
  "accent",
  "disabled",
  "primary",
  "destructive",
  "info",
  "success",
  "warning",
] as const;

// 密度档：改这一处即整页换档，全为数字乘道 class，不新开令牌
const DENSITIES = {
  compact: {
    sectionGap: "gap-4",
    cardPad: "p-3",
    resultSwatch: "size-12",
    swatch: "h-16",
    pairCell: "min-h-16",
  },
  standard: {
    sectionGap: "gap-6",
    cardPad: "p-4",
    resultSwatch: "size-16",
    swatch: "h-24",
    pairCell: "min-h-20",
  },
  relaxed: {
    sectionGap: "gap-8",
    cardPad: "p-6",
    resultSwatch: "size-20",
    swatch: "h-32",
    pairCell: "min-h-24",
  },
} as const;
const DENSITY = DENSITIES.standard;

type GradeLabels = {
  gradeAAA: string;
  gradeAA: string;
  gradeLarge: string;
  gradeFail: string;
};

function gradeOf(ratio: number | null, t: GradeLabels): { text: string; pass: boolean } {
  if (ratio === null) return { text: "—", pass: false };
  if (ratio >= 7) return { text: t.gradeAAA, pass: true };
  if (ratio >= 4.5) return { text: t.gradeAA, pass: true };
  if (ratio >= 3) return { text: t.gradeLarge, pass: true };
  return { text: t.gradeFail, pass: false };
}

export function toolsColorMeta(prefix: string) {
  return ({ params }: { params: { lang?: string } }) => {
    const lang = params.lang === "zh" ? "zh" : "en";
    const t = LABELS[lang];
    return [
      { title: `${t.title} - Litefy UI` },
      { name: "description", content: t.sub },
      { name: "robots", content: "index, follow" },
      { rel: "canonical", href: `${siteUrl}${prefix}/${lang}/tools/color` },
    ];
  };
}

function Swatch({ color, className }: { color: RGBA | null; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={"shrink-0 rounded-md border " + (className ?? "size-10")}
      style={color ? { backgroundColor: toRgbString(color) } : undefined}
    />
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const { Input } = useSiteSkin();
  const parsed =
    typeof document === "undefined" ? null : resolveColor(value);
  const pickerHex = parsed ? toHex({ ...parsed, a: 1 }) : "#000000";
  return (
    <label className="flex flex-col flex-1 gap-1" style={{ minWidth: 0 }}>
      <span className="text-xs font-medium text-foreground">{label}</span>
      <span className="flex items-center gap-2">
        <input
          type="color"
          value={pickerHex}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className="size-10 shrink-0 cursor-pointer rounded-md border border-border bg-transparent p-0.5"
        />
        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="font-mono text-sm"
        />
      </span>
    </label>
  );
}

function SwapButton({ label, onClick }: { label: string; onClick: () => void }) {
  const { Button } = useSiteSkin();
  return (
    <Button
      data-variant="outline"
      icon={<ArrowUpDown aria-hidden />}
      aria-label={label}
      title={label}
      onClick={onClick}
      className="size-10 shrink-0 self-center sm:self-end"
    />
  );
}

function PaletteTile({
  name,
  raw,
  copiedLabel,
}: {
  name: string;
  raw: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const { Button } = useSiteSkin();
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <Button
      data-variant="text"
      disabled={!raw}
      title={raw || undefined}
      aria-label={`${name}${raw ? ` — ${raw}` : ""}`}
      onClick={() => {
        if (!raw) return;
        void copyText(raw).then((ok) => {
          if (!ok) return;
          setCopied(true);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => setCopied(false), 3000);
          return undefined;
        });
      }}
      className="min-w-0 h-auto flex-col justify-start items-stretch gap-1 rounded-sm border border-border bg-background p-1 text-start hover:no-underline"
    >
      <span
        aria-hidden="true"
        className={`relative flex w-full items-center justify-center rounded-sm border border-border ${DENSITY.swatch}`}
        style={{ backgroundColor: `var(--${name})` }}
      >
        {copied && (
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-success text-success-foreground">
            <Check />
          </span>
        )}
      </span>
      <span className="truncate font-mono text-xs font-medium text-foreground">
        {name}
      </span>
      <span role="status" className="sr-only">
        {copied ? copiedLabel : ""}
      </span>
    </Button>
  );
}

function TokenPairs({ lang }: { lang: "en" | "zh" }) {
  const { Card } = useSiteSkin();
  const t = LABELS[lang];
  const [rows, setRows] = useState<{ name: string; ratio: number | null }[]>([]);
  useEffect(() => {
    const read = () => {
      setRows(
        TOKEN_PAIRS.map((name) => {
          const bg = resolveColor(`var(--${name})`);
          const fg = resolveColor(`var(--${name}-fg)`);
          const ratio = bg && fg ? contrastRatio(bg, fg) : null;
          return { name, ratio };
        }),
      );
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-brand", "data-muted"],
    });
    return () => mo.disconnect();
  }, []);
  return (
    <Card className="max-w-none" classNames={{ inner: `flex flex-col ${DENSITY.sectionGap} ${DENSITY.cardPad}` }}>
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold">{t.pairs}</h2>
        <span className="text-xs text-foreground">{t.pairsNote}</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map(({ name, ratio }) => {
          const g = gradeOf(ratio, t);
          return (
            <div
              key={name}
              className={`flex flex-col justify-between rounded-sm border border-border p-3 ${DENSITY.pairCell}`}
              style={{
                backgroundColor: `var(--${name})`,
                color: `var(--${name}-fg)`,
              }}
            >
              <span className="text-2xl font-bold leading-none">Aa</span>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-xs font-medium">{name}</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold">
                    {ratio === null ? "—" : ratio.toFixed(2)}
                  </span>
                  <span
                    className={`inline-flex h-5 items-center rounded-sm px-1.5 text-xs leading-4 font-medium ${g.pass ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"}`}
                  >
                    {g.text}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export function ColorToolsView() {
  const { Button, Card, NumberField, Slider } = useSiteSkin();
  const params = useParams<{ lang: string }>();
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  const lang = params.lang === "zh" ? "zh" : "en";
  const t = LABELS[lang];
  const docsHref = toSchemeHref(pathname, `/${lang}/docs`);
  const goBack = () => {
    if (key && key !== "default") navigate(-1);
    else navigate(docsHref);
  };

  const [mounted, setMounted] = useState(false);
  const mountedRef = useRef(false);
  useEffect(() => {
    if (mountedRef.current) return;
    mountedRef.current = true;
    setMounted(true);
  }, []);

  const [fg, setFg] = useState("#b91c1c");
  const [base, setBase] = useState("#ffffff");
  const [alphaPct, setAlphaPct] = useState(15);

  const [txt, setTxt] = useState("#b91c1c");
  const [bgc, setBgc] = useState("#fee2e2");

  const [hexCopied, setHexCopied] = useState(false);
  const hexTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(hexTimer.current), []);

  const flashHex = (text: string) => {
    if (!text) return;
    void copyText(text).then((ok) => {
      if (!ok) return;
      setHexCopied(true);
      window.clearTimeout(hexTimer.current);
      hexTimer.current = window.setTimeout(() => setHexCopied(false), 3000);
      return undefined;
    });
  };

  const tokenChips = useMemo(() => {
    if (!mounted) return [];
    const rootStyle = getComputedStyle(document.documentElement);
    return TOKEN_NAMES.map((name) => ({
      name,
      raw: rootStyle.getPropertyValue(`--${name}`).trim(),
    }));
  }, [mounted]);

  const computed = useMemo(() => {
    if (!mounted) return null;
    const fgC = resolveColor(fg);
    const baseC = resolveColor(base);
    const composite =
      fgC && baseC ? blend({ ...fgC, a: Math.min(1, Math.max(0, alphaPct / 100)) }, baseC) : null;
    const txtRaw = resolveColor(txt);
    const bgRaw = resolveColor(bgc);
    const pageBg = resolveColor("#ffffff");
    const bgEff = bgRaw && pageBg ? blend(bgRaw, pageBg) : null;
    const txtEff = txtRaw && bgEff ? blend(txtRaw, bgEff) : null;
    const ratio = txtEff && bgEff ? contrastRatio(txtEff, bgEff) : null;
    return { fgC, baseC, composite, txtEff, bgEff, ratio };
  }, [mounted, fg, base, alphaPct, txt, bgc]);

  const ratio = computed?.ratio ?? null;
  const badge = (label: string, need: number, pass: boolean) => (
    <span key={label} className={`inline-flex h-5 items-center gap-1 rounded-sm px-2 text-xs leading-4 font-medium whitespace-nowrap ${pass ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"}`}>
      {label} {need} {pass ? "✓" : "✗"}
    </span>
  );

  return (
    <HomeShell locale={lang}>
      <section className={`flex flex-col ${DENSITY.sectionGap} px-4 md:px-6 lg:px-8 mx-auto w-full max-w-288 py-8`}>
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

        <div className={`grid ${DENSITY.sectionGap} grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] items-start`}>
          <Card className="max-w-none" classNames={{ inner: `flex flex-col ${DENSITY.sectionGap} ${DENSITY.cardPad}` }}>
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-lg font-semibold">{t.effective}</h2>
              <span className="text-xs text-foreground">{t.effNote}</span>
            </div>
            <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
              <ColorField label={t.foreground} value={fg} onChange={setFg} />
              <SwapButton
                label={t.swap}
                onClick={() => {
                  setFg(base);
                  setBase(fg);
                }}
              />
              <ColorField label={t.base} value={base} onChange={setBase} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-xs font-medium text-foreground">{t.alpha} %</span>
              <div className="flex items-center gap-3">
                <NumberField
                  labelLayout="cell"
                  value={alphaPct}
                  onValueChange={(v?: number | string) => setAlphaPct(Number(v ?? 0))}
                  min={0}
                  max={100}
                  step={5}
                  className="shrink-0"
                />
                <Slider
                  min={0}
                  max={100}
                  step={5}
                  value={alphaPct}
                  onChange={setAlphaPct}
                  orientation="horizontal"
                  hideValue
                  className="flex-1"
                  aria-label={t.alpha}
                />
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-lg border bg-muted text-muted-foreground">
              <Swatch color={computed?.composite ?? null} className={DENSITY.resultSwatch} />
              <div className="flex flex-col gap-1" style={{ minWidth: 0 }}>
                <span className="font-mono text-sm font-medium truncate">
                  {computed?.composite ? toHex(computed.composite) : t.invalid}
                </span>
                <span className="truncate font-mono text-xs text-muted-foreground">
                  {computed?.composite ? toRgbString(computed.composite) : "—"}
                </span>
              </div>
              <div className="flex shrink-0 ms-auto gap-2">
                <Button
                  data-variant="outline"
                  icon={<Copy aria-hidden />}
                  status={{ icon: <Check className="rounded-full bg-success text-success-foreground p-0.5" />, active: hexCopied }}
                  disabled={!computed?.composite}
                  onClick={() => {
                    if (computed?.composite) flashHex(toHex(computed.composite));
                  }}
                >
                  HEX
                  <span role="status" className="sr-only">
                    {hexCopied ? t.copied : ""}
                  </span>
                </Button>
              </div>
            </div>
          </Card>

          <Card className="max-w-none" classNames={{ inner: `flex flex-col ${DENSITY.sectionGap} ${DENSITY.cardPad}` }}>
            <h2 className="text-lg font-semibold">{t.contrast}</h2>
            <div className="grid gap-4 sm:grid-cols-[1fr_auto_1fr] sm:items-end">
              <ColorField label={t.text} value={txt} onChange={setTxt} />
              <SwapButton
                label={t.swap}
                onClick={() => {
                  setTxt(bgc);
                  setBgc(txt);
                }}
              />
              <ColorField label={t.background} value={bgc} onChange={setBgc} />
            </div>
            <div
              className="flex items-center gap-4 p-4 rounded-lg border border-border"
              style={{
                backgroundColor: computed?.bgEff ? toRgbString(computed.bgEff) : undefined,
                color: computed?.txtEff ? toRgbString(computed.txtEff) : undefined,
              }}
            >
              <span className="text-3xl font-bold leading-none">Aa</span>
              <span className="text-sm truncate">{t.preview}</span>
              <div className="flex flex-col ms-auto text-end">
                <span className="text-xs">{t.ratio}</span>
                <span className="font-mono text-2xl font-semibold">
                  {ratio === null ? "—" : ratio.toFixed(2)}
                </span>
                <span className="text-xs font-medium">{gradeOf(ratio, t).text}</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {badge(t.aaNormal, 4.5, (ratio ?? 0) >= 4.5)}
              {badge(t.aaaNormal, 7, (ratio ?? 0) >= 7)}
              {badge(t.aaLarge, 3, (ratio ?? 0) >= 3)}
              {badge(t.aaaLarge, 4.5, (ratio ?? 0) >= 4.5)}
              {badge(t.ui, 3, (ratio ?? 0) >= 3)}
            </div>
          </Card>
        </div>

        <Card className="max-w-none" classNames={{ inner: `flex flex-col ${DENSITY.sectionGap} ${DENSITY.cardPad}` }}>
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-lg font-semibold">{t.tokens}</h2>
            <span className="text-xs text-foreground">{t.tokensNote}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {tokenChips.map(({ name, raw }) => (
              <PaletteTile key={name} name={name} raw={raw} copiedLabel={t.copied} />
            ))}
          </div>
        </Card>

        <TokenPairs lang={lang} />
      </section>
    </HomeShell>
  );
}
