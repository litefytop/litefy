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
  snapshot: CustomStyleSnapshot | null;
  setColor: (mode: ThemeMode, group: ThemeTintColor, value: string) => void;
  setRadius: (base: string) => void;
  setShadowSeries: (series: CustomStyleSnapshot["shadow"]["series"]) => void;
  setShadowColor: (mode: ThemeMode, value: string) => void;
  setChartColor: (mode: ThemeMode, value: string) => void;
  setFonts: (sans: string, mono: string) => void;
  reset: () => void;
  exportCss: () => string;
}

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
    setShadowColor: (mode, color) =>
      edit((base) => ({
        ...base,
        shadow: { ...base.shadow, [mode === "dark" ? "darkColor" : "color"]: color },
      })),
    setFonts: (sans, mono) => edit((base) => ({ ...base, fonts: { sans, mono } })),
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
