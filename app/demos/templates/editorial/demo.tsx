"use client";

export default function Demo() {
  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-6 py-8">
        <header className="grid grid-cols-12 gap-4 items-end">
          <div className="col-span-12 flex flex-col gap-3 md:col-span-8">
            <p className="m-0 text-sm font-strong tracking-label case-label">
              Vol. 04 — Craft
            </p>
            <h2 className="m-0 font-serif text-5xl leading-tight">
              The quiet authority of asymmetric pages
            </h2>
          </div>
          <div className="col-span-12 flex flex-col gap-2 md:col-span-4">
            <p className="m-0 text-sm font-field">Issue 04 · Winter 2026</p>
            <p className="m-0 text-sm leading-body">
              A quarterly letter on layout, rhythm and the decisions nobody notices.
            </p>
          </div>
        </header>

        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3 md:columns-2 md:gap-8">
            <p className="m-0 leading-body">
              Symmetry is the easiest promise a layout can make and the hardest one to
              keep. Equal columns read as calm for a moment, then as silence — nothing
              leads, so nothing follows. Magazine pages learned this long before the
              web did: the grid is strict, and every interesting page breaks it once,
              on purpose.
            </p>
            <p className="m-0 leading-body">
              Asymmetry is not imbalance. The wide column carries the argument, the
              narrow one carries the apparatus — dates, notes, margins of thought.
              Weight moves where attention should go, and the reader never has to ask
              which part is the story.
            </p>
            <p className="m-0 leading-body">
              The same rule scales down to a component library. Tokens keep the voice
              consistent; the grid keeps the body legible; and one deliberate
              displacement — a headline allowed to run long, a margin allowed to
              breathe — turns compliance into character.
            </p>
          </div>

          <p className="m-0 max-w-[36em] font-serif text-2xl leading-snug">
            “A page is finished when the grid disappears and only the rhythm is left.”
          </p>

          <div className="flex flex-col gap-3 md:columns-2 md:gap-8">
            <p className="m-0 leading-body">
              This page keeps its own rules. A serif headline runs wide across eight
              columns; the issue line holds four and sits flush with the
              headline&apos;s
              baseline. The body flows in two measured columns, the pull quote stands
              alone with nothing beside it, and the white space between sections is
              twice the space within them.
            </p>
            <p className="m-0 leading-body">
              Nothing here is decoration. Every offset is a decision about what leads,
              and every gap is a decision about what waits.
            </p>
          </div>
        </div>

        <footer className="flex items-center justify-between">
          <p className="m-0 text-sm font-field">By the layout desk</p>
          <p className="m-0 text-sm font-field">12 min read</p>
        </footer>
      </div>
    </div>
  );
}
