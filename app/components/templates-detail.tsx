"use client";

import React, { Suspense, lazy, useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import { stripSchemePrefix, toSchemeHref } from "@/lib/style-templates";
import { copyText } from "@/lib/clipboard";
import { labelsOf } from "@/lib/shared";
import { TEMPLATE_CATEGORIES, TEMPLATE_COPY } from "@/lib/templates";
import { Check, Copy } from "@/components/icons";
import { CodeStage } from "./docs-codeblock";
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

function DemoCode({ load, hint }: { load: () => Promise<string>; hint: string }) {
  const [code, setCode] = useState("");

  useEffect(() => {
    let alive = true;
    load().then((source) => {
      if (alive) setCode(source);
      return undefined;
    });
    return () => {
      alive = false;
    };
  }, [load]);

  if (!code) {
    return <div className="p-4 text-sm text-foreground">{hint}</div>;
  }
  return <CodeStage code={code} lang="tsx" />;
}

function GallerySkeleton() {
  return (
    <div className="flex flex-col items-center gap-2 w-full max-w-64">
      <div className="block rounded-md bg-muted motion-safe:animate-pulse h-6 w-2/3" />
      <div className="block rounded-md bg-muted motion-safe:animate-pulse h-2 w-full" />
    </div>
  );
}

const LABELS = {
  en: {
    back: "← All templates",
    copyCommand: "Copy command",
    preview: "Preview",
    viewCode: "View Code",
    loading: "Loading…",
  },
  zh: {
    back: "← 返回模板",
    copyCommand: "复制命令",
    preview: "预览",
    viewCode: "查看源码",
    loading: "加载中…",
  },
} as const;

export function TemplatesDetail({ slug }: { slug: string }) {
  const { demos, Tabs, Button } = useSiteSkin();
  const { pathname } = useLocation();
  const [searchParams] = useSearchParams();
  const zh = stripSchemePrefix(pathname).startsWith("/zh");
  const lang: "zh" | "en" = zh ? "zh" : "en";
  const [codePicked, setCodePicked] = useState(false);
  const [copied, setCopied] = useState(false);
  const entry = demos[`templates-${slug}-demo`];
  const copy = TEMPLATE_COPY[slug];
  const picked = searchParams.get("category");
  const category =
    picked && TEMPLATE_CATEGORIES.some((item) => item.value === picked) ? picked : "all";
  const backHref = `${toSchemeHref(pathname, `/${zh ? "zh" : "en"}/docs/templates`)}${category === "all" ? "" : `?category=${category}`}`;

  if (!entry || !copy) return null;

  const Demo = getLazyDemo(entry.load);
  const pullCommand = `npx litefy add templates/${slug}`;
  const copyPull = async () => {
    if (await copyText(pullCommand)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="flex w-full flex-col gap-4">
      <Link
        to={backHref}
        className="w-fit text-sm no-underline hover:underline"
      >
        {LABELS[zh ? "zh" : "en"].back}
      </Link>

      <div className="flex flex-col gap-1">
        <h1 className="m-0 text-h2 font-strong">{copy.title[lang]}</h1>
        <p className="m-0 text-sm font-field">{copy.desc[lang]}</p>
        <div className="flex items-center gap-2">
          <code className="min-w-0 truncate whitespace-nowrap rounded-md border border-border bg-muted px-3 py-1.5 font-mono text-sm text-muted-foreground">
            {pullCommand}
          </code>
          <Button
            data-variant="text"
            onClick={copyPull}
            aria-label={LABELS[zh ? "zh" : "en"].copyCommand}
            icon={
              copied ? (
                <Check className="size-4 text-success-independent" aria-hidden />
              ) : (
                <Copy className="size-4" aria-hidden />
              )
            }
          />
        </div>
      </div>

      <Tabs
        {...labelsOf("tabsScroll", zh ? "zh" : "en")}
        className="flex-col-reverse"
        panelClassName="min-h-0 overflow-hidden"
        defaultValue="preview"
        unmountOnHide={false}
        onValueChange={(value) => {
          if (value === "code") setCodePicked(true);
        }}
        options={[
          {
            label: LABELS[zh ? "zh" : "en"].preview,
            value: "preview",
            content: (
              <div className="flex justify-center bg-background">
                <Suspense fallback={<GallerySkeleton />}>
                  <DemoFitBox fit="auto">
                    <LazyDemo Demo={Demo} />
                  </DemoFitBox>
                </Suspense>
              </div>
            ),
          },
          {
            label: LABELS[zh ? "zh" : "en"].viewCode,
            value: "code",
            content: codePicked ? (
              <DemoCode load={entry.loadCode} hint={LABELS[zh ? "zh" : "en"].loading} />
            ) : null,
          },
        ]}
      />
    </div>
  );
}
