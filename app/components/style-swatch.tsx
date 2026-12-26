"use client";

import * as React from "react";
import { getSnapshotCached, subscribeSnapshot } from "@/lib/style-derive";
import type { StyleTemplate } from "@/lib/style-templates";
import { useTheme } from "../ui/utils/use-theme";
import { useSiteSkin } from "./site-skin";

export function StyleSwatch({ template, className }: { template: StyleTemplate; className?: string }) {
  const { cn } = useSiteSkin();
  const snapshot = React.useSyncExternalStore(subscribeSnapshot, getSnapshotCached, () => null);
  const { theme } = useTheme();
  const [systemDark, setSystemDark] = React.useState(false);

  React.useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => setSystemDark(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const dark = theme === "dark" || (theme === "system" && systemDark);
  const colors = template.editable && snapshot
    ? (dark ? snapshot.colors.dark ?? template.identity.dark : snapshot.colors.light)
    : template.identity[dark ? "dark" : "light"];
  const cells: Array<[string, string]> = [
    ["primary", colors.primary],
    ["accent", colors.accent],
    ["background", colors.background],
    ["muted", colors.muted],
  ];

  return (
    <span aria-hidden="true" className={cn("flex shrink-0 items-center gap-1", className)}>
      {cells.map(([slot, color]) => (
        <span
          key={slot}
          className="size-4 border-hair border-border"
          style={{ backgroundColor: color }}
        />
      ))}
    </span>
  );
}
