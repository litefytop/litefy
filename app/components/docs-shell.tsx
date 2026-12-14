"use client";
import type { Item, Root } from "fumadocs-core/page-tree";
import * as React from "react";
import { useLocation, useNavigationType } from "react-router";
import { type TocItem } from "@/ui";
import { useSiteSkin } from "./site-skin";
import { useSearchHotkey, DocsSearchDialog } from "./docs-search";
import { MotionPreferenceNotice } from "./motion-preference-notice";
import { SidebarPanel } from "./docs-sidebar";
import { ShellFloatingBar } from "./shell-header";
import { toSchemeHref } from "@/lib/style-templates";

/* 壳层门面：TocHeading 类型与三个组件对外仍从本模块导入（外部 import 路径不变）；
   实现分驻 docs-sidebar / shell-header / docs-article / home-shell，本文件不重复定义。 */
export { DocsArticle } from "./docs-article";
export { HomeShell } from "./home-shell";

export interface TocHeading {
  title: string;
  url: string;
  depth: number;
}

const LABELS = {
  en: { toc: "On this page", colorTools: "Color Tools", skipToContent: "Skip to content" },
  zh: { toc: "本页目录", colorTools: "颜色工具", skipToContent: "跳到主要内容" },
} as const;
const labelsOf = (locale: string) => LABELS[locale === "zh" ? "zh" : "en"];

function toTocItems(toc: TocHeading[]): TocItem[] {
  return toc.map((h) => ({
    id: decodeURIComponent(h.url.replace(/^#/u, "")),
    label: h.title,
    depth: h.depth,
  }));
}

const EMPTY_TOC: TocHeading[] = [];

export function DocsShell({
  tree,
  locale,
  toc = EMPTY_TOC,
  children,
}: {
  tree: Root;
  locale: string;
  toc?: TocHeading[];
  children: React.ReactNode;
}) {
  const { Drawer, Sidebar, Toc, cn } = useSiteSkin();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [motionNoticeVisible, setMotionNoticeVisible] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const toggleSearch = React.useCallback(() => {
    if (searchOpen) {
      setSearchOpen(false);
      return;
    }
    setDrawerOpen(false);
    setSearchOpen(true);
  }, [searchOpen]);
  useSearchHotkey(toggleSearch);
  const location = useLocation();

  const navTree = React.useMemo<Root>(
    () => ({
      ...tree,
      children: [
        ...(tree.children ?? []),
        {
          type: "page",
          name: labelsOf(locale).colorTools,
          url: toSchemeHref(location.pathname, `/${locale}/tools/color`),
        } satisfies Item,
      ],
    }),
    [tree, locale, location.pathname],
  );

  const openSidebar = React.useCallback(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) setSidebarOpen(true);
    else setDrawerOpen(true);
  }, []);

  const scrollRef = React.useRef<HTMLElement>(null);
  const navType = useNavigationType();
  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el || location.hash) return;
    if (navType === "POP") {
      let saved: number;
      try {
        saved = Number(sessionStorage.getItem(`litefy.docs-scroll:${location.pathname}`)) || 0;
      } catch {
        saved = 0;
      }
      el.scrollTop = saved;
      return;
    }
    el.scrollTop = 0;
  }, [location.pathname, location.hash, navType]);
  React.useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let frame = 0;
    const save = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        try {
          sessionStorage.setItem(`litefy.docs-scroll:${location.pathname}`, String(el.scrollTop));
        } catch {
          // Storage unavailable: scroll restoration silently degrades to top.
        }
      });
    };
    el.addEventListener("scroll", save, { passive: true });
    return () => {
      el.removeEventListener("scroll", save);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

  return (
    <div className="grid h-dvh overflow-hidden grid-rows-[auto_1fr] grid-cols-1 lg:grid-cols-[auto_1fr] [grid-template-areas:'topbar_topbar'_'sidebar_main'] max-lg:[grid-template-areas:'topbar'_'main'] bg-muted text-muted-fg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-md focus:border focus:bg-muted focus:px-4 focus:py-2 focus:text-muted-fg focus:shadow-base"
      >
        {labelsOf(locale).skipToContent}
      </a>
      <MotionPreferenceNotice onVisibilityChange={setMotionNoticeVisible} />

      <Sidebar
        open={sidebarOpen}
        onOpenChange={setSidebarOpen}
        className={cn("hidden w-64 border-r text-muted-fg [grid-area:sidebar]", sidebarOpen && "lg:flex")}
      >
        <SidebarPanel
          tree={navTree}
          locale={locale}
          onOpenSearch={toggleSearch}
          onCollapse={() => setSidebarOpen(false)}
        />
      </Sidebar>

      {!motionNoticeVisible && (
        <ShellFloatingBar
          locale={locale}
          onOpenSidebar={openSidebar}
          onOpenSearch={toggleSearch}
          className={sidebarOpen ? "lg:hidden" : ""}
        />
      )}

      <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} placement="left">
        {tree && (
          <Sidebar className="h-full">
            <SidebarPanel
              tree={navTree}
              locale={locale}
              onOpenSearch={toggleSearch}
              onClose={() => setDrawerOpen(false)}
            />
          </Sidebar>
        )}
      </Drawer>

      <main
        ref={scrollRef}
        id="main-content"
        tabIndex={-1}
        data-scroll-root=""
        className="flex min-w-0 items-start overflow-y-auto scroll-pt-6 bg-background text-foreground py-4 max-lg:pt-14 px-4 md:px-6 md:py-6 lg:px-8 xl:gap-6 [grid-area:main]"
      >
        {children}
        {toc.length > 0 && (
          <div className="sticky top-8 self-start shrink-0">
            <Toc
              items={toTocItems(toc)}
              title={labelsOf(locale).toc}
              styles={{
                rail: { top: "2rem" },
                scroll: { maxHeight: "calc(100dvh - 8rem)" },
                status: { top: "1rem" },
              }}
            />
          </div>
        )}
      </main>
      <DocsSearchDialog open={searchOpen} onOpenChange={setSearchOpen} locale={locale} />
    </div>
  );
}
