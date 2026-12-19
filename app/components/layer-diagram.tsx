"use client";

import { useLocation } from "react-router";
import { Folder } from "@/components/icons";
import { stripSchemePrefix } from "@/lib/style-templates";

const LABELS = {
  en: {
    badge: "Source in your repo",
    rows: [
      { path: "components/", role: "Skeleton", note: "Structure, a11y, keyboard" },
      { path: "skins/", role: "Skin", note: "Class strings only" },
      { path: "schemes/", role: "Scheme", note: "Tokens for colour, radius, spacing" },
    ],
    style: "Scheme stylesheet entry",
  },
  zh: {
    badge: "源码在你的仓库",
    rows: [
      { path: "components/", role: "骨架", note: "结构 · 无障碍 · 键盘交互" },
      { path: "skins/", role: "皮肤", note: "只组装类串" },
      { path: "schemes/", role: "方案", note: "令牌回答颜色 · 圆角 · 间距" },
    ],
    style: "方案样式入口",
  },
} as const;

export function LayerDiagram() {
  const { pathname } = useLocation();
  const t = LABELS[stripSchemePrefix(pathname).startsWith("/zh") ? "zh" : "en"];

  return (
    <div className="not-typography flex flex-col gap-3 rounded-xl border border-border bg-background p-4 text-foreground">
      <div className="flex items-center justify-between gap-2 border-b border-border pb-3">
        <span className="flex items-center gap-2 font-mono text-xs">
          <Folder className="size-3.5" aria-hidden />
          src/ui/litefy
        </span>
        <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-muted-fg">{t.badge}</span>
      </div>
      <div className="flex flex-col gap-2">
        {t.rows.map((row) => (
          <div
            key={row.path}
            className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2.5 text-card-fg"
          >
            <span className="flex min-w-0 flex-col gap-0.5">
              <span className="font-mono text-xs font-semibold">{row.path}</span>
              <span className="text-xs typo-secondary">{row.note}</span>
            </span>
            <span className="shrink-0 rounded-md bg-muted px-2 py-0.5 text-xs font-medium text-muted-fg">
              {row.role}
            </span>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 rounded-lg bg-muted px-3 py-2 text-muted-fg">
        <span className="font-mono text-xs">styles/index.css</span>
        <span className="text-xs">{t.style}</span>
      </div>
    </div>
  );
}