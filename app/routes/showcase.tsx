"use client";

import * as React from "react";
import {
  type LinksFunction,
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useParams,
} from "react-router";
import globalHref from "../global.css?url";
import { AnimatedContent, Button, Card, NavBar, Separator } from "@/ui/skins";
import { buttonVariants, chipBase, chipVariants, cn } from "@/ui/skins";
import { ArrowRight, Flag, Github, House, Languages, Letters } from "@/components/icons";
import { findStyleTemplate, type StyleTemplate } from "../lib/style-templates";
import { PaletteSection } from "../components/palette-section";
import { AppearancePanel } from "../components/appearance-panel";
import { StyleMenu } from "../components/style-select";
import { BareNotFound } from "../components/bare-not-found";
import { CopySwatch } from "../components/copy-swatch";
import { SiteSkinProvider } from "@/components/site-skin";
import { siteSkin } from "@/components/site-skin-bundle";

export const links: LinksFunction = () => [{ rel: "stylesheet", href: globalHref }];

const textLinkClass = cn(buttonVariants.text, "px-3", "text-inherit");
const outlineLinkClass = buttonVariants.outline;

type Lang = "zh" | "en";

const TOKENS: { token: string; en: string; zh: string }[] = [
  { token: "--background", en: "Page canvas", zh: "页面画布" },
  { token: "--foreground", en: "Body text", zh: "正文" },
  { token: "--muted", en: "Secondary surface", zh: "次要容器" },
  { token: "--muted-foreground", en: "Surface text", zh: "表面文字" },
  { token: "--primary", en: "Brand", zh: "品牌色" },
  { token: "--primary-hover", en: "Brand pressed", zh: "品牌按压" },
  { token: "--accent", en: "Accent fill", zh: "强调背景" },
  { token: "--border", en: "Border stroke", zh: "边框描边" },
  { token: "--destructive", en: "Destructive", zh: "危险" },
  { token: "--info", en: "Info", zh: "信息" },
  { token: "--success", en: "Success", zh: "成功" },
  { token: "--warning", en: "Warning", zh: "警示" },
];

const COPY: Record<
  Lang,
  {
    home: string;
    copied: string;
    hero: { eyebrow: string; cta: string; cta2: string; ramp: string; rampDesc: string };
    nav: {
      palette: string;
      type: string;
      interact: string;
      rules: string;
      more: string;
    };
    navTitle: {
      palette: string;
      type: string;
      interact: string;
      rules: string;
    };
    palette: { eyebrow: string; title: string; desc: string };
    type: {
      eyebrow: string;
      title: string;
      desc: string;
      ladder: string;
      groupDisplay: string;
      groupReading: string;
      groupMechanism: string;
      prose: string;
      essayTitle: string;
      p1: string;
      p2: string;
      h3: string;
      p3a: string;
      p3b: string;
      listA: string;
      listB: string;
      listC: string;
      quote: string;
    };
    interact: {
      eyebrow: string;
      title: string;
      desc: string;
      items: {
        n: string;
        demo: "lift" | "press" | "shadow" | "duration";
        cta: string;
        title: string;
        body: string;
      }[];
    };
    rules: {
      eyebrow: string;
      title: string;
      desc: string;
      do: { title: string; items: string[] };
      dont: { title: string; items: string[] };
    };
    footer: {
      tagline: string;
      docs: string;
      styles: string;
      install: string;
      components: string;
      rights: string;
    };
  }
