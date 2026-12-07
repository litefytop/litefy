"use client";

import * as React from "react";
import { FileCode } from "@/components/icons";
import { Dialog } from "@/ui/skins";
import { copyText } from "@/lib/clipboard";
import { styleCssFor } from "@/lib/style-export";
import { findStyleTemplate } from "@/lib/style-templates";
import { useSiteSkin } from "./site-skin";

const LABELS = {
  en: {
    view: "View this style's CSS",
    title: "This style's CSS",
    close: "Close",
    loading: "Loading CSS…",
    copy: "Copy CSS",
    copied: "CSS copied",
    export: "Export .css",
  },
  zh: {
    view: "查看本风格 CSS",
    title: "本风格 CSS",
    close: "关闭",
    loading: "正在载入 CSS……",
    copy: "复制 CSS",
    copied: "已复制 CSS",
    export: "导出 .css",
  },
} as const;

function downloadCss(filename: string, css: string) {
  const url = URL.createObjectURL(new Blob([css], { type: "text/css" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

/* Preset showcases only: opens a dialog showing that lane's full stylesheet
   snapshot with copy / export actions; the CSS is pulled on demand. */
export function CopyStyleCss({ slug, lang }: { slug: string; lang: "zh" | "en" }) {
  const { Button } = useSiteSkin();
  const t = LABELS[lang] ?? LABELS.en;
  const [open, setOpen] = React.useState(false);
  const [css, setCss] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);
  const template = findStyleTemplate(slug);

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  React.useEffect(() => {
    if (!open || css !== null || !template) return;
    let cancelled = false;
    void styleCssFor(template, lang).then((text) => {
      if (!cancelled) setCss(text);
      return text;
    });
    return () => {
      cancelled = true;
    };
  }, [open, css, template, lang]);

  if (!template) return null;

  return (
    <>
      <Button
        type="button"
        data-variant="outline"
        aria-label={t.view}
        title={t.view}
        className="shrink-0"
        icon={<FileCode className="size-4" aria-hidden />}
        onClick={() => setOpen(true)}
      />
      <Dialog
        open={open}
        onOpenChange={setOpen}
        aria-label={t.title}
        title={t.title}
        close="icon"
        closeLabel={t.close}
        classNames={{ content: "max-w-[min(32rem,calc(100%_-_--spacing(8)))]" }}
      >
        <div className="flex flex-col gap-3">
          <pre className="max-h-[60vh] overflow-y-auto border border-border bg-muted p-3 font-mono text-xs leading-body text-muted-foreground">
            {css ?? t.loading}
          </pre>
          <div className="flex items-center justify-end gap-2">
            <Button
              type="button"
              data-variant="outline"
              disabled={!css}
              onClick={() => css && downloadCss(`${slug}.css`, css)}
            >
              {t.export}
            </Button>
            <Button
              type="button"
              data-variant="primary"
              disabled={!css}
              onClick={() => {
                if (!css) return;
                void copyText(css).then((ok) => {
                  if (!ok) return false;
                  setCopied(true);
                  window.clearTimeout(timer.current);
                  timer.current = window.setTimeout(() => setCopied(false), 2000);
                  return true;
                });
              }}
            >
              {copied ? t.copied : t.copy}
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}
