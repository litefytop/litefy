"use client";
import { create } from "@orama/orama";
import { createTokenizer } from "@orama/tokenizers/mandarin";
import { useDocsSearch } from "fumadocs-core/search/client";
import { oramaStaticClient } from "fumadocs-core/search/client/orama-static";
import type { Item, Root } from "fumadocs-core/page-tree";
import { Loader2, Search } from "@/components/icons";
import * as React from "react";
import { useLocation, useNavigate } from "react-router";
import { toSchemeHref } from "@/lib/style-templates";
import { cn } from "@/ui/utils/cn";
import type { CommandConfig, CommandItemConfig } from "../ui/components/command";
import { useSpin } from "../ui/utils/use-spin";
import { useSiteSkin } from "./site-skin";

const LABELS = {
  en: {
    placeholder: "Search docs…",
    navigate: "Navigate",
    open: "Open",
    close: "Close",
    searchDocs: "Search docs",
    noResults: "No results found",
    pages: "Pages",
  },
  zh: {
    placeholder: "搜索文档…",
    navigate: "导航",
    open: "打开",
    close: "关闭",
    searchDocs: "搜索文档",
    noResults: "没有匹配的结果",
    pages: "页面",
  },
} as const;

function SearchSpinner() {
  const ref = useSpin<SVGSVGElement>();
  return <Loader2 ref={ref} className="size-4 shrink-0 text-foreground" aria-hidden />;
}

function initOrama(locale?: string) {
  if (locale === "zh") {
    return create({
      schema: { _: "string" },
      components: {
        tokenizer: createTokenizer(),
      },
    });
  }
  return create({
    schema: { _: "string" },
    language: "english",
  });
}

function createSearchClient(locale: string) {
  return oramaStaticClient({
    initOrama,
    locale,
    from: `/${locale}/api/search`,
    search: locale === "zh" ? { threshold: 0, tolerance: 0 } : { threshold: 0 },
  });
}

function navItemsFromTree(tree: Root, pagesLabel: string): CommandConfig[] {
  const pages: CommandItemConfig[] = [];
  const groups = new Map<string, CommandItemConfig[]>();
  const push = (group: string, item: Item) => {
    if (!item.url) return;
    const rows = groups.get(group) ?? [];
    rows.push({ value: item.url, label: item.name });
    groups.set(group, rows);
  };
  for (const node of tree.children ?? []) {
    if (node.type === "separator") continue;
    if (node.type === "page") {
      pages.push({ value: node.url, label: node.name });
      continue;
    }
    if (typeof node.name !== "string") continue;
    if (node.index) push(node.name, node.index);
    for (const child of node.children ?? []) {
      if (child.type === "page") push(node.name, child);
      else if (child.type === "folder" && child.index) push(node.name, child.index);
    }
  }
  const out: CommandConfig[] = [];
  if (pages.length > 0) out.push({ group: pagesLabel, items: pages });
  for (const [group, items] of groups) out.push({ group, items });
  return out;
}

const MAX_RESULTS = 8;

function buildItems(data: unknown): CommandItemConfig[] {
  if (!Array.isArray(data)) return [];
  const seen = new Set<string>();
  const rows: CommandItemConfig[] = [];
  for (const [i, item] of data.entries()) {
    if (rows.length >= MAX_RESULTS) break;
    const rec = item as unknown as {
      content?: unknown;
      breadcrumbs?: unknown[];
      url?: unknown;
      type?: unknown;
    };
    if (rec.type !== "page") continue;
    const title =
      typeof rec.content === "string" || typeof rec.content === "number"
        ? String(rec.content).replaceAll(/<\/?mark>/gu, "")
        : `Result ${i + 1}`;
    const breadcrumb = Array.isArray(rec.breadcrumbs)
      ? rec.breadcrumbs.map(String).join(" / ")
      : undefined;
    const url = typeof rec.url === "string" ? rec.url : "";
    const value = url || `result-${i}`;
    if (seen.has(value)) continue;
    seen.add(value);
    rows.push({
      value,
      label: (
        <span className="block">
          <span className="block truncate text-sm">{title}</span>
          {breadcrumb && (
            <span className="block truncate text-xs">{breadcrumb}</span>
          )}
        </span>
      ),
    });
  }
  return rows;
}

export function DocsSearchDialog({
  open,
  onOpenChange,
  locale,
  tree,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locale: string;
  tree?: Root;
}) {
  const { Command } = useSiteSkin();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [keyword, setKeyword] = React.useState("");
  const [prevOpen, setPrevOpen] = React.useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setKeyword("");
  }
  const { setSearch, query } = useDocsSearch({
    client: createSearchClient(locale),
  });

  React.useEffect(() => {
    const warm = () => {
      void Promise.resolve(createSearchClient(locale).search("")).catch(() => {});
    };
    if (typeof requestIdleCallback === "function") {
      const id = requestIdleCallback(warm);
      return () => cancelIdleCallback(id);
    }
    const id = window.setTimeout(warm, 200);
    return () => window.clearTimeout(id);
  }, [locale]);

  const hasKeyword = keyword.trim().length > 0;
  const suggested = React.useMemo<CommandConfig[]>(
    () =>
      tree
        ? navItemsFromTree(tree, LABELS[locale === "zh" ? "zh" : "en"].pages)
        : [],
    [tree, locale],
  );
  const items = React.useMemo<CommandConfig[]>(
    () => (hasKeyword ? buildItems(query.data) : suggested),
    [hasKeyword, suggested, query.data],
  );
  const empty =
    hasKeyword && !query.isLoading
      ? LABELS[locale === "zh" ? "zh" : "en"].noResults
      : null;

  return (
    <Command
      open={open}
      onOpenChange={onOpenChange}
      items={items}
      filter={() => true}
      onKeywordChange={(next) => {
        setKeyword(next);
        setSearch(next);
      }}
      onSelect={(item) => {
        if (item.value?.startsWith("/")) navigate(toSchemeHref(pathname, item.value));
      }}
      placeholder={LABELS[locale === "zh" ? "zh" : "en"].placeholder}
      empty={empty}
      trailing={query.isLoading ? <SearchSpinner /> : undefined}
      hints={{
        navigate: LABELS[locale === "zh" ? "zh" : "en"].navigate,
        open: LABELS[locale === "zh" ? "zh" : "en"].open,
        close: LABELS[locale === "zh" ? "zh" : "en"].close,
      }}
    />
  );
}

export function DocsSearchTrigger({
  locale,
  onOpen,
  className,
  compactOnMobile = false,
}: {
  locale: string;
  onOpen: () => void;
  className?: string;
  compactOnMobile?: boolean;
}) {
  const { Button } = useSiteSkin();
  const label = LABELS[locale === "zh" ? "zh" : "en"].searchDocs;
  return (
    <Button
      type="button"
      data-variant="outline"
      onClick={onOpen}
      className={className}
      aria-label={label}
      title={label}
    >
      <Search className="shrink-0 size-4" aria-hidden />
      <span
        className={cn("flex-1 truncate text-left", compactOnMobile && "max-sm:hidden")}
      >
        {label}
      </span>
      <kbd
        className={cn("kbd bg-muted text-muted-fg pointer-coarse:hidden", compactOnMobile && "max-sm:hidden")}
      >
        Ctrl K
      </kbd>
    </Button>
  );
}

export function useSearchHotkey(onToggle: () => void) {
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onToggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onToggle]);
}
