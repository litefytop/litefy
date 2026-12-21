"use client";
import type { Root } from "fumadocs-core/page-tree";
import { Search } from "@/components/icons";
import * as React from "react";
import { cn } from "@/ui/utils/cn";
import { useSiteSkin } from "./site-skin";

export const LABELS = {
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

export type DocsSearchDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  locale: string;
  tree?: Root;
};

type SearchModule = typeof import("./docs-search-dialog");
type SearchCore = React.ComponentType<DocsSearchDialogProps>;

let modulePromise: Promise<SearchModule> | null = null;
const preloading = new Map<string, Promise<void>>();

function loadSearchModule(): Promise<SearchModule> {
  modulePromise ??= import("./docs-search-dialog").catch((error: unknown) => {
    modulePromise = null;
    throw error;
  });
  return modulePromise;
}

export function preloadDocsSearch(locale: string): Promise<void> {
  const existing = preloading.get(locale);
  if (existing) return existing;
  const promise = loadSearchModule()
    .then((mod) => mod.warmDocsSearch(locale))
    .catch(() => {
      preloading.delete(locale);
      return undefined;
    });
  preloading.set(locale, promise);
  return promise;
}

function afterFirstScreen(task: () => void): () => void {
  let cancelled = false;
  let ready = false;
  let rafId = 0;
  let idleId = 0;
  let loadTimer = 0;
  let timeoutId = 0;
  const scheduleIdle = () => {
    if (cancelled) return;
    if (typeof requestIdleCallback === "function") {
      idleId = requestIdleCallback(
        () => {
          if (!cancelled) task();
        },
        { timeout: 1500 },
      );
      return;
    }
    timeoutId = window.setTimeout(() => {
      if (!cancelled) task();
    }, 200);
  };
  const onReady = () => {
    if (ready) return;
    ready = true;
    window.clearTimeout(loadTimer);
    rafId = requestAnimationFrame(() => {
      rafId = requestAnimationFrame(scheduleIdle);
    });
  };
  if (document.readyState === "complete") onReady();
  else {
    window.addEventListener("load", onReady, { once: true });
    loadTimer = window.setTimeout(onReady, 2500);
  }
  return () => {
    cancelled = true;
    window.removeEventListener("load", onReady);
    window.clearTimeout(loadTimer);
    if (rafId) cancelAnimationFrame(rafId);
    if (idleId) cancelIdleCallback(idleId);
    if (timeoutId) window.clearTimeout(timeoutId);
  };
}

export function DocsSearchDialog(props: DocsSearchDialogProps) {
  const { open, locale } = props;
  const [Core, setCore] = React.useState<SearchCore | null>(null);

  React.useEffect(() => {
    let alive = true;
    const cancel = afterFirstScreen(() => {
      void preloadDocsSearch(locale)
        .then(() => loadSearchModule())
        .then((mod) => {
          if (alive) setCore(() => mod.DocsSearchDialogCore);
          return undefined;
        })
        .catch(() => undefined);
    });
    return () => {
      alive = false;
      cancel();
    };
  }, [locale]);

  React.useEffect(() => {
    if (!open || Core) return;
    let alive = true;
    void preloadDocsSearch(locale)
      .then(() => loadSearchModule())
      .then((mod) => {
        if (alive) setCore(() => mod.DocsSearchDialogCore);
        return undefined;
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [open, locale, Core]);

  if (!Core) return null;
  return <Core {...props} />;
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
      onPointerEnter={() => void preloadDocsSearch(locale)}
      onFocus={() => void preloadDocsSearch(locale)}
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