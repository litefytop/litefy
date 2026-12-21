"use client";
import { create } from "@orama/orama";
import { createTokenizer } from "@orama/tokenizers/mandarin";
import { useDocsSearch } from "fumadocs-core/search/client";
import { oramaStaticClient } from "fumadocs-core/search/client/orama-static";
import type { Item, Root } from "fumadocs-core/page-tree";
import { Loader2 } from "@/components/icons";
import * as React from "react";
import { useLocation, useNavigate } from "react-router";
import { toSchemeHref } from "@/lib/style-templates";
import type { CommandConfig, CommandItemConfig } from "../ui/components/command";
import { useSpin } from "../ui/utils/use-spin";
import { LABELS, type DocsSearchDialogProps } from "./docs-search";
import { useSiteSkin } from "./site-skin";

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

const warming = new Map<string, Promise<void>>();

export function warmDocsSearch(locale: string): Promise<void> {
  const existing = warming.get(locale);
  if (existing) return existing;
  const promise = Promise.resolve(createSearchClient(locale).search(""))
    .then(
      () => undefined,
      () => {
        warming.delete(locale);
        return undefined;
      },
    );
  warming.set(locale, promise);
  return promise;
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

export function DocsSearchDialogCore({ open, onOpenChange, locale, tree }: DocsSearchDialogProps) {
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