"use client";

import { useLocation, useNavigate } from "react-router";
import type { Root } from "fumadocs-core/page-tree";
import { componentRelations } from "@/generated/component-relations";
import { pageTrees } from "@/generated/page-trees";
import { toSchemeHref } from "@/lib/style-templates";
import { useSiteSkin } from "./site-skin";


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
  const { PageNav } = useSiteSkin();
  const { pathname } = useLocation();
  const navigate = useNavigate();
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
      <PageNav
        variant="text"
        aria-label={heading}
        className="mt-3 text-sm"
        items={names.map((name) => ({
          label: pages.get(`/${lang}/docs/component/${name}`)?.name ?? name,
          href: toSchemeHref(pathname, `/${lang}/docs/component/${name}`),
        }))}
        onNavigate={(href) => navigate(href)}
      />
    </section>
  );
}
