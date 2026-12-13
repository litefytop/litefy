"use client";

import { ArrowUpRight } from "@/components/icons";
import { newSlugs } from "@/generated/page-trees";
import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { toSchemeHref } from "@/lib/style-templates";
import { useLoadMore } from "@/ui";
import { DemoFitBox } from "./demo-fit-box";
import { useSiteSkin } from "./site-skin";

const LABELS = {
  en: { loadFailed: "Failed to load this example", new: "New" },
  zh: { loadFailed: "该示例加载失败", new: "新增" },
} as const;

type MetaEntry = { name?: string; displayName?: { en: string; zh: string } };
type DemoLoaders = ReturnType<typeof useSiteSkin>["demoModules"];
type DemoLoader = DemoLoaders[string];

/** 生成数据的「新件」集合，键 `section/slug`（派生规则见 content/component-nav.md） */
const newSlugSet = newSlugs as Record<string, Record<string, true | undefined> | undefined>;

const docByLooseName = new Map<string, { section: string; slug: string }>();
for (const path of Object.keys(import.meta.glob("../../content/docs/**/*.mdx"))) {
  const parts = path.slice(path.indexOf("/docs/") + "/docs/".length).split("/");
  if (parts.length !== 2 || parts[1].endsWith(".zh.mdx")) continue;
  const slug = parts[1].slice(0, -".mdx".length);
  docByLooseName.set(slug.replaceAll("-", ""), { section: parts[0], slug });
}

const metaBySection = new Map<string, Record<string, MetaEntry>>();
for (const [path, mod] of Object.entries(
  import.meta.glob("../../content/docs/*/_meta.ts", { eager: true }) as Record<
    string,
    { default: Record<string, MetaEntry> }
  >,
)) {
  metaBySection.set(path.split("/").at(-2)!, mod.default);
}

const [docsMeta] = Object.values(
  import.meta.glob("../../content/docs/_meta.ts", { eager: true }) as Record<
    string,
    { default: Record<string, MetaEntry> }
  >,
);
const sectionMeta = docsMeta?.default ?? {};

function titleize(value: string) {
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

interface WallItem {
  path: string;
  folder: string;
  section: string;
  loader: DemoLoader;
  title: (locale: "en" | "zh") => string;
  href: (locale: "en" | "zh") => string;
  isNew: (locale: "en" | "zh") => boolean;
}

interface WallGroup {
  section: string;
  items: WallItem[];
}

function folderOf(path: string) {
  const parts = path.split("/");
  return parts.at(-2)!;
}

function buildWallItems(demoModules: DemoLoaders): WallItem[] {
  return Object.entries(demoModules)
    .filter(([path]) => {
      const folder = folderOf(path);
      return path.endsWith("/basic.tsx") && !folder.startsWith("use-");
    })
    .toSorted(([a], [b]) => a.localeCompare(b))
    .map(([path, loader]) => {
      const folder = folderOf(path);
      const doc = docByLooseName.get(folder.replaceAll("-", ""));
      const section = doc?.section ?? "component";
      const slug = doc?.slug ?? folder;
      const meta = metaBySection.get(section)?.[slug];
      return {
        path,
        folder,
        section,
        loader,
        title: (locale: "en" | "zh") => {
          return meta?.displayName?.[locale] ?? meta?.name ?? titleize(folder);
        },
        href: (locale: "en" | "zh") => `/${locale}/docs/${section}/${slug}`,
        isNew: (locale: "en" | "zh") => Boolean(newSlugSet[locale]?.[`${section}/${slug}`]),
      };
    });
}

const lazyCache = new Map<DemoLoader, React.LazyExoticComponent<React.ComponentType>>();
const nearCache = new Set<string>();

function sectionTitle(section: string, locale: "en" | "zh") {
  return sectionMeta[section]?.displayName?.[locale] ?? titleize(section);
}

/** 分组展示：段序读 docs 根 `_meta.ts` 键序（与侧栏一致），段内保持 demo 目录名字母序。 */
function buildWallGroups(demoModules: DemoLoaders): WallGroup[] {
  const bySection = new Map<string, WallItem[]>();
  for (const item of buildWallItems(demoModules)) {
    const list = bySection.get(item.section) ?? [];
    list.push(item);
    bySection.set(item.section, list);
  }
  const ordered = [
    ...Object.keys(sectionMeta).filter((section) => bySection.has(section)),
    ...[...bySection.keys()].filter((section) => !(section in sectionMeta)),
  ];
  return ordered.map((section) => ({ section, items: bySection.get(section)! }));
}

function getLazyDemo(item: WallItem) {
  let component = lazyCache.get(item.loader);
  if (!component) {
    component = React.lazy(item.loader);
    lazyCache.set(item.loader, component);
  }
  return component;
}

function useNearViewport<T extends HTMLElement>(rootMargin: string, initial = false) {
  const ref = useRef<T>(null);
  const [near, setNear] = useState(initial);

  useEffect(() => {
    const element = ref.current;
    if (!element || near) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [near, rootMargin]);

  return { ref, near };
}

function DemoSkeleton() {
  return (
    <div className="flex flex-col items-center gap-2 w-full max-w-64">
      <div className="block rounded-md bg-muted motion-safe:animate-pulse h-6 w-2/3" />
      <div className="block rounded-md bg-muted motion-safe:animate-pulse h-2 w-full" />
      <div className="block rounded-md bg-muted motion-safe:animate-pulse h-2 w-3/4" />
    </div>
  );
}

function LazyDemo({ Demo }: { Demo: React.ComponentType | React.LazyExoticComponent<React.ComponentType> }) {
  return <Demo />;
}

class DemoErrorBoundary extends React.Component<
  { locale: "en" | "zh"; children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.error("[example-wall]", error);
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="py-6 text-xs text-foreground">
          {LABELS[this.props.locale === "zh" ? "zh" : "en"].loadFailed}
        </div>
      );
    }
    return this.props.children;
  }
}


