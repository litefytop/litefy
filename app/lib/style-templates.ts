import { i18n, siteDefaultLanguage } from "./i18n";

export const LANGUAGES: string[] = [...i18n.languages];

/* Swatch literals: a swatch never paints a runtime variable — the panel lives
   inside the lane's own page, so `var(--primary)` would resolve to the lane the
   panel happens to sit on and all four swatches would come out identical.
   Values are the lane's light-mode `:root` originals, copied verbatim, plus the
   corner radius the swatch should borrow from that style. */
export interface StyleIdentity {
  primary: string;
  accent: string;
  background: string;
  muted: string;
  radius: string;
}

export interface StyleTemplate {
  slug: string;
  name: { zh: string; en: string };
  desc: { zh: string; en: string };
  tags: { zh: [string, string]; en: [string, string] };
  pathPrefix: string;
  /* Only the default slot (`pathPrefix: ""`) is editable in the theme editor;
     the three preset lanes are one-piece faces. */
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
      primary: "oklch(14.5% 0 none)",
      accent: "oklch(87% 0 none)",
      background: "oklch(97% 0 none)",
      muted: "oklch(92.2% 0 none)",
      radius: "6px",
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
      radius: "0px",
    },
  },
  {
    slug: "neon-gradient",
    name: { zh: "霓虹渐变", en: "Neon Gradient" },
    desc: {
      zh: "背景分档 + 单一霓虹语义组：浅紫 / 深蓝两档画布，青粉色流按钮、紫粉渐变表面、对比黄边框（日 amber-700、夜 yellow-400）。站内日/夜开关只动背景三档。",
      en: "A canvas-tiered gradient scheme with one neon brand and semantic set: pale-purple / deep-blue canvases, cyan→pink flowing buttons, purple→pink→rose surfaces and a contrast border (amber-700 by day, yellow-400 by night). The day/night toggle moves only the three background tiers.",
    },
    tags: { zh: ["背景分档", "霓虹渐变"], en: ["Tiered canvas", "Neon gradient"] },
    pathPrefix: "/neon",
    editable: false,
    identity: {
      primary: "#c084fc",
      accent: "#f472b6",
      background: "oklch(97.5% 0.015 325)",
      muted: "#e9d5ff",
      radius: "12px",
    },
  },
  {
    slug: "flat-minimal",
    name: { zh: "扁平极简", en: "Flat Minimal" },
    desc: {
      zh: "冷白画布、浅天蓝表面、深天蓝品牌色：1px 发丝边界、全直角、零阴影，层级全靠边界与留白。为企业后台与信息密集应用设计——密度高、状态分明、动效克制。",
      en: "Cool-white canvas, pale-sky surfaces, a deep-sky brand: 1px hairline borders, square corners, zero shadows — hierarchy comes from boundaries and whitespace alone. Built for enterprise consoles and information-dense apps: dense, unambiguous, restrained.",
    },
    tags: { zh: ["整包风格", "企业后台"], en: ["Fixed face", "Enterprise"] },
    pathPrefix: "/flat",
    editable: false,
    identity: {
      primary: "oklch(39.1% 0.09 240.876)",
      accent: "oklch(82.8% 0.09 240.876)",
      background: "oklch(97.7% 0.009 236)",
      muted: "oklch(95.1% 0.018 236)",
      radius: "0px",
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

/* CSS lives under the scheme's own directory name; the default slot keeps
   reading `schemes/minimal` (its factory face). */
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

const LANE_HREF = /^\/(en|zh)(?:\/docs(?:\/|$)|\/tools\/(?:color|appearance)(?:\/|$)|$)/u;

export function toSchemeHref(pathname: string, href: string): string {
  const prefix = schemePrefixOf(pathname);
  if (!prefix || !LANE_HREF.test(href)) return href;
  return `${prefix}${href}`;
}

/* The theme editor exists on the default route only — entrances always point at
   the prefix-less path, never at the lane they sit on. */
export function editorHref(lang: string): string {
  return `/${lang}/tools/appearance`;
}

export function toStylePath(pathname: string, target: StyleTemplate): string {
  const current = findStyleTemplateByPath(pathname);
  const rest = current.pathPrefix
    ? pathname.slice(current.pathPrefix.length)
    : pathname;
  if (rest === "/") return target.pathPrefix || "/";
  /* The editor has no preset twin (preset lanes redirect back), so a preset
     picked while editing lands on that lane's home instead of a bounce. */
  const editorTail = /^\/(en|zh)\/tools\/appearance$/u;
  if (target.pathPrefix && editorTail.test(rest)) {
    return `${target.pathPrefix}${rest.replace(/\/tools\/appearance$/u, "")}`;
  }
  const tail = rest.replace(/^(\/[^/]+\/showcase\/)[^/]+$/u, `$1${target.slug}`);
  return `${target.pathPrefix}${tail}` || "/";
}

export function laneHomeHref(pathname: string): string {
  const segment = stripSchemePrefix(pathname).split("/").find(Boolean);
  const lang = segment && LANGUAGES.includes(segment) ? segment : siteDefaultLanguage;
  return `${schemePrefixOf(pathname)}/${lang}`;
}
