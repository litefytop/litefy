"use client";

import { useState, type ReactNode } from "react";
import { Button, ListBox, SegmentGroup } from "@/ui/skins";
import { STYLE_TEMPLATES } from "@/lib/style-templates";
import { useMotionPreference, useTheme } from "@/ui/utils";
import type { MotionMode, ThemeMode } from "@/ui/utils";

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "system", label: "Auto" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const MOTION_OPTIONS: { value: MotionMode; label: string }[] = [
  { value: "system", label: "Auto" },
  { value: "full", label: "On" },
  { value: "reduce", label: "Off" },
];

function Swatch({ template }: { template: (typeof STYLE_TEMPLATES)[number] }) {
  const { primary, accent, background, muted } = template.identity;
  const cells: Array<[string, string]> = [
    ["primary", primary],
    ["accent", accent],
    ["background", background],
    ["muted", muted],
  ];
  return (
    <span aria-hidden="true" className="flex shrink-0 items-center gap-1">
      {cells.map(([slot, color]) => (
        <span key={slot} className="size-4 border-hair border-border" style={{ backgroundColor: color }} />
      ))}
    </span>
  );
}

function Row({ label, icon, children }: { label: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-1">
      <span className="flex shrink-0 items-center gap-1 text-label control-label text-foreground">
        {icon}
        {label}
      </span>
      {children}
    </div>
  );
}

export default function Demo() {
  const { theme, setTheme } = useTheme();
  const motion = useMotionPreference();
  const [current, setCurrent] = useState(STYLE_TEMPLATES[0].slug);
  const [highlight, setHighlight] = useState<number | null>(0);

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <header className="relative flex h-14 w-full items-center justify-between bg-muted px-4 text-muted-foreground">
        <p className="m-0 text-sm font-strong">Acme workspace</p>
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-pill border-frame border-border bg-background text-sm text-foreground"
        >
          AZ
        </span>
        <section className="absolute right-4 top-full z-10 mt-2 flex w-64 max-w-[calc(100vw_-_2rem)] flex-col gap-4 rounded-md border-frame border-border bg-background p-3 text-foreground shadow-elevated">
          <Row label="Theme">
            <SegmentGroup
              aria-label="Theme"
              className="min-w-0"
              value={theme}
              onValueChange={(value) => setTheme(value as ThemeMode)}
              options={THEME_OPTIONS}
            />
          </Row>

          <Row label="Motion">
            <SegmentGroup
              aria-label="Motion"
              className="min-w-0"
              value={motion.mode}
              onValueChange={(value) => motion.setMode(value as MotionMode)}
              options={MOTION_OPTIONS}
            />
          </Row>

          <section className="flex flex-col gap-2">
            <h3 className="m-0 text-label control-label">Styles</h3>
            <ListBox
              bare
              width="xl"
              items={STYLE_TEMPLATES}
              getKey={(template) => template.slug}
              highlightIndex={highlight}
              onHighlightChange={setHighlight}
              onSelect={(template) => setCurrent(template.slug)}
              className="max-h-56"
              renderItem={(template) => (
                <span className="flex w-full min-w-0 items-center gap-2">
                  <span className={template.slug === current ? "min-w-0 flex-1 truncate font-strong" : "min-w-0 flex-1 truncate"}>
                    {template.name.en}
                  </span>
                  <Swatch template={template} />
                </span>
              )}
            />
          </section>

          <Button data-variant="outline" className="w-full">
            Edit custom style
          </Button>
        </section>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="h-6 w-48 rounded-md bg-muted" />
        <div className="h-6 w-80 max-w-full rounded-md bg-muted" />
        <div className="h-6 w-64 rounded-md bg-muted" />
      </div>
    </div>
  );
}
