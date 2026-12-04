"use client";

const FEATURES = [
  {
    id: "layouts",
    title: "Layout templates",
    body: "Page structures live in a catalog — pick one, fill it with content, ship the page.",
  },
  {
    id: "schemes",
    title: "Style schemes",
    body: "Four published schemes read the same tokens, so any layout works on any look.",
  },
  {
    id: "templates",
    title: "Scene templates",
    body: "Full pages like this one show the composition before you write a line.",
  },
  {
    id: "cli",
    title: "CLI install",
    body: "Everything is source-distributed; add what you need and keep the code.",
  },
];

const STATS = [
  { id: "slots", value: "6", label: "Content zones per layout" },
  { id: "columns", value: "12", label: "Grid columns on wide screens" },
  { id: "schemes", value: "4", label: "Style schemes supported" },
];

const cellClasses =
  "flex flex-col rounded-lg bg-background text-foreground border-frame border-border shadow-block p-6";

export default function Demo() {
  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-8">
        <header className="flex flex-col gap-2">
          <p className="m-0 text-sm font-strong tracking-label case-label">Changelog</p>
          <h2 className="m-0 text-h3 font-strong">Everything we shipped this quarter</h2>
        </header>

        <div className="grid w-full min-w-0 grid-cols-12 gap-4">
          <section className="col-span-12 md:col-span-8">
            <div className={cellClasses}>
              <h3 className="m-0 text-xl font-strong">Layout templates land in the UI kit</h3>
              <p className="m-0 leading-body">
                Page structure is now an asset, not an improvisation. Each layout fixes
                its own grid, zones and rhythm; you bring the content and pick a style
                scheme for the colors.
              </p>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-sm leading-body">
                <li>· Named content zones, no free-form nesting</li>
                <li>· Columns decided once, in the template</li>
                <li>· Cards read scheme tokens, never literal colors</li>
              </ul>
            </div>
          </section>

          <aside className="col-span-12 md:col-span-4">
            <div className={cellClasses}>
              <p className="m-0 font-strong">Why reviewed pages</p>
              <p className="m-0 text-sm leading-body">
                Free-form grids are where AI-generated pages fall apart. A catalog of
                reviewed pages keeps every new page coherent — the structure is written
                once and reused everywhere.
              </p>
            </div>
          </aside>

          <section className="col-span-12 grid grid-cols-1 gap-4 md:grid-cols-12">
            {FEATURES.map((cell) => (
              <div key={cell.id} className={cellClasses + " md:col-span-3"}>
                <p className="m-0 font-strong">{cell.title}</p>
                <p className="m-0 text-sm leading-body">{cell.body}</p>
              </div>
            ))}
          </section>

          <section className="col-span-12 grid grid-cols-1 gap-4 md:grid-cols-3">
            {STATS.map((cell) => (
              <div key={cell.id} className="flex flex-col gap-1">
                <p className="m-0 text-2xl">{cell.value}</p>
                <p className="m-0 text-sm text-foreground/70">{cell.label}</p>
              </div>
            ))}
          </section>

          <footer className="col-span-12">
            <p className="m-0 text-sm leading-body">
              Built from a reviewed layout — structure ships once, content fills in.
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
