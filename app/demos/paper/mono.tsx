"use client";

import * as React from "react";
import { Button } from "@/ui/skins";
import { printSheet } from "./print-sheet";

export default function Demo() {
  const sheet = React.useRef<HTMLDivElement>(null);

  return (
    <div className="flex w-full justify-center py-2">
      <div ref={sheet} className="paper-a5-landscape paper-mono border-2 border-dashed">
        <div className="typography flex flex-col gap-1">
          <h4>Invoice #2048</h4>
          <p>
            A5 landscape with paper-mono stacked on top — the primary fill,
            chips and the chart palette all flatten to white paper with black
            ink, never gray. Interactive controls keep their live look on
            screen and flatten only in print.
          </p>
        </div>
        <div className="card mt-4 bg-primary p-4 text-primary-fg">
          <p className="font-strong">Pro plan — ¥128 / month</p>
          <p className="text-sm">Scheme fills paint this block in color; mono answers the sheet pair.</p>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <span className="chip bg-primary text-primary-fg">Paid</span>
          <span className="chip bg-muted text-muted-fg">Refund pending</span>
          <svg aria-hidden="true" className="h-8 w-32" viewBox="0 0 120 32">
            <path
              d="M2 26 L22 20 L42 24 L62 10 L82 14 L102 6 L118 10"
              fill="none"
              stroke="#ec4899"
              strokeWidth="2"
            />
            <circle cx="118" cy="10" r="3" fill="#22d3ee" />
          </svg>
        </div>
        <Button
          className="mt-6 pointer-coarse:hidden print:hidden"
          data-variant="outline"
          onClick={() => printSheet(sheet.current)}
        >
          Print
        </Button>
      </div>
    </div>
  );
}
