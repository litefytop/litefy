"use client";
import * as React from "react";

/* Live token read-out: the chips repaint whenever the resolved customisation
   changes — the theme class flips on `<html>`, or the override layer in `<head>`
   is rewritten (the editor writes there on every control change). */
const LIVE_TOKENS = ["--primary", "--background", "--success", "--info", "--warning", "--destructive"] as const;

const LIVE_LABELS = {
  en: { colors: "Colors" },
  zh: { colors: "颜色" },
} as const;

export function LiveSwatches({ lang }: { lang: "en" | "zh" }) {
  const t = LIVE_LABELS[lang] ?? LIVE_LABELS.en;
  const [dots, setDots] = React.useState<{ token: string; color: string }[]>([]);

  React.useEffect(() => {
    const read = () => {
      const cs = getComputedStyle(document.documentElement);
      setDots(LIVE_TOKENS.map((tk) => ({ token: tk, color: cs.getPropertyValue(tk).trim() })));
    };
    read();
    /* Two sources: the theme class on the root, and the stylesheet the override
       layer rewrites in place. */
    const mode = new MutationObserver(read);
    mode.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    const layer = new MutationObserver(read);
    layer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => {
      mode.disconnect();
      layer.disconnect();
    };
  }, []);

  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-medium text-inherit">{t.colors}</span>
      <div className="flex gap-1" aria-hidden="true">
        {dots.map(({ token, color }) => (
          <span
            key={token}
            className="size-4 rounded-pill border"
            style={color ? { backgroundColor: color } : undefined}
          />
        ))}
      </div>
    </div>
  );
}
