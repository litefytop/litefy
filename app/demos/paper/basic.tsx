"use client";

import * as React from "react";
import { Button } from "@/ui/skins";
import { printSheet } from "./print-sheet";

export default function Demo() {
  const slip = React.useRef<HTMLDivElement>(null);

  return (
    <div className="flex w-full justify-center py-2">
      <div ref={slip} className="paper-a5-landscape border-2 border-dashed">
        <div className="typography flex flex-col gap-1">
          <h4>Lab report #7781</h4>
          <p>
            A5 landscape is 210mm × 148mm — half of an A4 sheet, printed as one
            slip.
          </p>
        </div>
        <Button
          className="mt-6 pointer-coarse:hidden print:hidden"
          data-variant="outline"
          onClick={() => printSheet(slip.current)}
        >
          Print
        </Button>
      </div>
    </div>
  );
}
