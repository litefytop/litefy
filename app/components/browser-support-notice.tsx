"use client";

import * as React from "react";
import { stripSchemePrefix } from "@/lib/style-templates";

export function detectMissingFeatures(): string[] {
  if (typeof window === "undefined") return [];
  if (new URLSearchParams(window.location.search).has("force-unsupported")) {
    return ["Popover API"];
  }
  const missing: string[] = [];
  if (!("popover" in HTMLElement.prototype)) missing.push("Popover API");
  return missing;
}

const featureReasons: Record<string, { en: string; zh: string }> = {
  "Popover API": {
    en: "Popover API — floating panels (menus, selects, pickers)",
    zh: "Popover API —— 弹出面板(菜单、下拉、拾取器)",
  },
};

const LABELS = {
  en: {
    unsupported: "Browser not supported",
    cannotView: "This browser can't view this site",
    missingFeatures: "The demos on this site rely on the following modern browser features, which are missing here. Rendering has been stopped:",
    suggestion: "Please visit with the latest Chrome, Edge, Firefox, or Safari.",
  },
  zh: {
    unsupported: "浏览器不支持",
    cannotView: "当前浏览器无法查看本站",
    missingFeatures: "本站的组件演示依赖以下现代浏览器特性，当前浏览器缺少它们，页面已停止渲染：",
    suggestion: "请使用最新版的 Chrome、Edge、Firefox 或 Safari 访问。",
  },
} as const;

function UnsupportedScreen({ missing }: { missing: string[] }) {
  const zh = stripSchemePrefix(window.location.pathname).startsWith("/zh");
  return (
    <main
      className="flex flex-col items-center justify-center px-4 md:px-6 lg:px-8 py-12 md:py-16 lg:py-20 min-h-screen bg-background text-foreground"
    >
      <div className="flex flex-col items-center gap-4 w-full max-w-112 text-center">
        <span className="m-0 scroll-mt-20 text-foreground text-xs font-medium tracking-widest uppercase">
          {LABELS[zh ? "zh" : "en"].unsupported}
        </span>
        <h1 className="text-3xl font-bold">
          {LABELS[zh ? "zh" : "en"].cannotView}
        </h1>
        <p className="text-sm text-foreground">
          {LABELS[zh ? "zh" : "en"].missingFeatures}
        </p>
        <ul
          className="flex flex-col gap-2 p-4 w-full rounded-lg border text-left text-sm"
        >
          {missing.map((feature) => (
            <li key={feature}>
              {featureReasons[feature]?.[zh ? "zh" : "en"] ?? feature}
            </li>
          ))}
        </ul>
        <p className="text-sm text-foreground">
          {LABELS[zh ? "zh" : "en"].suggestion}
        </p>
      </div>
    </main>
  );
}

export function BrowserSupportGate({ children }: { children: React.ReactNode }) {
  const [missing] = React.useState(() =>
    typeof window === "undefined" ? [] : detectMissingFeatures(),
  );

  if (typeof window !== "undefined" && missing.length > 0) {
    return <UnsupportedScreen missing={missing} />;
  }
  return children;
}
