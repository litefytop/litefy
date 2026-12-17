import {
  CHART_ANCHOR,
  DARK_SHELF,
  DEFAULT_SHADOW_INK,
  type CustomStyleSnapshot,
  type ShadowSeries,
  type StyleShelf,
} from "./style-derive";

export const STYLE_PRESET_PREFIX = "litefy1.";

export interface StylePresetSnapshot {
  version: 2;
  colors: {
    light: StyleShelf;
    dark: StyleShelf;
  };
  chart: {
    light: string;
    dark: string;
  };
  radius: {
    base: string;
  };
  shadow: {
    series: ShadowSeries;
    color: string;
    darkColor: string;
  };
  fonts: {
    sans: string;
    mono: string;
  };
}

export function normalizeStylePreset(snapshot: CustomStyleSnapshot): StylePresetSnapshot {
  const dark = snapshot.colors.dark ?? DARK_SHELF;
  const shadowColor = snapshot.shadow.color || DEFAULT_SHADOW_INK;
  return {
    version: 2,
    colors: {
      light: { ...snapshot.colors.light },
      dark: { ...dark },
    },
    chart: {
      light: snapshot.chart?.light ?? CHART_ANCHOR,
      dark: snapshot.chart?.dark ?? snapshot.chart?.light ?? CHART_ANCHOR,
    },
    radius: { base: snapshot.radius.base },
    shadow: {
      series: snapshot.shadow.series,
      color: shadowColor,
      darkColor: snapshot.shadow.darkColor || shadowColor,
    },
    fonts: { ...snapshot.fonts },
  };
}

export function encodeStylePreset(snapshot: CustomStyleSnapshot): string {
  const bytes = new TextEncoder().encode(JSON.stringify(normalizeStylePreset(snapshot)));
  const binary = Array.from(bytes, (byte) => String.fromCodePoint(byte)).join("");
  const base64 = btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/u, "");
  return `${STYLE_PRESET_PREFIX}${base64}`;
}