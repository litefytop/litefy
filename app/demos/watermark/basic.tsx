"use client";

import { Watermark } from "@/ui/skins";

export default function Demo() {
  return (
    <Watermark className="max-w-[28rem]" text="litefy">
      <div className="card bg-card text-card-foreground max-w-96 flex flex-col gap-4 p-6">
        <h3>Quarterly Report</h3>
        <p>
          A tiled text watermark is drawn over the content and follows the
          container size automatically.
        </p>
      </div>
    </Watermark>
  );
}
