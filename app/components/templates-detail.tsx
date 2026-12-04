"use client";

import React, { Suspense, lazy, useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { stripSchemePrefix } from "@/lib/style-templates";
import { copyText } from "@/lib/clipboard";
import { tabsScrollLabels } from "@/lib/shared";
import { TEMPLATE_COPY } from "@/lib/templates";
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

export function TemplatesDetail({ slug }: { slug: string }) {
  const { demos, Tabs, Button } = useSiteSkin();
  const zh = stripSchemePrefix(useLocation().pathname).startsWith("/zh");
  const [codePicked, setCodePicked] = useState(false);
  const [copied, setCopied] = useState(false);
  const entry = demos[`templates-${slug}-demo`];
  const copy = TEMPLATE_COPY[slug];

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
        to={`/${zh ? "zh" : "en"}/docs/templates`}
        className="w-fit text-sm no-underline hover:underline"
      >
        {zh ? "← 返回模板" : "← All templates"}
      </Link>

      <div className="flex flex-col gap-1">
        <h1 className="m-0 text-h2 font-strong">{zh ? copy.title.zh : copy.title.en}</h1>
        <p className="m-0 text-sm font-field">{zh ? copy.desc.zh : copy.desc.en}</p>
        <div className="flex items-center gap-2">
          <code className="min-w-0 truncate whitespace-nowrap rounded-md border border-border bg-muted px-3 py-1.5 font-mono text-sm text-muted-foreground">
            {pullCommand}
          </code>
          <Button
            data-variant="text"
            onClick={copyPull}
            aria-label={zh ? "复制命令" : "Copy command"}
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
        {...tabsScrollLabels(zh)}
        className="flex-col-reverse"
        panelClassName="min-h-0 overflow-hidden"
        defaultValue="preview"
        unmountOnHide={false}
        onValueChange={(value) => {
          if (value === "code") setCodePicked(true);
        }}
        options={[
          {
            label: zh ? "预览" : "Preview",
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
            label: zh ? "查看源码" : "View Code",
            value: "code",
            content: codePicked ? (
              <DemoCode load={entry.loadCode} hint={zh ? "加载中…" : "Loading…"} />
            ) : null,
          },
        ]}
      />
    </div>
  );
}