> = {
  en: {
    home: "Home",
    copied: "Copied",
    hero: {
      eyebrow: "// style scheme",
      cta: "View components",
      cta2: "Read the docs",
      ramp: "Live ramps",
      rampDesc:
        "Every control below repaints as you pick a ramp — the scheme owns the values, the page owns none.",
    },
    nav: {
      palette: "Palette",
      type: "Type",
      interact: "Interaction",
      rules: "Rules",
      more: "Navigation",
    },
    navTitle: {
      palette: "01 · Palette — the colours, nothing else",
      type: "02 · Type — the ladder and the reading scope",
      interact: "03 · Interaction — the laws you can feel",
      rules: "04 · The design rules this scheme enforces",
    },
    palette: {
      eyebrow: "01 — Colour system",
      title: "Colour wall",
      desc: "Tiles read the live token values — click a tile to copy the raw value. The brand and muted ramps switch in the hero; every tile repaints.",
    },
    type: {
      eyebrow: "03 — Type",
      title: "Type system",
      desc: "Text is part of the design. The ladder and the reading scope belong to the scheme — the page writes none of it.",
      ladder: "Ladder",
      groupDisplay: "Display",
      groupReading: "Reading",
      groupMechanism: "Mechanism",
      prose: "Reading scope",
      essayTitle: "Reading is a rhythm",
      p1: "Good body copy earns its keep before anyone judges the design. Line height leaves room to breathe between lines, headings stand quietly ahead of paragraphs, quotes step behind the left rule — typesetting recedes, content arrives.",
      p2: "A paragraph is the smallest unit of rhythm: three to five lines make one, and without that rise and fall even the right sizes read flat.",
      h3: "Headings stay restrained",
      p3a: "Hierarchy comes from size and whitespace, not weight or colour: a subheading one step above body is enough to hold the structure. Change one ",
      p3b: " and the whole page breathes with it.",
      listA: "Line height gives body copy room to breathe",
      listB: "Headings step down tier by tier, never below body size",
      listC: "Quotes and inline code appear in real context, not as stranded specimens",
      quote: "“Typography is what language looks like.” — Ellen Lupton",
    },
    interact: {
      eyebrow: "04 — Interaction",
      title: "Interaction laws",
      desc: "Four laws you can feel, each driven by a token the scheme owns. The bricks are teaching canvases — the raw utilities are the lesson.",
      items: [
        {
          n: "01",
          demo: "lift",
          cta: "Hover me",
          title: "Hover lifts half a step",
          body: "hover:lift raises the box by half a spacing step and the fill deepens to primary-hover. Static surfaces never move.",
        },
        {
          n: "02",
          demo: "press",
          cta: "Press and hold",
          title: "Press settles, then sinks",
          body: "active:crush returns the box first; the inset shadow follows --press-inset-delay (80ms) late. Release snaps back with no delay.",
        },
        {
          n: "03",
          demo: "shadow",
          cta: "",
          title: "Tinted soft shadows",
          body: "faint / subtle / base / elevated, each diffusion layer carrying a brand-tinted glow — switch the brand ramp and the glow follows the hue. Dark keeps pure black plus a white rim.",
        },
        {
          n: "04",
          demo: "duration",
          cta: "Hover for the transition",
          title: "Quiet durations",
          body: "Micro feedback rides motion-frame at 150ms; large transitions take 300 / 500ms. Reduced motion collapses all three to zero.",
        },
      ],
    },
    rules: {
      eyebrow: "05 — Design rules",
      title: "Design rules of this scheme",
      desc: "Each rule is a token or an attribute the scheme enforces — not a note in a style guide. Change the scheme, change the rule.",
      do: {
        title: "Do",
        items: [
          "Style comes from the tokens the scheme holds — the page writes none",
          "Radius and shadow come in matched tiers: sm 8 / md 12 / lg 16 / xl 24",
          "Hover lifts half a step; press settles, then sinks",
          "Gaps ride the numeric scale, motion answers 150 / 300 / 500ms",
        ],
      },
      dont: {
        title: "Don't",
        items: [
          "gradient text",
          "hover-to-reveal control",
          "raw hex in page CSS",
          "double border",
        ],
      },
    },
    footer: {
      tagline: "A style scheme is a CSS package, not a config file.",
      docs: "Introduction",
      styles: "Styles",
      install: "Installation",
      components: "Components",
      rights: "Litefy UI — scheme showcase rendered from the scheme's own tokens.",
    },
  },
  zh: {
    home: "主页",
    copied: "已复制",
    hero: {
      eyebrow: "// 风格方案",
      cta: "查看组件",
      cta2: "阅读文档",
      ramp: "实时色阶",
      rampDesc: "切换色阶后本页全部重绘——色值由方案持有，页面一个都不写。",
    },
    nav: {
      palette: "色彩",
      type: "排版",
      interact: "交互",
      rules: "规则",
      more: "导航",
    },
    navTitle: {
      palette: "01 · 色彩——只看颜色",
      type: "02 · 排版——字阶与长文作用域",
      interact: "03 · 交互——可感知的四条法则",
      rules: "04 · 这套方案强制执行的设计规则",
    },
    palette: {
      eyebrow: "01 — 色彩系统",
      title: "颜色总览",
      desc: "色卡读取实时令牌值，点击色卡复制令牌原值。品牌与次要背景色阶在首屏切换，色卡全部重绘。",
    },
    type: {
      eyebrow: "03 — 排版",
      title: "排版系统",
      desc: "文字也是设计的一部分。字阶与长文作用域由方案持有，页面不逐元素写类。",
      ladder: "字阶",
      groupDisplay: "首屏展示档",
      groupReading: "阅读档",
      groupMechanism: "机制档",
      prose: "长文作用域",
      essayTitle: "阅读是一种节奏",
      p1: "好的正文先让人读下去，再让人评价设计。行与行之间留出换气的空隙，标题安静地站在段落之前，引文退到左边线之后——排版退场，内容登场。",
      p2: "段落是节奏的最小单位，三五行成一段，读起来才有起伏；少了这层起伏，字号再准，读起来也是平的。",
      h3: "标题要克制",
      p3a: "层级靠字号与留白建立，不靠加粗与颜色：小节标题只比正文大一号，就足以把结构立起来。改一处 ",
      p3b: "，全文的呼吸跟着一起变。",
      listA: "行高给正文留出换气的余地",
      listB: "标题逐级递减，最深层级也不小于正文",
      listC: "引文与行内代码在真实语境里出现，而不是孤例",
      quote: "「排版就是语言的模样。」—— Ellen Lupton",
    },
    interact: {
      eyebrow: "04 — 交互",
      title: "交互法则",
      desc: "四条可感知的法则，每条都由方案持有的令牌驱动。演示砖是教学画布——裸 utility 就是教学内容。",
      items: [
        {
          n: "01",
          demo: "lift",
          cta: "悬停我",
          title: "悬停上移半步",
          body: "hover:lift 把盒子上移半个间距步，填充加深到 primary-hover。静态表面永不移动。",
        },
        {
          n: "02",
          demo: "press",
          cta: "按住我",
          title: "按压先落回再内凹",
          body: "active:crush 先归位；内凹阴影经 --press-inset-delay（80ms）延迟跟进。松开无延迟立即回弹。",
        },
        {
          n: "03",
          demo: "shadow",
          cta: "",
          title: "染色柔影",
          body: "faint / subtle / base / elevated 四级，扩散层带品牌染色柔光——切换品牌色阶，柔光随主色相染色。暗档维持纯黑加白亮环。",
        },
        {
          n: "04",
          demo: "duration",
          cta: "悬停看过渡",
          title: "克制的时长",
          body: "微反馈走 motion-frame 150ms；大过渡 300 / 500ms。减动效三档全部归零。",
        },
      ],
    },
    rules: {
      eyebrow: "05 — 设计规则",
      title: "本方案的设计规则",
      desc: "每条规则都是方案持有的令牌或属性，而不是风格手册里的口头约定——换方案，规则就换。",
      do: {
        title: "Do",
        items: [
          "样式的每一像素都来自方案持有的令牌，页面一个都不写",
          "圆角与阴影逐档配对：sm 8 / md 12 / lg 16 / xl 24",
          "悬停上移半步，按压先落回再内凹",
          "留白走数字刻度，动效只答 150 / 300 / 500ms",
        ],
      },
      dont: {
        title: "Don't",
        items: ["渐变文字", "悬停才显示的控件", "页面写死色值", "双线边框"],
      },
    },
    footer: {
      tagline: "风格方案是一份 CSS 包，不是一个配置文件。",
      docs: "介绍",
      styles: "样式",
      install: "安装",
      components: "组件",
      rights: "Litefy UI — 本页观感全部由方案自身令牌渲染。",
    },
  },
};

