"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  apply,
  CHART_ANCHOR,
  CUSTOM_STYLE_KEY,
  clear,
  DARK_SHELF,
  exportCss,
  FACTORY_SNAPSHOT,
  readSnapshot,
  writeSnapshot,
  type CustomStyleSnapshot,
  type ThemeMode,
} from "./engine";

export type ThemeTintColor = keyof CustomStyleSnapshot["colors"]["light"];

export interface ThemeTintApi {
  /* `null` means "nothing customised yet" — the scheme's factory face answers. */
  snapshot: CustomStyleSnapshot | null;
  setColor: (mode: ThemeMode, group: ThemeTintColor, value: string) => void;
  setRadius: (base: string) => void;
  setShadowSeries: (series: CustomStyleSnapshot["shadow"]["series"]) => void;
  setShadowColor: (mode: ThemeMode, value: string) => void;
  /* 图表锚定色按档落盘；只允许彩色（编辑器不给中性家族）。 */
  setChartColor: (mode: ThemeMode, value: string) => void;
  setFonts: (sans: string, mono: string) => void;
  reset: () => void;
  exportCss: () => string;
}

/* Headless: owns the snapshot, persists it (debounced) and keeps the override
   layer in step with it. The layer carries both shelves, so a light/dark flip
   needs no work here. No UI, no markup. */
export function useThemeTint(): ThemeTintApi {
  const [snapshot, setSnapshot] = useState<CustomStyleSnapshot | null>(() => readSnapshot());
  const snapshotRef = useRef<CustomStyleSnapshot | null>(snapshot);
  const timer = useRef<number | undefined>(undefined);
  const pending = useRef<CustomStyleSnapshot | null>(null);

  const paint = useCallback((next: CustomStyleSnapshot | null) => {
    if (next) apply(next);
    else clear();
  }, []);

  useEffect(() => {
    snapshotRef.current = snapshot;
    paint(snapshot);
  }, [snapshot, paint]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onStorage = (event: StorageEvent) => {
      if (event.key !== CUSTOM_STYLE_KEY) return;
      setSnapshot(readSnapshot());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  /* Leaving the editor mid-keystroke still keeps the last value. */
  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      if (timer.current !== undefined) writeSnapshot(pending.current);
    },
    [],
  );

  const commit = useCallback((next: CustomStyleSnapshot | null) => {
    snapshotRef.current = next;
    pending.current = next;
    setSnapshot(next);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      writeSnapshot(next);
      timer.current = undefined;
    }, 120);
  }, []);

  const edit = useCallback(
    (patch: (base: CustomStyleSnapshot) => CustomStyleSnapshot) => {
      commit(patch(snapshotRef.current ?? FACTORY_SNAPSHOT));
    },
    [commit],
  );

  return {
    snapshot,
    /* Writing the dark shelf seeds it with the default dark shelf first, so the
       very first pick starts from what the preview was showing. */
    setColor: (mode, group, value) =>
      edit((base) => ({
        ...base,
        colors: {
          ...base.colors,
          [mode]: {
            ...(base.colors[mode] ?? DARK_SHELF),
            [group]: value,
          },
        },
      })),
    setRadius: (radius) => edit((base) => ({ ...base, radius: { base: radius } })),
    setShadowSeries: (series) => edit((base) => ({ ...base, shadow: { ...base.shadow, series } })),
    /* 阴影色按档落盘：夜档写 darkColor、日档写 color（两档各自独立）。 */
    setShadowColor: (mode, color) =>
      edit((base) => ({
        ...base,
        shadow: { ...base.shadow, [mode === "dark" ? "darkColor" : "color"]: color },
      })),
    setFonts: (sans, mono) => edit((base) => ({ ...base, fonts: { sans, mono } })),
    /* 图表锚按档落盘：只写被编辑的那一档，另一档缺省跟随它。 */
    setChartColor: (mode, color) =>
      edit((base) => {
        const chart = base.chart ?? { light: CHART_ANCHOR };
        return {
          ...base,
          chart: mode === "dark" ? { ...chart, dark: color } : { light: color, ...(chart.dark ? { dark: chart.dark } : {}) },
        };
      }),
    reset: () => {
      window.clearTimeout(timer.current);
      timer.current = undefined;
      writeSnapshot(null);
      snapshotRef.current = null;
      setSnapshot(null);
    },
    exportCss: () => exportCss(snapshotRef.current ?? FACTORY_SNAPSHOT),
  };
}
