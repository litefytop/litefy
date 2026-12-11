"use client";

import { ArrowUpRight } from "@/components/icons";
import { CardLink } from "./card-link";
import { useSiteSkin } from "./site-skin";
import type { StyleTemplate } from "../lib/style-templates";
import { STYLE_THUMBS } from "../lib/style-thumbs";

const content = {
  en: { open: "Open full showcase", altPreview: " style preview" },
  zh: { open: "进入全屏示例", altPreview: "方案预览" },
} as const;

export function ShowcaseCard({
  lang = "en",
  template,
}: {
  lang?: "zh" | "en";
  template: StyleTemplate;
}) {
  const { Image, chipClasses } = useSiteSkin();
  const t = content[lang] ?? content.en;
  const tpl = template;

  return (
    <CardLink
      to={`${tpl.pathPrefix}/${lang}/showcase/${tpl.slug}`}
      className="group flex flex-col gap-3"
    >
      <Image
        src={STYLE_THUMBS[tpl.slug]}
        alt={`${tpl.name[lang]}${content[lang].altPreview}`}
        className="aspect-[2/1]"
      />
      <span className="flex items-baseline gap-2">
        <span className="text-base font-medium">{tpl.name[lang]}</span>
        {lang === "zh" && <span className="text-sm text-muted-foreground">{tpl.name.en}</span>}
      </span>
      <span className="line-clamp-3 min-h-[3lh] text-sm text-muted-foreground">
        {tpl.desc[lang]}
      </span>
      <span className="flex gap-2">
        {tpl.tags[lang].map((tag) => (
          <span key={tag} className={chipClasses}>
            {tag}
          </span>
        ))}
      </span>
      <span className="flex items-center gap-1 text-sm font-medium text-muted-foreground">
        {t.open}
        <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </CardLink>
  );
}
