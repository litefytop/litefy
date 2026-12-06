"use client";

import * as React from "react";
import { Copy, FileCode } from "@/components/icons";
import { copyText } from "@/lib/clipboard";
import { styleCssFor } from "@/lib/style-export";
import { findStyleTemplate } from "@/lib/style-templates";
import { useSiteSkin } from "./site-skin";

const LABELS = {
  en: { copy: "Copy this style's CSS", copied: "CSS copied" },
  zh: { copy: "复制此风格 CSS", copied: "已复制 CSS" },
} as const;

/* Preset showcases only: copies that lane's full stylesheet snapshot. */
export function CopyStyleCss({ slug, lang }: { slug: string; lang: "zh" | "en" }) {
  const { Button } = useSiteSkin();
  const t = LABELS[lang] ?? LABELS.en;
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<number | undefined>(undefined);
  const template = findStyleTemplate(slug);

  React.useEffect(() => () => window.clearTimeout(timer.current), []);

  if (!template) return null;

  return (
    <Button
      type="button"
      data-variant="outline"
      aria-label={t.copy}
      title={t.copy}
      onClick={() => {
        void styleCssFor(template, lang)
          .then((css) => copyText(css))
          .then((ok) => {
            if (!ok) return false;
            setCopied(true);
            window.clearTimeout(timer.current);
            timer.current = window.setTimeout(() => setCopied(false), 2000);
            return true;
          });
      }}
    >
      {copied ? <Copy className="size-4" aria-hidden /> : <FileCode className="size-4" aria-hidden />}
      <span className="hidden md:inline">{copied ? t.copied : t.copy}</span>
    </Button>
  );
}
