"use client";

import { Ellipsis } from "@/ui/skins";

const summary =
  "Walked through the updated dashboard wireframes with the design team; the empty states and the bulk action row need one more iteration before implementation starts next week.";

const longSummary =
  "Walked through the updated dashboard wireframes with the design team; the empty states and the bulk action row need one more iteration before implementation starts next week, and we still have to confirm the responsive breakpoints, the keyboard order for the filter bar, and the loading copy for remote tables with the platform team.";

export default function Demo() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-y-4 text-sm leading-5">
      <p className="w-full min-w-0">
        <Ellipsis>{summary}</Ellipsis>
      </p>
      <p className="w-full min-w-0">
        <Ellipsis mode="inline">{longSummary}</Ellipsis>
      </p>
    </div>
  );
}