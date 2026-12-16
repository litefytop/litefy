"use client";

import * as React from "react";
import { getSnapshotCached, subscribeSnapshot } from "@/lib/style-derive";
import type { StyleTemplate } from "@/lib/style-templates";
import { useSiteSkin } from "./site-skin";

export function StyleSwatch({ template, className }: { template: StyleTemplate; className?: string }) {
  const { cn } = useSiteSkin();
  const snapshot = React.useSyncExternalStore(subscribeSnapshot, getSnapshotCached, () => null);

  const colors = template.editable && snapshot ? snapshot.colors.light : template.identity;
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
