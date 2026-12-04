"use client";

import { Button } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-6 px-6 py-8">
        <section className="flex w-full max-w-xl flex-col items-center gap-4 rounded-lg bg-background p-8 text-center text-foreground border-frame border-border shadow-block">
          <p className="m-0 text-sm font-strong tracking-label case-label">
            Announcement
          </p>
          <h2 className="m-0 text-3xl font-strong leading-tight">
            One block, one message
          </h2>
          <p className="m-0 leading-body">
            The stage stays empty so the block can speak — a single focal card for the
            one thing a page must say today.
          </p>
          <Button data-variant="primary">Reserve a seat</Button>
        </section>
        <p className="m-0 text-sm text-foreground/70">
          Everything else waits below the fold.
        </p>
      </div>
    </div>
  );
}
