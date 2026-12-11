"use client";

import { useLocation } from "react-router";
import type { Root } from "fumadocs-core/page-tree";
import { DocLink } from "@/components/doc-link";
import { componentRelations } from "@/generated/component-relations";
import { pageTrees } from "@/generated/page-trees";
import { toSchemeHref } from "@/lib/style-templates";

/* 文档「相关组件」模块：每页底部以文字导航列出与本条目有依赖关系的其他组件——
   两个方向的组件合并去重，数据源是 registry 生成的正反依赖表；只链有文档页的条目，
   按当前语言取显示名。链接统一经 DocLink 装配（typo-link 观感）。 */

const LABELS = {
  en: { related: "Related components" },
  zh: { related: "相关组件" },
} as const;

export const RELATED_LABELS = {
  en: LABELS.en.related,
  zh: LABELS.zh.related,
} as const;

type PageInfo = { name: string; description?: string };

function collectPages(tree: Root, into: Map<string, PageInfo>): Map<string, PageInfo> {
  for (const node of tree.children ?? []) {
    if (node.type === "folder") collectPages(node as unknown as Root, into);
    else if (node.type === "page" && node.url) {
      const page = node as unknown as { name: string; description?: string };
      into.set(node.url, { name: String(page.name), description: page.description });
    }
  }
  return into;
}

const pageMaps = new Map<string, Map<string, PageInfo>>();
function pagesOf(locale: "en" | "zh") {
  let map = pageMaps.get(locale);
  if (!map) {
    map = collectPages(pageTrees[locale].data as unknown as Root, new Map());
    pageMaps.set(locale, map);
  }
  return map;
}

/** 模块与目录共用的判定：合并去重后只留当前语言有文档页的组件名。 */
export function relatedComponentNames(slug: string | undefined, locale: string): string[] {
  const lang: "en" | "zh" = locale === "zh" ? "zh" : "en";
  const relations = slug ? componentRelations[slug] : undefined;
  if (!relations) return [];
  const pages = pagesOf(lang);
  return Array.from(new Set([...relations.uses, ...relations.usedBy])).filter((name) =>
    pages.has(`/${lang}/docs/component/${name}`),
  );
}

export function RelatedComponents({ slug, locale }: { slug?: string; locale: string }) {
  const { pathname } = useLocation();
  const lang: "en" | "zh" = locale === "zh" ? "zh" : "en";
  const names = relatedComponentNames(slug, locale);
  if (names.length === 0) return null;
  const pages = pagesOf(lang);

  const heading = RELATED_LABELS[lang];

  return (
    <section aria-labelledby="related-components" className="not-typography mt-14 border-t pt-6">
      <h2 id="related-components" className="m-0 typo-h2">
        {heading}
      </h2>
      <nav aria-label={heading} className="mt-3">
        <ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-1 p-0">
          {names.map((name) => {
            const page = pages.get(`/${lang}/docs/component/${name}`);
            return (
              <li key={name}>
                <DocLink
                  to={toSchemeHref(pathname, `/${lang}/docs/component/${name}`)}
                  className="text-sm"
                >
                  {page?.name ?? name}
                </DocLink>
              </li>
            );
          })}
        </ul>
      </nav>
    </section>
  );
}
