import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router";
import { ArrowLeft, Check, Copy } from "@/components/icons";
import { HomeShell } from "@/components/docs-shell";
import { PaletteSection } from "@/components/palette-section";
import { useSiteSkin } from "@/components/site-skin";
import { copyText } from "@/lib/clipboard";
import { contrastRatio, resolveColor } from "@/lib/color";
import { loadStored } from "@/lib/ramp-attrs";
import { siteUrl } from "@/lib/shared";
import { findStyleTemplateByPath, toSchemeHref } from "@/lib/style-templates";

const LABELS = {
  en: {
    title: "Theme Editor",
    heading: "Theme Editor",
    sub: "Tune the active scheme's palette, preview it live, and copy a preset code.",
    back: "Back",
    preview: "Live preview",
    previewNote: "Sample controls follow the active scheme tokens.",
    palette: "Palette",
    readouts: "Token readouts",
    preset: "Preset code",
    presetNote: "Describes the scheme and chosen tiers; no colour literals.",
    copy: "Copy preset code",
    copied: "Copied",
    slider: "Volume",
    input: "Sample input",
  },
  zh: {
    title: "主题编辑器",
    heading: "主题编辑器",
    sub: "调整当前方案的调色板，实时预览，并复制预设码。",
    back: "返回",
    preview: "实时预览",
    previewNote: "示例控件读当前方案令牌。",
    palette: "调色板",
    readouts: "配色读数",
    preset: "预设码",
    presetNote: "只描述方案与所选档位，不含颜色字面值。",
    copy: "复制预设码",
    copied: "已复制",
    slider: "音量",
    input: "示例输入",
  },
} as const;

const PAIRS = [
  { token: "--primary", fg: "--primary-foreground" },
  { token: "--muted", fg: "--muted-foreground" },
  { token: "--background", fg: "--foreground" },
] as const;

export function appearanceMeta(prefix: string) {
  return ({ params }: { params: { lang?: string } }) => {
    const lang = params.lang === "zh" ? "zh" : "en";
    const t = LABELS[lang];
    return [
      { title: `${t.title} - Litefy UI` },
      { name: "description", content: t.sub },
      { name: "robots", content: "index, follow" },
      { rel: "canonical", href: `${siteUrl}${prefix}/${lang}/tools/appearance` },
    ];
  };
}

export function AppearanceView() {
  const params = useParams<{ lang: string }>();
  const { pathname, key } = useLocation();
  const navigate = useNavigate();
  const lang = params.lang === "zh" ? "zh" : "en";
  const t = LABELS[lang];
  const { Button, Card, Input, Slider } = useSiteSkin();
  const current = useMemo(() => findStyleTemplateByPath(pathname), [pathname]);
  const docsHref = toSchemeHref(pathname, `/${lang}/docs`);
  const goBack = () => {
    if (key && key !== "default") navigate(-1);
    else navigate(docsHref);
  };

  const [readouts, setReadouts] = useState<{ token: string; value: string; ratio: string }[]>([]);
  const [preset, setPreset] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const read = () => {
      const cs = getComputedStyle(document.documentElement);
      setReadouts(
        PAIRS.map(({ token, fg }) => {
          const value = cs.getPropertyValue(token).trim();
          const bg = resolveColor(value);
          const text = resolveColor(cs.getPropertyValue(fg).trim());
          return {
            token,
            value,
            ratio: bg && text ? contrastRatio(bg, text).toFixed(2) : "—",
          };
        }),
      );
      const parts = [`litefy-preset:v1`, `style=${current.slug}`];
      for (const p of current.palettes) {
        const value = loadStored(p.storageKey);
        if (value && value !== "default") parts.push(`${p.attr.slice(5)}=${value}`);
      }
      setPreset(parts.join(";"));
    };
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-brand", "data-muted", "data-background"],
    });
    return () => mo.disconnect();
  }, [current]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 3000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyPreset = async () => {
    if (await copyText(preset)) setCopied(true);
  };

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

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] items-start gap-6">
          <Card className="max-w-none" classNames={{ inner: "flex flex-col gap-4 p-4" }}>
            <div className="flex flex-col gap-1">
              <h2 className="text-lg font-semibold">{t.preview}</h2>
              <span className="text-xs text-foreground">{t.previewNote}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button>Button</Button>
              <Button data-variant="outline">Outline</Button>
              <Input aria-label={t.input} placeholder={t.input} className="w-48" />
              <Slider defaultValue={40} label={t.slider} className="w-48" />
            </div>
          </Card>

          <Card className="max-w-none" classNames={{ inner: "flex flex-col gap-4 p-4" }}>
            <h2 className="text-lg font-semibold">{t.palette}</h2>
            <PaletteSection palettes={current.palettes} lang={lang} />
          </Card>
        </div>

        <Card className="max-w-none" classNames={{ inner: "flex flex-col gap-4 p-4" }}>
          <h2 className="text-lg font-semibold">{t.readouts}</h2>
          <div className="flex flex-col gap-2">
            {readouts.map((row) => (
              <div key={row.token} className="flex items-center justify-between gap-3 bg-muted px-3 py-2 text-muted-foreground">
                <code className="text-xs">{row.token}</code>
                <code className="break-all text-xs">{row.value}</code>
                <span className="shrink-0 text-xs">{row.ratio}:1</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="max-w-none" classNames={{ inner: "flex flex-col gap-4 p-4" }}>
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-semibold">{t.preset}</h2>
            <span className="text-xs text-foreground">{t.presetNote}</span>
          </div>
          <code className="block break-all rounded-md bg-muted p-3 text-xs text-muted-foreground">{preset}</code>
          <Button
            data-variant="outline"
            icon={copied ? <Check aria-hidden /> : <Copy aria-hidden />}
            onClick={copyPreset}
            className="w-fit"
          >
            {copied ? t.copied : t.copy}
          </Button>
          <span role="status" className="sr-only">{copied ? t.copied : ""}</span>
        </Card>
      </section>
    </HomeShell>
  );
}