function WallCard({
  item,
  locale,
}: {
  item: WallItem;
  locale: "en" | "zh";
}) {
  const { ref, near } = useNearViewport<HTMLDivElement>("200px", nearCache.has(item.path));
  const { pathname } = useLocation();

  useEffect(() => {
    if (near) nearCache.add(item.path);
  }, [near, item.path]);

  return (
    <div
      ref={ref}
      className="relative group rounded-lg border bg-background shadow-base transition-shadow hover:shadow-elevated"
    >
      <Link
        to={toSchemeHref(pathname, item.href(locale))}
        className="flex items-center justify-between rounded-t-[inherit] px-4 py-2 border-b text-sm font-medium after:absolute after:inset-0"
      >
        <span className="flex min-w-0 items-center gap-2">
          <span className="truncate">{item.title(locale)}</span>
          {item.isNew(locale) && (
            <span className="chip border border-border bg-background text-foreground shrink-0">
              {LABELS[locale].new}
            </span>
          )}
        </span>
        <ArrowUpRight className="opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 size-3.5 text-foreground" />
      </Link>
      <div className="relative h-64 overflow-hidden rounded-b-[inherit] p-6" inert>
        <DemoErrorBoundary locale={locale}>
          {!near ? (
            <DemoSkeleton />
          ) : (
            <Suspense fallback={<DemoSkeleton />}>
              <DemoFitBox scaleLadder={SCALE_LADDER}>
                <LazyDemo Demo={getLazyDemo(item)} />
              </DemoFitBox>
            </Suspense>
          )}
        </DemoErrorBoundary>
      </div>
    </div>
  );
}

const wallContent = {
  en: {
    title: "Overview",
    description:
      "Default examples rendered from the same demos used in the docs. Click a card to open its documentation.",
  },
  zh: {
    title: "总览",
    description: "与文档同源的默认示例实时渲染，点击卡片查看完整文档。",
  },
} as const;

/** 预览缩放档位（经验规则）：连续缩放比向下取档，同档同倍数，一卡只缩一次。 */
const SCALE_LADDER = [1, 0.75, 0.5, 0.35, 0.25];

export function ExampleWall({ locale }: { locale: "en" | "zh" }) {
  const { demoModules } = useSiteSkin();
  const wallGroups = useMemo(() => buildWallGroups(demoModules), [demoModules]);
  const wallItems = useMemo(
    () => wallGroups.flatMap((group) => group.items),
    [wallGroups],
  );
  const t = wallContent[locale] ?? wallContent.en;
  const { ref, near } = useNearViewport<HTMLDivElement>("400px");
  const scrollRootRef = React.useRef<HTMLElement | null>(null);
  React.useEffect(() => {
    scrollRootRef.current =
      ref.current?.closest<HTMLElement>("[data-scroll-root]") ?? null;
  }, [ref]);
  const { visibleCount, hasMore, sentinelRef } = useLoadMore({
    total: wallItems.length,
    pageSize: 12,
    root: scrollRootRef,
  });
  let offset = 0;
  const blocks = wallGroups.map((group) => {
    const start = offset;
    offset += group.items.length;
    return { group, start };
  });

  return (
    <div
      ref={ref}
      className="flex flex-col gap-6 w-full max-w-288 mx-auto"
    >
      <header className="flex flex-col gap-1">
        <h1 className="typo-h1">{t.title}</h1>
        <p className="text-sm text-foreground">
          {t.description}
        </p>
      </header>
      {near &&
        blocks.map(({ group, start }) => {
          const count = Math.max(
            0,
            Math.min(visibleCount - start, group.items.length),
          );
          if (count === 0) return null;
          return (
            <section key={group.section} className="flex flex-col gap-4">
              <h2 className="m-0 typo-h2">
                {sectionTitle(group.section, locale)}
              </h2>
              <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(min(100%,20rem),1fr))]">
                {group.items.slice(0, count).map((item) => (
                  <WallCard key={item.path} item={item} locale={locale} />
                ))}
              </div>
            </section>
          );
        })}
      {near && hasMore && (
        <div ref={sentinelRef} aria-hidden className="w-full" style={{ height: 1 }} />
      )}
      {near && !hasMore && (
        <p className="text-center text-xs text-foreground">
          {locale === "zh"
            ? `已展示全部 ${wallItems.length} 个示例`
            : `All ${wallItems.length} examples shown`}
        </p>
      )}
    </div>
  );
}
