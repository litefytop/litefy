"use client";

import type { MouseEvent } from "react";
import { findNeighbour, type Item, type Root } from "fumadocs-core/page-tree";
import { useLocation, useNavigate } from "react-router";
import { cn } from "@/ui";
import { ArrowLeft, ArrowRight } from "./icons";
import { stripSchemePrefix, toSchemeHref } from "@/lib/style-templates";

const labels = {
  en: { nav: "Page navigation", prev: "Previous", next: "Next" },
  zh: { nav: "文档页导航", prev: "上一页", next: "下一页" },
} as const;

const rootClasses = "flex flex-wrap items-center justify-between gap-x-2 gap-y-1";

const itemClasses = /* @__PURE__ */ cn(
  "inline-flex min-w-0 items-center gap-1 rounded-md px-2 py-1 text-sm text-foreground",
  "motion-frame hover:bg-accent hover:text-accent-fg focus-visible:focus-ring",
);

const nextItemClasses = /* @__PURE__ */ cn(itemClasses, "ms-auto");

const labelClasses = "min-w-0 max-w-40 truncate";

const iconClasses = "size-3.5 shrink-0";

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
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const current = stripSchemePrefix(pathname);
  const t = labels[current.startsWith("/zh") ? "zh" : "en"];
  const url = current.replace(/\/$/u, "") || "/";
  const { previous, next } = findNeighbour(tree, url);
  if (!previous && !next) return null;

  const prev = previous ? toItem(previous, pathname, t.prev) : null;
  const nextItem = next ? toItem(next, pathname, t.next) : null;

  const navigateTo = (href: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(href);
  };

  return (
    <nav aria-label={t.nav} className={cn(rootClasses, "not-typography mt-8 sm:mt-12")}>
      {prev ? (
        <a href={prev.href} aria-label={prev.ariaLabel} className={itemClasses} onClick={navigateTo(prev.href)}>
          <ArrowLeft aria-hidden className={iconClasses} />
          <span className={labelClasses}>{prev.label}</span>
        </a>
      ) : null}
      {nextItem ? (
        <a
          href={nextItem.href}
          aria-label={nextItem.ariaLabel}
          className={nextItemClasses}
          onClick={navigateTo(nextItem.href)}
        >
          <span className={labelClasses}>{nextItem.label}</span>
          <ArrowRight aria-hidden className={iconClasses} />
        </a>
      ) : null}
    </nav>
  );
}