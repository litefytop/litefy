"use client";

import React, { Suspense, lazy, useState } from "react";
import { Link, useLocation } from "react-router";
import { stripSchemePrefix } from "@/lib/style-templates";
import {
  TEMPLATE_CATEGORIES,
  TEMPLATE_ORDER,
  TEMPLATE_COPY,
} from "@/lib/templates";
import { DemoFitBox } from "./demo-fit-box";
import { useSiteSkin } from "./site-skin";

const lazyDemos = new Map<
  () => Promise<React.ComponentType>,
  React.LazyExoticComponent<React.ComponentType>
>();

function getLazyDemo(load: () => Promise<React.ComponentType>) {
  let component = lazyDemos.get(load);
  if (!component) {
    component = lazy(async () => ({ default: await load() }));
    lazyDemos.set(load, component);
  }
  return component;
}

function LazyDemo({
  Demo,
}: {
  Demo: React.ComponentType | React.LazyExoticComponent<React.ComponentType>;
}) {
  return <Demo />;
}

function GallerySkeleton() {
  return (
    <div className="flex flex-col items-center gap-2 w-full max-w-64">
      <div className="block rounded-md bg-muted motion-safe:animate-pulse h-6 w-2/3" />
      <div className="block rounded-md bg-muted motion-safe:animate-pulse h-2 w-full" />
    </div>
  );
}

function TemplateCard({
  slug,
  entry,
  zh,
  visible,
}: {
  slug: string;
  entry: { load: () => Promise<React.ComponentType> };
  zh: boolean;
  visible: boolean;
}) {
  const copy = TEMPLATE_COPY[slug];
  const Demo = getLazyDemo(entry.load);

  return (
    <Link
      to={`/${zh ? "zh" : "en"}/docs/templates/${slug}`}
      aria-label={zh ? copy.title.zh : copy.title.en}
      className={`group relative h-56 overflow-hidden rounded-xl border border-border motion-frame hover:lift focus-visible:focus-ring ${visible ? "flex" : "hidden"}`}
    >
      <div className="flex h-full w-full items-center justify-center bg-background p-3">
        <Suspense fallback={<GallerySkeleton />}>
          {copy.thumb === "page" ? (
            <DemoFitBox>
              <div className="w-[64rem]" inert>
                <LazyDemo Demo={Demo} />
              </div>
            </DemoFitBox>
          ) : (
            <div className="w-full" inert>
              <LazyDemo Demo={Demo} />
            </div>
          )}
        </Suspense>
      </div>
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-background/85 p-4 opacity-0 transition-opacity duration-sm group-focus-visible:opacity-100 group-hover:opacity-100">
        <span className="text-sm font-strong">{zh ? copy.title.zh : copy.title.en}</span>
        <span className="text-sm font-field">{zh ? copy.desc.zh : copy.desc.en}</span>
      </div>
    </Link>
  );
}

export function TemplatesGallery() {
  const { demos, SegmentGroup } = useSiteSkin();
  const zh = stripSchemePrefix(useLocation().pathname).startsWith("/zh");
  const [category, setCategory] = useState("all");

  const slugs = TEMPLATE_ORDER.filter((slug) => demos[`templates-${slug}-demo`]);

  return (
    <div className="flex w-full flex-col gap-6">
      <header className="flex flex-col gap-2">
        <h1 className="m-0 typo-h1">{zh ? "模板" : "Templates"}</h1>
        <p className="m-0 text-sm font-field">
          {zh
            ? "常见场景的整页成品组合——预览、源码与组成清单，复制粘贴即可用；也可以整页交给 AI 参照生成。"
            : "Full-page compositions for common scenarios: preview, source and the parts involved — copy them into your project, or hand the source to your AI assistant as the reference."}
        </p>
      </header>

      <SegmentGroup
        aria-label={zh ? "模板分类" : "Template categories"}
        value={category}
        onValueChange={setCategory}
        options={TEMPLATE_CATEGORIES.map((item) => ({
          value: item.value,
          label: zh ? item.zh : item.en,
        }))}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {slugs.map((slug) => (
          <TemplateCard
            key={slug}
            slug={slug}
            entry={demos[`templates-${slug}-demo`]}
            zh={zh}
            visible={category === "all" || TEMPLATE_COPY[slug].category === category}
          />
        ))}
      </div>
    </div>
  );
}
