import { FACTORY_SNAPSHOT } from "./style-derive";
import { i18n, siteDefaultLanguage } from "./i18n";

export const LANGUAGES: string[] = [...i18n.languages];

export interface StyleIdentity {
  primary: string;
  accent: string;
  background: string;
  muted: string;
}

export interface StyleTemplate {
  slug: string;
  name: { zh: string; en: string };
  desc: { zh: string; en: string };
  tags: { zh: [string, string]; en: [string, string] };
  pathPrefix: string;
  editable: boolean;
  identity: StyleIdentity;
}

export const CUSTOM_STYLE_SLUG = "custom";

export const STYLE_TEMPLATES: StyleTemplate[] = [
  {
    slug: CUSTOM_STYLE_SLUG,
    name: { zh: "自定义", en: "Custom" },
    desc: {
      zh: "默认风格：出厂就是柔和极简的完整面孔，日/夜两档的配色、圆角、阴影与字体都能在主题编辑器里自由定制并存为快照。其余三套预设不可改，换风格就是整包换脸。",
      en: "The default style: factory-tuned soft minimal, with day/night colours, radius, shadows and fonts yours to change in the theme editor and keep as a snapshot. The other three presets stay untouched — switching styles swaps the whole face.",
    },
    tags: { zh: ["默认风格", "可定制"], en: ["Default", "Customizable"] },
    pathPrefix: "",
    editable: true,
    identity: {
      primary: FACTORY_SNAPSHOT.colors.light.primary,
      accent: FACTORY_SNAPSHOT.colors.light.accent,
      background: FACTORY_SNAPSHOT.colors.light.background,
      muted: FACTORY_SNAPSHOT.colors.light.muted,
    },
  },
  {
    slug: "neo-brutalist",
    name: { zh: "新野兽派", en: "Neo-brutalist" },
    desc: {
      zh: "纯白画布、纯黑 2px 粗描边、硬边位移阴影、零圆角：玫红作 CTA，青柠扛 Hero，亮黄作悬停洪泛；夜档大面积面反转成深色，亮色只留红 CTA 与酸绿悬停。悬停硬切、按下压平。",
      en: "White canvas, 2px black strokes, hard offset shadows, zero radius: rose drives the CTA, lime carries the hero, bright yellow floods on hover; at night large surfaces go dark and the bright colour rides only the red CTA and the acid-lime hover lane. Hover snaps, press crushes.",
    },
    tags: { zh: ["整包风格", "创意站点"], en: ["Fixed face", "Creative"] },
    pathPrefix: "/neo",
    editable: false,
    identity: {
      primary: "oklch(64.5% 0.246 16.439)",
      accent: "oklch(90.5% 0.182 98.111)",
      background: "oklch(96% 0.014 85)",
      muted: "oklch(89.7% 0.196 126.665)",
    },
  },
  {
    slug: "neon-gradient",
    name: { zh: "霓虹渐变", en: "Neon Gradient" },
    desc: {
      zh: "背景分档 + 单一霓虹品牌：浅紫 / 深蓝两档画布，青蓝品牌配青粉色流按钮、紫粉渐变表面、对比黄边框（日 amber-700、夜 yellow-400）；语义四族取四案共享的软色块（日 50/800/200 配 400 填充档、夜 600/20 · 300 · 900 配 500 填充档）。站内日/夜开关同步切背景三档与语义四族。",
      en: "A canvas-tiered gradient scheme with one neon brand: pale-purple / deep-blue canvases, a cyan brand over cyan→pink flowing buttons, purple→pink→rose surfaces, a contrast border (amber-700 by day, yellow-400 by night) and the shared soft semantic set used by every scheme (day 50 / 800 / 200 with fill 400, night 600/20 · 300 · 900 with fill 500). The day/night toggle moves the three background tiers together with the four semantic families.",
    },
    tags: { zh: ["背景分档", "霓虹渐变"], en: ["Tiered canvas", "Neon gradient"] },
    pathPrefix: "/neon",
    editable: false,
    identity: {
      primary: "#22d3ee",
      accent: "#f472b6",
      background: "oklch(97.5% 0.015 325)",
      muted: "#e9d5ff",
    },
  },
  {
    slug: "flat-minimal",
    name: { zh: "扁平极简", en: "Flat Minimal" },
    desc: {
      zh: "白画布、蓝白表面、深天蓝品牌色：1px 发丝边界、全直角、零阴影，层级全靠边界与留白。为企业后台与信息密集应用设计——密度高、状态分明、动效克制。",
      en: "White canvas, blue-white surfaces, a deep-sky brand: 1px hairline borders, square corners, zero shadows — hierarchy comes from boundaries and whitespace alone. Built for enterprise consoles and information-dense apps: dense, unambiguous, restrained.",
    },
    tags: { zh: ["整包风格", "企业后台"], en: ["Fixed face", "Enterprise"] },
    pathPrefix: "/flat",
    editable: false,
    identity: {
      primary: "oklch(39.1% 0.09 240.876)",
      accent: "oklch(89% 0.035 236)",
      background: "oklch(99.4% 0.003 236)",
      muted: "oklch(97.7% 0.013 236.62)",
    },
  },
];

export function findStyleTemplate(slug: string | undefined): StyleTemplate | undefined {
  return STYLE_TEMPLATES.find((t) => t.slug === slug);
}

export const SCHEME_PREFIXES: string[] = STYLE_TEMPLATES.map((t) => t.pathPrefix).filter(Boolean);

export function findStyleTemplateByPath(pathname: string): StyleTemplate {
  const hit = STYLE_TEMPLATES.find(
    (t) => t.pathPrefix && (pathname === t.pathPrefix || pathname.startsWith(`${t.pathPrefix}/`)),
  );
  return hit ?? STYLE_TEMPLATES[0];
}

export function schemeDir(template: StyleTemplate): string {
  return template.editable ? "minimal" : template.slug;
}

export function schemePrefixOf(pathname: string): string {
  return findStyleTemplateByPath(pathname).pathPrefix;
}

export function stripSchemePrefix(pathname: string): string {
  const prefix = schemePrefixOf(pathname);
  if (!prefix || !pathname.startsWith(prefix)) return pathname;
  return pathname.slice(prefix.length) || "/";
}

const LANE_HREF = /^\/(en|zh)(?:\/docs(?:\/|$)|\/tools\/color(?:\/|$)|$)/u;

export function toSchemeHref(pathname: string, href: string): string {
  const prefix = schemePrefixOf(pathname);
  if (!prefix || !LANE_HREF.test(href)) return href;
  return `${prefix}${href}`;
}

export function editorHref(lang: string): string {
  return `/${lang}/showcase/custom`;
}

export function toStylePath(pathname: string, target: StyleTemplate): string {
  const current = findStyleTemplateByPath(pathname);
  const rest = current.pathPrefix
    ? pathname.slice(current.pathPrefix.length)
    : pathname;
  if (rest === "/") return target.pathPrefix || "/";
  const tail = rest.replace(/^(\/[^/]+\/showcase\/)[^/]+$/u, `$1${target.slug}`);
  return `${target.pathPrefix}${tail}` || "/";
}

export function laneHomeHref(pathname: string): string {
  const segment = stripSchemePrefix(pathname).split("/").find(Boolean);
  const lang = segment && LANGUAGES.includes(segment) ? segment : siteDefaultLanguage;
  return `${schemePrefixOf(pathname)}/${lang}`;
}
