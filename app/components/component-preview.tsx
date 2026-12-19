"use client";

import { type ComponentType, Suspense, lazy, useState } from "react";
import { useParams } from "react-router";
import { siteDefaultLanguage } from "@/lib/i18n";
import { labelsOf } from "@/lib/shared";
import { LazyCodeStage } from "./docs-codeblock";
import { useSiteSkin } from "./site-skin";

const LABELS = {
  en: { viewCode: "View Code", preview: "Preview" },
  zh: { viewCode: "查看源码", preview: "展示" },
} as const;

export interface ComponentPreviewProps extends React.HTMLAttributes<HTMLDivElement> {
  name: string;
  className?: string;
  hideCode?: boolean;
  description?: string;
  codeLabel?: string;
  stage?: "inline" | "page";
}

const STAGE_CLASSES = {
  inline: "flex aspect-[4/3] w-full overflow-auto bg-background p-2 *:m-auto *:min-w-0",
  page: "flex w-full overflow-auto bg-background p-4 *:min-w-0 sm:p-6",
} as const;

type DemoLoader = () => Promise<ComponentType>;

const lazyDemos = new Map<DemoLoader, React.LazyExoticComponent<ComponentType>>();

export function getLazyDemo(load: DemoLoader) {
  let component = lazyDemos.get(load);
  if (!component) {
    component = lazy(async () => ({ default: await load() }));
    lazyDemos.set(load, component);
  }
  return component;
}

export function PreviewSkeleton() {
  return (
    <div
      className="flex flex-col items-center gap-2 w-full max-w-64"
    >
      <div className="block rounded-md bg-skeleton skeleton h-6 w-2/3" />
      <div className="block rounded-md bg-skeleton skeleton h-2 w-full" />
    </div>
  );
}

function LazyDemo({ Demo }: { Demo: ComponentType }) {
  return <Demo />;
}

export function ComponentPreview({
  name,
  className,
  hideCode = false,
  description,
  codeLabel,
  stage = "inline",
  ...props
}: ComponentPreviewProps) {
  const { Callout, Tabs, demos } = useSiteSkin();
  const params = useParams<{ lang?: string }>();
  const locale = params.lang || siteDefaultLanguage;
  const zh = locale === "zh";
  const [codePicked, setCodePicked] = useState(false);

  const defaultCodeLabel = LABELS[zh ? "zh" : "en"].viewCode;
  const displayLabel = codeLabel || defaultCodeLabel;

  const demo = demos[name];

  if (!demo) {
    return (
      <Callout
        role="alert"
        data-variant="destructive"
        className={["my-4", className].filter(Boolean).join(" ")}
      >
        Demo &quot;{name}&quot; not found. Make sure the demo is registered.
      </Callout>
    );
  }

  const stageNode = (
    <div className={STAGE_CLASSES[stage]}>
      <Suspense fallback={<PreviewSkeleton />}>
        <LazyDemo Demo={getLazyDemo(demo.load)} />
      </Suspense>
    </div>
  );

  return (
    <div
      className={["component-preview-container my-4 not-typography w-full @container", className].filter(Boolean).join(" ")}
      data-name={name}
      {...props}
    >
      {description && <p className="mb-2 text-sm text-foreground">{description}</p>}

      <figure className="relative w-full overflow-hidden rounded-xl border">
        {hideCode ? (
          stageNode
        ) : (
          <Tabs
            {...labelsOf("tabsScroll", zh ? "zh" : "en")}
            className="flex-col-reverse"
            panelClassName="min-h-0 overflow-hidden"
            classNames={{ scroller: "justify-center" }}
            defaultValue="preview"
            unmountOnHide={false}
            onValueChange={(value) => {
              if (value === "code") setCodePicked(true);
            }}
            options={[
              {
                label: LABELS[zh ? "zh" : "en"].preview,
                value: "preview",
                content: stageNode,
              },
              {
                label: displayLabel,
                value: "code",
                content: codePicked ? <LazyCodeStage load={demo.loadCode} /> : null,
              },
            ]}
          />
        )}
      </figure>
    </div>
  );
}
