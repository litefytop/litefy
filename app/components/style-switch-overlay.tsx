"use client";

import { Loader2 } from "@/components/icons";
import { useSpin } from "@/ui";

const LABELS = {
  zh: "皮肤正在加载…",
  en: "Loading skin…",
} as const;

export function StyleSwitchOverlay({ lang, visible }: { lang: "zh" | "en"; visible: boolean }) {
  const spinRef = useSpin<SVGSVGElement>(visible);
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-100 flex items-center justify-center bg-muted text-muted-foreground"
    >
      <div className="flex items-center gap-3 text-sm leading-5 font-field">
        <Loader2 ref={spinRef} className="size-5 shrink-0" aria-hidden />
        <span>{LABELS[lang]}</span>
      </div>
    </div>
  );
}