const BLOCKS = ["palette", "type", "interact", "rules"] as const;

/* Teaching bricks for the interaction laws (blueprint: 法则演示画布豁免).
   Literal class strings so Tailwind can see every utility. */
const SHADOW_DEMOS = {
  faint: "shadow-faint",
  subtle: "shadow-subtle",
  base: "shadow-base",
  elevated: "shadow-elevated",
} as const;

type ShadowLevel = keyof typeof SHADOW_DEMOS;
type DemoKind = "lift" | "press" | "shadow" | "duration";

function templateTitle(tpl: StyleTemplate, lang: Lang) {
  return lang === "zh" ? `${tpl.name.zh}方案` : `${tpl.name.en} Style`;
}

export function meta({ params }: { params: { lang?: string; slug?: string } }) {
  const lang = params.lang === "zh" ? "zh" : "en";
  const tpl = findStyleTemplate(params.slug);
  const t = tpl ? templateTitle(tpl, lang) : "Template";
  return [{ title: `${t} — Litefy UI` }];
}

export default function ShowcaseRoute() {
  return (
    <SiteSkinProvider skin={siteSkin}>
      <ShowcasePage />
    </SiteSkinProvider>
  );
}

function ShowcasePage() {
  const { lang, slug } = useParams<{ lang?: string; slug: string }>();
  const tpl = findStyleTemplate(slug);
  if (!tpl) return <BareNotFound />;
  if (tpl.slug === "neo-brutalist") {
    return <Navigate to={`/neo/${lang === "zh" ? "zh" : "en"}/showcase/neo-brutalist`} replace />;
  }
  if (tpl.slug === "flat-minimal") {
    return <Navigate to={`/flat/${lang === "zh" ? "zh" : "en"}/showcase/flat-minimal`} replace />;
  }
  if (tpl.slug === "neon-gradient") {
    return <Navigate to={`/neon/${lang === "zh" ? "zh" : "en"}/showcase/neon-gradient`} replace />;
  }
  const langNormalized: Lang = lang === "zh" ? "zh" : "en";
  return (
    <TemplateScene
      tpl={tpl}
      lang={langNormalized}
      homeHref={`/${langNormalized}`}
      docsHref={`/${langNormalized}/docs`}
    />
  );
}

