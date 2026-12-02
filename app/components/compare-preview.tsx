"use client";

import { type ComponentType, Suspense, useEffect, useState } from "react";
import { useParams } from "react-router";
import { siteDefaultLanguage } from "@/lib/i18n";
import { tabsScrollLabels } from "@/lib/shared";
import { CodeStage } from "./docs-codeblock";
import { getLazyDemo, PreviewSkeleton } from "./component-preview";
import { useSiteSkin } from "./site-skin";

export interface ComparePreviewProps {
  /** [leftName, rightName] — 左格默认形态，右格目标形态 */
  names: [string, string];
  /** 两格角标文案；缺省为「默认 / 目标」（英文 Default / Variant） */
  labels?: [string, string];
  className?: string;
}

type DemoCodeLoader = () => Promise<string>;

function LazyDemo({ Demo }: { Demo: ComponentType }) {
  return <Demo />;
}

function CompareCode({
  loads,
  labels,
  hint,
}: {
  loads: [DemoCodeLoader, DemoCodeLoader];
  labels: [string, string];
  hint: string;
}) {
  const [codes, setCodes] = useState<string[] | null>(null);
  const [loadLeft, loadRight] = loads;

  useEffect(() => {
    let alive = true;
    Promise.all([loadLeft(), loadRight()]).then((all) => {
      if (alive) setCodes(all);
      return undefined;
    });
    return () => {
      alive = false;
    };
  }, [loadLeft, loadRight]);

  if (!codes) {
    return <div className="p-4 text-sm text-foreground">{hint}</div>;
  }
  return (
    <div className="flex flex-col">
      {labels.map((label, i) => (
        <div key={label}>
          <div className="border-b border-border px-4 py-2 text-xs/4 tracking-label text-foreground">{label}</div>
          <CodeStage code={codes[i]} lang="tsx" />
        </div>
      ))}
    </div>
  );
}

const PANE_STAGE =
  "relative flex min-h-64 w-full min-w-0 flex-1 overflow-auto bg-background p-2 *:m-auto *:min-w-0 md:min-h-0";

export function ComparePreview({ names, labels, className, ...props }: ComparePreviewProps) {
  const { Callout, Tabs, demos } = useSiteSkin();
  const params = useParams<{ lang?: string }>();
  const locale = params.lang || siteDefaultLanguage;
  const zh = locale === "zh";
  const [codePicked, setCodePicked] = useState(false);

  const [leftName, rightName] = names;
  const left = demos[leftName];
  const right = demos[rightName];
  const paneLabels: [string, string] = labels ?? (zh ? ["默认", "目标"] : ["Default", "Variant"]);

  if (!left || !right) {
    return (
      <Callout
        role="alert"
        data-variant="danger"
        className={["my-4", className].filter(Boolean).join(" ")}
      >
        Demo &quot;{!left ? leftName : rightName}&quot; not found. Make sure the demo is registered.
      </Callout>
    );
  }

  const stage = (
    <div className="flex w-full flex-col md:h-[round(up,calc(100cqw*9/16),1px)] md:min-h-0 md:flex-row">
      {paneLabels.map((label, i) => {
        const demo = i === 0 ? left : right;
        return (
          <div
            key={label}
            className={
              PANE_STAGE + (i === 1 ? " border-t border-border md:border-t-0 md:border-s" : "")
            }
          >
            <span className="pointer-events-none absolute start-2 top-2 z-10 rounded-sm bg-hover px-1.5 py-0.5 text-xs/none tracking-label text-foreground">
              {label}
            </span>
            <Suspense fallback={<PreviewSkeleton />}>
              <LazyDemo Demo={getLazyDemo(demo.load)} />
            </Suspense>
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      className={["component-preview-container my-4 not-typography w-full @container", className]
        .filter(Boolean)
        .join(" ")}
      data-name={names.join("+")}
      {...props}
    >
      <figure className="relative w-full overflow-hidden rounded-xl border">
        <Tabs
          {...tabsScrollLabels(zh)}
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
              label: zh ? "展示" : "Preview",
              value: "preview",
              content: stage,
            },
            {
              label: zh ? "查看源码" : "View Code",
              value: "code",
              content: codePicked ? (
                <CompareCode
                  loads={[left.loadCode, right.loadCode]}
                  labels={paneLabels}
                  hint={zh ? "加载中…" : "Loading…"}
                />
              ) : null,
            },
          ]}
        />
      </figure>
    </div>
  );
}
