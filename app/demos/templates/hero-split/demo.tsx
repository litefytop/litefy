"use client";

import { Button } from "@/ui/skins";

export default function Demo() {
  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-8">
        <div className="grid grid-cols-12 items-center gap-4">
          <div className="col-span-12 flex flex-col gap-4 md:col-span-6">
            <p className="m-0 text-sm font-strong tracking-label case-label">
              New release
            </p>
            <h2 className="m-0 text-4xl font-strong leading-tight">
              Design tokens, installed as source
            </h2>
            <p className="m-0 leading-body">
              A component library without a black box: skins, skeletons and schemes are
              files on your disk, typed and readable, ready to change when you are.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button data-variant="primary">Get started</Button>
              <Button data-variant="outline">Read the docs</Button>
            </div>
            <p className="m-0 text-sm text-foreground/70">
              MIT licensed · 40+ components · zero runtime
            </p>
          </div>

          <div className="col-span-12 md:col-span-6">
            <img
              src="https://picsum.photos/seed/hero-split/960/720"
              alt=""
              className="aspect-[4/3] w-full rounded-lg border-frame border-border object-cover shadow-block"
            />
          </div>
        </div>

        <footer className="border-t-hair border-border pt-3">
          <p className="m-0 text-sm leading-body">
            The split stays 50 / 50 on wide screens and stacks text-first on narrow
            ones — the copy is the promise, the image is the proof.
          </p>
        </footer>
      </div>
    </div>
  );
}