function TemplateScene({
  tpl,
  lang,
  homeHref,
  docsHref,
}: {
  tpl: StyleTemplate;
  lang: Lang;
  homeHref: string;
  docsHref: string;
}) {
  const t = COPY[lang];
  const navigate = useNavigate();
  const location = useLocation();
  const otherLang = lang === "zh" ? "en" : "zh";
  const switchLang = () => {
    navigate(
      `${location.pathname.replace(/^\/(en|zh)/u, `/${otherLang}`)}${location.hash}${location.search}`,
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-muted text-muted-foreground">
      <header className="sticky top-0 z-40 border-b bg-background text-foreground">
        <div className="mx-auto flex h-14 w-full max-w-320 items-center gap-2 px-4 md:px-6 lg:px-8">
          <Link
            to={homeHref}
            aria-label={t.home}
            title={t.home}
            className="flex shrink-0 items-center no-underline"
          >
            <span className="flex items-center rounded-sm border border-border text-xs font-bold tracking-tight">
              <span className="bg-foreground px-2 py-1 text-background">SOFT</span>
              <span className="max-sm:hidden bg-primary px-2 py-1 text-primary-foreground">MINIMAL</span>
            </span>
          </Link>
          <NavBar
            items={[...BLOCKS]}
            getKey={(id) => id}
            more={t.nav.more}
            renderItem={(id) => (
              <a href={`#${id}`} title={t.navTitle[id]} className={textLinkClass}>
                {t.nav[id]}
              </a>
            )}
          />
          <div className="flex shrink-0 ms-auto items-center gap-1">
            <StyleMenu lang={lang} />
            <AppearancePanel lang={lang} />
            <Button
              type="button"
              onClick={switchLang}
              aria-label={otherLang === "en" ? "Switch to English" : "切换到中文"}
              title={otherLang === "en" ? "Switch to English" : "切换到中文"}
              data-variant="outline"
              className="shrink-0"
              icon={
                otherLang === "en" ? (
                  <Letters className="size-4" aria-hidden />
                ) : (
                  <Languages className="size-4" aria-hidden />
                )
              }
            />
          </div>
        </div>
      </header>

      <main className="flex flex-col flex-1 w-full bg-background text-foreground">
        <section className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 border-b bg-background text-foreground">
          <div className="grid gap-6 mx-auto w-full max-w-320 md:grid-cols-[1.2fr_1fr] md:items-center">
            <header className="flex flex-col gap-3">
              <p className="typo-kicker">{t.hero.eyebrow}</p>
              <h1 className="typo-headline">{templateTitle(tpl, lang)}</h1>
              <p className="max-w-256 text-sm text-muted-foreground">{tpl.desc[lang]}</p>
              <div className="flex flex-wrap gap-2">
                <Link to={`${docsHref}/overview`} className={buttonVariants.primary}>
                  {t.hero.cta}
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link to={docsHref} className={outlineLinkClass}>
                  {t.hero.cta2}
                </Link>
              </div>
            </header>
            <Card className="flex flex-col gap-3">
              <h2 className="text-sm font-medium">{t.hero.ramp}</h2>
              <p className="text-xs text-muted-foreground">{t.hero.rampDesc}</p>
              <PaletteSection palettes={tpl.palettes} lang={lang} />
            </Card>
          </div>
        </section>

        <PaletteBlock lang={lang} />
        <TypeBlock t={t} />
        <InteractionBlock t={t} />
        <RulesBlock t={t} />
      </main>

      <footer className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 border-t text-muted-foreground">
        <div className="flex flex-col gap-4 mx-auto w-full max-w-320">
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-2 font-medium">
              <Flag className="size-4 text-primary" aria-hidden />
              Litefy
              <span className="text-xs text-muted-foreground">{t.footer.tagline}</span>
            </span>
            <nav className="flex flex-wrap ms-auto gap-3">
              <Link className="text-sm hover:underline" to={docsHref}>
                {t.footer.docs}
              </Link>
              <Link className="text-sm hover:underline" to={`${docsHref}/styles`}>
                {t.footer.styles}
              </Link>
              <Link className="text-sm hover:underline" to={`${docsHref}/installation`}>
                {t.footer.install}
              </Link>
              <Link className="text-sm hover:underline" to={`${docsHref}/component/chip`}>
                {t.footer.components}
              </Link>
              <a
                className="text-sm hover:underline"
                href="https://github.com/litefytop/litefy"
                target="_blank"
                rel="noreferrer"
              >
                <Github className="size-4" aria-hidden />
              </a>
            </nav>
          </div>
          <Separator />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">{t.footer.rights}</span>
            <Link to={homeHref} className={cn(textLinkClass, "ms-auto")}>
              <House className="size-4" aria-hidden />
              {t.home}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SectionHead({ eyebrow, title, desc }: { eyebrow: string; title: string; desc: string }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="typo-overline">{eyebrow}</p>
      <h2 className="typo-h2">{title}</h2>
      <p className="max-w-256 text-sm text-foreground">{desc}</p>
    </div>
  );
}

function PaletteBlock({ lang }: { lang: Lang }) {
  const t = COPY[lang].palette;
  return (
    <section
      id="palette"
      className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 scroll-mt-16 border-b"
    >
      <AnimatedContent className="flex flex-col gap-6 mx-auto w-full max-w-320">
        <SectionHead eyebrow={t.eyebrow} title={t.title} desc={t.desc} />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {TOKENS.map(({ token, ...roles }) => (
            <CopySwatch
              key={token}
              token={token}
              copiedLabel={COPY[lang].copied}
              className="flex h-auto flex-col items-stretch overflow-hidden rounded-sm border"
            >
              <span
                aria-hidden="true"
                className="block h-24 w-full"
                style={{ backgroundColor: `var(${token})` }}
              />
              <span className="flex flex-col gap-0.5 border-t p-2">
                <code className="truncate text-xs">{token}</code>
                <span className="text-xs text-foreground">{roles[lang]}</span>
              </span>
            </CopySwatch>
          ))}
        </div>
      </AnimatedContent>
    </section>
  );
}

type Copy = (typeof COPY)["en"];

function TypeBlock({ t }: { t: Copy }) {
  const ty = t.type;
  const labelCls = "text-label leading-label tracking-label font-label";
  const groups: {
    caption: string;
    rows: { sample: string; spec: string; className: string; stack?: boolean }[];
  }[] = [
    {
      caption: ty.groupDisplay,
      rows: [
        { sample: "headline", spec: "clamp 2.25–3.75rem / 700", className: "typo-headline", stack: true },
        { sample: "kicker", spec: "1.625rem / 500", className: "typo-kicker" },
      ],
    },
    {
      caption: ty.groupReading,
      rows: [
        { sample: "h1", spec: "1.75rem / 600", className: "typo-h1" },
        { sample: "h2", spec: "1.375rem / 600", className: "typo-h2" },
        { sample: "h3", spec: "1.25rem / 600", className: "typo-h3" },
        { sample: "h4", spec: "1.125rem / 600", className: "typo-h4" },
        { sample: "h5", spec: "1.0625rem / 600", className: "typo-h5" },
        { sample: "h6", spec: "1rem / 600", className: "typo-h6" },
        { sample: "body", spec: "1rem / 1.75", className: "typo-body" },
      ],
    },
    {
      caption: ty.groupMechanism,
      rows: [
        { sample: "label", spec: "0.875rem / 600", className: labelCls },
        { sample: "OVERLINE", spec: "0.75rem / 500", className: "typo-overline" },
        { sample: "code", spec: "0.875rem / mono", className: "font-mono text-sm" },
      ],
    },
  ];
  return (
    <section
      id="type"
      className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 scroll-mt-16 border-b"
    >
      <AnimatedContent className="flex flex-col gap-6 mx-auto w-full max-w-320">
        <SectionHead eyebrow={ty.eyebrow} title={ty.title} desc={ty.desc} />

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="flex flex-col gap-3 h-full max-w-none">
            <h3 className="text-sm font-medium">{ty.ladder}</h3>
            <div className="flex flex-col gap-5">
              {groups.map(({ caption, rows }) => (
                <div key={caption} className="flex flex-col gap-3">
                  <p className={cn(labelCls, "text-foreground")}>{caption}</p>
                  {rows.map(({ sample, spec, className, stack }) => (
                    <div
                      key={sample}
                      className={
                        stack
                          ? "flex flex-col gap-1"
                          : "flex flex-wrap items-baseline justify-between gap-x-2"
                      }
                    >
                      <span className={className}>{sample}</span>
                      <span className="shrink-0 font-mono text-xs text-foreground">{spec}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </Card>

          <Card className="flex flex-col gap-3 h-full max-w-none lg:col-span-2">
            <h3 className="text-sm font-medium">{ty.prose}</h3>
            <div className="typography max-w-[40em] [&_p]:mt-4 [&_h2]:mt-7 [&_h3]:mt-6 [&_ul]:mt-4 [&_blockquote]:mt-5 [&_li+li]:mt-2 [&>:first-child]:mt-0">
              <h2>{ty.essayTitle}</h2>
              <p>{ty.p1}</p>
              <p>{ty.p2}</p>
              <h3>{ty.h3}</h3>
              <p>
                {ty.p3a}
                <code>--leading-body</code>
                {ty.p3b}
              </p>
              <ul>
                <li>{ty.listA}</li>
                <li>{ty.listB}</li>
                <li>{ty.listC}</li>
              </ul>
              <blockquote>{ty.quote}</blockquote>
            </div>
          </Card>
        </div>
      </AnimatedContent>
    </section>
  );
}

function DemoBrick({ demo, cta }: { demo: DemoKind; cta: string }) {
  if (demo === "shadow") {
    return (
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {(Object.keys(SHADOW_DEMOS) as ShadowLevel[]).map((level) => (
          <div
            key={level}
            className={cn(
              "flex h-20 items-end justify-center rounded-lg bg-background pb-2",
              SHADOW_DEMOS[level],
            )}
          >
            <span className="font-mono text-xs text-foreground">{level}</span>
          </div>
        ))}
      </div>
    );
  }
  if (demo === "press") {
    return (
      <button
        type="button"
        className="flex h-11 w-full cursor-pointer items-center justify-center rounded-pill bg-muted text-sm text-muted-foreground shadow-frame motion-frame hover:lift active:crush active:shadow-frame-active focus-visible:focus-ring"
      >
        {cta}
      </button>
    );
  }
  if (demo === "duration") {
    return (
      <button
        type="button"
        className="flex h-11 w-full cursor-pointer items-center justify-center rounded-pill bg-muted text-sm text-muted-foreground motion-frame hover:bg-primary hover:text-primary-foreground focus-visible:focus-ring"
      >
        {cta}
      </button>
    );
  }
  return (
    <button
      type="button"
      className="flex h-11 w-full cursor-pointer items-center justify-center rounded-pill bg-primary text-sm text-primary-foreground motion-frame hover:lift hover:bg-primary-hover focus-visible:focus-ring"
    >
      {cta}
    </button>
  );
}

function InteractionBlock({ t }: { t: Copy }) {
  const it = t.interact;
  return (
    <section
      id="interact"
      className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 scroll-mt-16 border-b"
    >
      <AnimatedContent className="flex flex-col gap-6 mx-auto w-full max-w-320">
        <SectionHead eyebrow={it.eyebrow} title={it.title} desc={it.desc} />
        <div className="grid gap-4 md:grid-cols-2">
          {it.items.map((item) => (
            <Card key={item.n} className="flex flex-col gap-3 h-full max-w-none">
              <div className="flex items-center gap-2">
                <span className={cn(chipBase, chipVariants.outline)}>
                  {item.n}
                </span>
                <h3 className="text-sm font-medium">{item.title}</h3>
              </div>
              <DemoBrick demo={item.demo} cta={item.cta} />
              <p className="text-sm text-foreground">{item.body}</p>
            </Card>
          ))}
        </div>
      </AnimatedContent>
    </section>
  );
}

function RulesBlock({ t }: { t: Copy }) {
  const r = t.rules;
  const lists = [
    { ...r.do, mark: "✓", markClass: "text-success-foreground" },
    { ...r.dont, mark: "×", markClass: "text-destructive-foreground" },
  ] as const;
  return (
    <section
      id="rules"
      className="px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 scroll-mt-16 border-b"
    >
      <AnimatedContent className="flex flex-col gap-6 mx-auto w-full max-w-320">
        <SectionHead eyebrow={r.eyebrow} title={r.title} desc={r.desc} />
        <div className="grid gap-4 md:grid-cols-2">
          {lists.map((list) => (
            <Card key={list.title} className="flex flex-col gap-3 h-full max-w-none">
              <h3 className="text-sm font-medium text-muted-foreground">{list.title}</h3>
              <ul className="flex flex-col divide-y">
                {list.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 py-2 text-sm text-foreground"
                  >
                    <span aria-hidden className={list.markClass}>
                      {list.mark}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </AnimatedContent>
    </section>
  );
}
