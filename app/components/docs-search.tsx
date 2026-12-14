"use client";
import { create } from "@orama/orama";
import { createTokenizer } from "@orama/tokenizers/mandarin";
import { useDocsSearch } from "fumadocs-core/search/client";
import { oramaStaticClient } from "fumadocs-core/search/client/orama-static";
import { Loader2, Search } from "@/components/icons";
import * as React from "react";
import { useLocation, useNavigate } from "react-router";
import { toSchemeHref } from "@/lib/style-templates";
import { cn } from "@/ui/utils/cn";
import type { CommandItemConfig } from "../ui/components/command";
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
  },
  zh: {
    placeholder: "搜索文档…",
    navigate: "导航",
    open: "打开",
    close: "关闭",
    searchDocs: "搜索文档",
    noResults: "没有匹配的结果",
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
  });
}

export function DocsSearchDialog({
  open,
  onOpenChange,
  locale,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locale: string;
}) {
  const { Command } = useSiteSkin();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [keyword, setKeyword] = React.useState("");
  const { setSearch, query } = useDocsSearch({
    client: createSearchClient(locale),
  });

  /* 页面加载即后台预热索引（拉 JSON + 建内存库），首次搜索零等待；见蓝图 site/shell/docs-search.md。 */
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

  const items = React.useMemo<CommandItemConfig[]>(() => {
    const data = query.data;
    if (!Array.isArray(data)) return [];
    const seen = new Set<string>();
    const rows: CommandItemConfig[] = [];
    for (const [i, item] of data.entries()) {
      const rec = item as unknown as {
        content?: unknown;
        breadcrumbs?: unknown[];
        url?: unknown;
        type?: unknown;
      };
      /* 服务端已只索引标题，这里再兜底过滤正文碎片（description/text），
         防止本地缓存的旧索引把段落、表格、行内代码当成结果展示。 */
      if (rec.type === "text") continue;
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
  }, [query.data]);

  const hasKeyword = keyword.trim().length > 0;
  const empty =
    !hasKeyword || query.isLoading
      ? null
      : LABELS[locale === "zh" ? "zh" : "en"].noResults;

  return (
    <Command
      open={open}
      onOpenChange={onOpenChange}
      items={hasKeyword ? items : []}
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
