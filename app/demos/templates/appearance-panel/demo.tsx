"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { applyAttr, loadStored } from "@/lib/ramp-attrs";
import { ColorSwatch, SegmentGroup } from "@/ui/skins";
import { useMotionPreference, type MotionMode } from "@/ui/utils";
import { useTheme, type ThemeMode } from "@/ui/utils";

const THEME_OPTIONS: { value: ThemeMode; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const MOTION_OPTIONS: { value: MotionMode; label: string }[] = [
  { value: "system", label: "System" },
  { value: "reduce", label: "Reduced" },
  { value: "full", label: "Full" },
];

interface PaletteRowConfig {
  storageKey: string;
  attr: string;
  label: string;
  dotVar: string;
  options: { name: string; label: string; swatch?: string }[];
}

const PALETTE_ROWS: PaletteRowConfig[] = [
  {
    storageKey: "brand-storage",
    attr: "data-brand",
    label: "Brand color",
    dotVar: "--primary",
    options: [
      { name: "default", label: "Default" },
      { name: "amber", label: "Amber", swatch: "oklch(76.9% 0.188 70.08)" },
      { name: "cyan", label: "Cyan", swatch: "oklch(71.5% 0.143 215.221)" },
      { name: "emerald", label: "Emerald", swatch: "oklch(69.6% 0.17 162.48)" },
      { name: "fuchsia", label: "Fuchsia", swatch: "oklch(66.7% 0.295 322.15)" },
      { name: "indigo", label: "Indigo", swatch: "oklch(58.5% 0.233 277.117)" },
      { name: "lime", label: "Lime", swatch: "oklch(76.8% 0.233 130.85)" },
      { name: "orange", label: "Orange", swatch: "oklch(70.5% 0.213 47.604)" },
      { name: "pink", label: "Pink", swatch: "oklch(65.6% 0.241 354.308)" },
      { name: "purple", label: "Purple", swatch: "oklch(62.7% 0.265 303.9)" },
      { name: "rose", label: "Rose", swatch: "oklch(64.5% 0.246 16.439)" },
      { name: "sky", label: "Sky", swatch: "oklch(68.5% 0.169 237.323)" },
      { name: "teal", label: "Teal", swatch: "oklch(70.4% 0.14 182.503)" },
      { name: "violet", label: "Violet", swatch: "oklch(60.6% 0.25 292.717)" },
    ],
  },
  {
    storageKey: "muted-storage",
    attr: "data-muted",
    label: "Muted palette",
    dotVar: "--muted",
    options: [
      { name: "default", label: "Default" },
      { name: "gray", label: "Gray", swatch: "oklch(55.1% 0.027 264.364)" },
      { name: "mauve", label: "Mauve", swatch: "oklch(55% 0.02 325.68)" },
      { name: "mist", label: "Mist", swatch: "oklch(55% 0.015 219.6)" },
      { name: "olive", label: "Olive", swatch: "oklch(55% 0.02 106.6)" },
      { name: "slate", label: "Slate", swatch: "oklch(55.4% 0.046 257.417)" },
      { name: "stone", label: "Stone", swatch: "oklch(55.3% 0.013 58.071)" },
      { name: "taupe", label: "Taupe", swatch: "oklch(55% 0.015 39.5)" },
      { name: "zinc", label: "Zinc", swatch: "oklch(55.2% 0.016 285.938)" },
    ],
  },
];

function useRamp(storageKey: string, attr: string): [string, (value: string) => void] {
  const [value, setValue] = useState("");
  const valueRef = useRef("");
  useEffect(() => {
    const stored = loadStored(storageKey);
    if (valueRef.current !== stored) {
      valueRef.current = stored;
      setValue(stored);
    }
    applyAttr(attr, stored);
  }, [storageKey, attr]);
  const update = (next: string) => {
    valueRef.current = next;
    setValue(next);
    localStorage.setItem(storageKey, JSON.stringify(next));
    applyAttr(attr, next);
  };
  return [value, update];
}

function SwatchRow({ config }: { config: PaletteRowConfig }) {
  const [active, setActive] = useRamp(config.storageKey, config.attr);
  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-medium text-inherit">{config.label}</span>
      <ColorSwatch
        aria-label={config.label}
        options={config.options.map((option) => ({
          value: option.name,
          label: option.label,
          color: option.swatch ?? config.dotVar,
          attrs: option.name === "default" ? { [config.attr]: "default" } : undefined,
        }))}
        value={active === "" ? "default" : active}
        onValueChange={(value) => setActive(value === "default" ? "" : value)}
      />
    </div>
  );
}

function Section({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="m-0 text-sm control-label">{label}</h3>
      {children}
    </section>
  );
}

export default function Demo() {
  const { theme, setTheme } = useTheme();
  const motion = useMotionPreference();

  return (
    <div className="flex min-h-[36rem] w-full flex-col bg-background">
      <header className="relative flex h-14 w-full items-center justify-between bg-muted px-4 text-muted-foreground">
        <p className="m-0 text-sm font-strong">Acme workspace</p>
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-full bg-background text-foreground border-frame border-border text-sm"
        >
          AZ
        </span>
        <section className="absolute right-4 top-full z-10 mt-2 flex w-96 max-w-[calc(100vw_-_2rem)] flex-col gap-4 rounded-md border-frame border-border bg-background p-4 text-foreground shadow-elevated">
          <Section label="Appearance">
            <SegmentGroup
              aria-label="Appearance"
              className="w-full"
              value={theme}
              onValueChange={(value) => setTheme(value as ThemeMode)}
              options={THEME_OPTIONS}
            />
          </Section>
          <Section label="Motion">
            <SegmentGroup
              aria-label="Motion"
              className="w-full"
              value={motion.mode}
              onValueChange={(value) => motion.setMode(value as MotionMode)}
              options={MOTION_OPTIONS}
            />
          </Section>
          <Section label="Palette">
            <div className="flex flex-col gap-3">
              {PALETTE_ROWS.map((config) => (
                <SwatchRow key={config.storageKey} config={config} />
              ))}
            </div>
          </Section>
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
