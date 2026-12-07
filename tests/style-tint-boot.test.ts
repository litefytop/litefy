// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import {
  CUSTOM_STYLE_BOOT_SCRIPT,
  CUSTOM_STYLE_LAYER_ID,
  FACTORY_SNAPSHOT,
  layerCss,
  type CustomStyleSnapshot,
} from "litefy-theme-tint";

/* The head script must land exactly what `layerCss()` lands — same variables,
   same strings — or the first frame would disagree with the rendered app. */

const CUSTOMISED: CustomStyleSnapshot = {
  version: 1,
  colors: {
    primary: "oklch(56.20% 0.1880 252.00)",
    muted: "oklch(92.20% 0 0)",
    accent: "oklch(88.00% 0.0400 90.00)",
    background: "oklch(98.00% 0.0050 240.00)",
  },
  radius: { base: "8px" },
  shadow: { series: "layered", color: "oklch(55% 0.18 260)" },
  fonts: { sans: "Inter, system-ui, sans-serif", mono: "ui-monospace, Menlo, monospace" },
};

/* 无圆角档：胶囊与圆盘一律归零，lg / xl 不因 md = 0 而残留正偏移。 */
const SHARP: CustomStyleSnapshot = { ...CUSTOMISED, radius: { base: "0px" } };

const SNAPSHOTS = [FACTORY_SNAPSHOT, CUSTOMISED, SHARP];

function layerText() {
  return document.getElementById(CUSTOM_STYLE_LAYER_ID)?.textContent ?? null;
}

function runBoot(snapshot: CustomStyleSnapshot | null, pathname: string) {
  localStorage.clear();
  if (snapshot) localStorage.setItem("custom-style", JSON.stringify(snapshot));
  window.history.replaceState({}, "", pathname);
  document.getElementById(CUSTOM_STYLE_LAYER_ID)?.remove();
  new Function(CUSTOM_STYLE_BOOT_SCRIPT)();
  return layerText();
}

afterEach(() => {
  localStorage.clear();
  document.getElementById(CUSTOM_STYLE_LAYER_ID)?.remove();
});

describe("custom-style boot script", () => {
  it.each(SNAPSHOTS)("writes the same layer as the engine", (snapshot) => {
    expect(runBoot(snapshot, "/zh/docs/installation")).toBe(layerCss(snapshot));
  });

  it.each(SNAPSHOTS)("keeps both shelves in one block", (snapshot) => {
    const text = runBoot(snapshot, "/en/tools/appearance");
    expect(text).toContain(":root {");
    expect(text).toContain(".dark {");
    expect(text?.match(/--primary:/gu)).toHaveLength(2);
  });

  it("never touches the documentElement attributes", () => {
    runBoot(CUSTOMISED, "/zh");
    expect(document.documentElement.getAttribute("style")).toBeNull();
    expect(document.documentElement.dataset.customStyle).toBeUndefined();
  });

  it.each(["/neo/zh", "/neon/en/docs", "/flat/zh/tools/appearance"])(
    "stays out of the way on a preset lane (%s)",
    (pathname) => {
      expect(runBoot(CUSTOMISED, pathname)).toBeNull();
    },
  );

  it("does nothing without a snapshot", () => {
    expect(runBoot(null, "/zh")).toBeNull();
  });

  it("flattens the pill and the tall steps when radius is zero", () => {
    const text = runBoot(SHARP, "/zh") ?? "";
    expect(text).toContain("--radius-pill: 0px;");
    expect(text).toContain("--radius-disc: 0px;");
    expect(text).toContain("--radius-lg: 0px;");
    expect(text).toContain("--radius-xl: 0px;");
  });

  it("keeps the capsule above zero", () => {
    expect(runBoot(CUSTOMISED, "/zh")).toContain("--radius-pill: 9999px;");
  });
});
