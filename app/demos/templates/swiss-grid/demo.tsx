"use client";

const SPECS = [
  { no: "01", value: "44px", label: "Control height on every device" },
  { no: "02", value: "4px", label: "Base spacing step, one scale for all" },
  { no: "03", value: "12", label: "Grid columns on wide screens" },
  { no: "04", value: "24px", label: "Shadow footprint ceiling, all schemes" },
  { no: "05", value: "4.5:1", label: "Contrast floor for every text pair" },
  { no: "06", value: "24", label: "Color tokens per scheme, no more" },
];

export default function Demo() {
  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-6 py-8">
        <header className="flex items-baseline justify-between">
          <h2 className="m-0 text-h3 font-strong">Measurement sheet</h2>
          <p className="m-0 font-mono text-sm">SPEC-2026-04</p>
        </header>

        <section className="rounded-lg bg-primary p-6 text-primary-foreground">
          <p className="m-0 text-sm tracking-label case-label">Design system</p>
          <h3 className="m-0 mt-2 text-2xl font-strong">
            Numbers first, aesthetics follow
          </h3>
          <p className="m-0 mt-3 max-w-[40em] leading-body">
            Every value below is measured, not estimated — the same figures the layout,
            the tokens and the accessibility gates are checked against.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2">
          {SPECS.map((spec) => (
            <div
              key={spec.no}
              className="flex flex-col gap-1 border-t-hair border-border pt-3"
            >
              <p className="m-0 font-mono text-xs">{spec.no}</p>
              <p className="m-0 font-mono text-3xl">{spec.value}</p>
              <p className="m-0 text-sm leading-body">{spec.label}</p>
            </div>
          ))}
        </section>

        <footer className="border-t-hair border-border pt-3">
          <p className="m-0 font-mono text-sm">
            REV 03 · AUDITED · ALL FIGURES MEASURED IN REPO
          </p>
        </footer>
      </div>
    </div>
  );
}
