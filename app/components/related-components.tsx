"use client";

import * as React from "react";
import { Link, useLocation } from "react-router";
import type { Root } from "fumadocs-core/page-tree";
import { componentRelations } from "@/generated/component-relations";
import { pageTrees } from "@/generated/page-trees";
import { toSchemeHref } from "@/lib/style-templates";

/* 文档「相关组件」模块（用户定 2026-12-11）：每页底部列出与本条目有依赖关系的其他组件——
   上依赖（本组件用到的）与前向引用（用到本组件的），数据源是 registry 生成的正反依赖表。
   只链有文档页的条目，且按当前语言取显示名；没有关系就整块不渲染。 */

const LABELS = {
  en: { heading: "Related components", uses: "Built on", usedBy: "Used by" },
  zh: { heading: "相关组件", uses: "依赖", usedBy: "被引用" },
} as const;

function collectPages(tree: Root, into: Map<string, string>): Map<string, string> {
  for (const node of tree.children ?? []) {
    if (node.type === "folder") collectPages(node as unknown as Root, into);
    else if (node.type === "page" && node.url) into.set(node.url, String(node.name));
  }
  return into;
}

const pageMaps = new Map<string, Map<string, string>>();
function pagesOf(locale: "en" | "zh") {
  let map = pageMaps.get(locale);
  if (!map) {
    map = collectPages(pageTrees[locale].data as unknown as Root, new Map());
    pageMaps.set(locale, map);
  }
  return map;
}

function Chip({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      to={href}
      className="inline-flex items-center rounded-sm border-hair border-border bg-background px-2 py-1 text-sm text-foreground no-underline shadow-frame motion-frame hover:bg-accent hover:text-accent-foreground focus-visible:focus-ring [&_svg]:size-3.5"
    >
      {children}
    </Link>
  );
}

export function RelatedComponents({ slug, locale }: { slug?: string; locale: string }) {
  const { pathname } = useLocation();
  const lang: "en" | "zh" = locale === "zh" ? "zh" : "en";
  const labels = LABELS[lang];
  const relations = slug ? componentRelations[slug] : undefined;
  if (!relations) return null;

  const pages = pagesOf(lang);
  const hrefOf = (name: string) =>
    toSchemeHref(pathname, `/${lang}/docs/component/${name}`);
  const linked = (names: string[]) =>
    names.filter((name) => pages.has(`/${lang}/docs/component/${name}`));
  const uses = linked(relations.uses);
  const usedBy = linked(relations.usedBy);
  if (uses.length === 0 && usedBy.length === 0) return null;

  return (
    <section
      aria-labelledby="related-components"
      className="mt-14 border-t pt-6"
    >
      <h2 id="related-components" className="m-0 text-lg font-strong">
        {labels.heading}
      </h2>
      {[
        { key: "uses" as const, label: labels.uses, names: uses },
        { key: "usedBy" as const, label: labels.usedBy, names: usedBy },
      ]
        .filter((group) => group.names.length > 0)
        .map((group) => (
          <div key={group.key} className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">{group.label}</span>
            {group.names.map((name) => (
              <Chip key={name} href={hrefOf(name)}>
                {pages.get(`/${lang}/docs/component/${name}`)}
              </Chip>
            ))}
          </div>
        ))}
    </section>
  );
}
