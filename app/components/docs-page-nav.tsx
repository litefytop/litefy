"use client";

import { findNeighbour, type Item, type Root } from "fumadocs-core/page-tree";
import { useLocation, useNavigate } from "react-router";
import { stripSchemePrefix, toSchemeHref } from "@/lib/style-templates";
import { useSiteSkin } from "./site-skin";

const labels = {
  en: { nav: "Page navigation", prev: "Previous", next: "Next" },
  zh: { nav: "文档页导航", prev: "上一页", next: "下一页" },
} as const;

function pageName(name: unknown) {
  return typeof name === "string" ? name : "";
}

function toItem(item: Item, pathname: string, direction: string) {
  const name = pageName(item.name);
  return {
    href: toSchemeHref(pathname, item.url),
    label: name,
    ariaLabel: name ? `${direction}：${name}` : direction,
  };
}

export function DocsPageNav({ tree }: { tree: Root }) {
  const { PageNav } = useSiteSkin();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const current = stripSchemePrefix(pathname);
  const t = labels[current.startsWith("/zh") ? "zh" : "en"];
  const url = current.replace(/\/$/u, "") || "/";
  const { previous, next } = findNeighbour(tree, url);
  if (!previous && !next) return null;

  return (
    <PageNav
      variant="button"
      aria-label={t.nav}
      className="not-typography mt-8 sm:mt-12"
      previous={previous ? toItem(previous, pathname, t.prev) : undefined}
      next={next ? toItem(next, pathname, t.next) : undefined}
      onNavigate={(href) => navigate(href)}
    />
  );
}
