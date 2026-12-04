"use client";

const RELATED = [
  "Grid systems before component libraries",
  "Typography scales without media queries",
  "Why whitespace is a layout decision",
];

const cellClasses =
  "flex flex-col rounded-lg bg-background text-foreground border-frame border-border shadow-block p-6";

export default function Demo() {
  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-8">
        <header className="flex flex-col gap-2">
          <p className="m-0 text-sm font-strong tracking-label case-label">Field notes</p>
          <h2 className="m-0 text-h3 font-strong">Reading patterns shape page structure</h2>
          <p className="m-0 max-w-[40em] leading-body">
            A page built along the F-shaped scan — a full-width masthead, one long main
            column flowing down the left, and a quiet rail that walks beside it.
          </p>
        </header>

        <div className="grid w-full min-w-0 grid-cols-12 gap-4">
          <div className="col-span-12 flex flex-col gap-6 md:col-span-8">
            <section className="flex flex-col gap-3">
              <h3 className="m-0 font-strong">The F-shaped scan</h3>
              <p className="m-0 leading-body">
                Eye-tracking studies keep finding the same shape: readers sweep across
                the top of a page, make a shorter second sweep, then run straight down
                the left edge. Everything outside that path is skimmed or skipped.
              </p>
              <p className="m-0 leading-body">
                A page that respects the shape puts its masthead where the first sweep
                lands, its strongest sentence where the second one stops, and its body
                along the vertical stroke the eye already trusts.
              </p>
            </section>

            <section className="flex flex-col gap-3">
              <h3 className="m-0 font-strong">Columns earn their width</h3>
              <p className="m-0 leading-body">
                The main column carries the reading; the rail never competes with it. A
                companion column earns its width only by staying adjacent to the flow —
                a table of contents, related notes, nothing that restarts the story.
              </p>
              <blockquote className="m-0 rounded-md bg-muted p-4 leading-body text-muted-foreground">
                A layout is finished when the reader never has to decide where to look
                next.
              </blockquote>
            </section>

            <section className="flex flex-col gap-3">
              <h3 className="m-0 font-strong">What stays fixed</h3>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm leading-body">
                <li>· The masthead spans the full width — the first horizontal stroke</li>
                <li>· The main column holds the long flow — the vertical stroke</li>
                <li>· The rail is narrower and quieter than the body</li>
                <li>· Narrow screens stack the rail below the flow, never beside it</li>
              </ul>
            </section>
          </div>

          <aside className="col-span-12 flex flex-col gap-4 md:col-span-4">
            <div className={cellClasses}>
              <p className="m-0 font-strong">On this page</p>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm leading-body">
                <li>The F-shaped scan</li>
                <li>Columns earn their width</li>
                <li>What stays fixed</li>
              </ul>
            </div>
            <div className={cellClasses}>
              <p className="m-0 font-strong">Related reading</p>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm leading-body">
                {RELATED.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              {["layout", "reading", "structure"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border-frame border-border px-3 py-1 text-xs font-field"
                >
                  {tag}
                </span>
              ))}
            </div>
          </aside>

          <footer className="col-span-12">
            <p className="m-0 text-sm leading-body">
              Published Mar 2026 · an F-pattern reading template — masthead, main flow,
              quiet rail.
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
