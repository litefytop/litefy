"use client";

import * as React from "react";
import { getSnapshotCached, subscribeSnapshot } from "@/lib/style-derive";
import type { StyleTemplate } from "@/lib/style-templates";
import { useSiteSkin } from "./site-skin";

/* Identity read as four cells in a row — brand, accent, canvas, secondary
   surface — laid out after the style name instead of folded into one block
   (user-set 2026-12-06). Colours are literals only: a runtime `var()` would
   resolve to the lane the cells sit on, and every row would look the same. */
export function StyleSwatch({ template, className }: { template: StyleTemplate; className?: string }) {
  const { cn } = useSiteSkin();
  /* Read through the external store so the server keeps rendering the factory
     face (it has no storage) and hydration still matches; the live snapshot
     arrives right after mount. */
  const snapshot = React.useSyncExternalStore(subscribeSnapshot, getSnapshotCached, () => null);

  /* The custom slot shows the live snapshot's day shelf (identity literals are
     light-mode originals too); presets show their own fixed identity. */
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
