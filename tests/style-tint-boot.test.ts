// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { CUSTOM_STYLE_LAYER_ID, FACTORY_SNAPSHOT, layerCss, type CustomStyleSnapshot } from "../app/lib/style-derive";
import { CUSTOM_STYLE_BOOT_SCRIPT } from "../app/lib/style-boot";


const CUSTOMISED: CustomStyleSnapshot = {
  version: 2,
  colors: {
    light: {
      primary: "oklch(56.20% 0.1880 252.00)",
      muted: "oklch(92.20% 0 0)",
      accent: "oklch(88.00% 0.0400 90.00)",
      background: "oklch(98.00% 0.0050 240.00)",
    },
  },
  radius: { base: "8px" },
  shadow: { series: "layered", color: "oklch(55% 0.18 260)" },
  fonts: { sans: "Inter, system-ui, sans-serif", mono: "ui-monospace, Menlo, monospace" },
};

const LEGACY_V1 = {
  version: 1 as const,
  colors: {
    primary: "oklch(56.20% 0.1880 252.00)",
    muted: "oklch(92.20% 0 0)",
    accent: "oklch(88.00% 0.0400 90.00)",
    background: "oklch(98.00% 0.0050 240.00)",
  },
  radius: { base: "8px" },
  shadow: { series: "layered" as const, color: "oklch(55% 0.18 260)" },
  fonts: { sans: "Inter, system-ui, sans-serif", mono: "ui-monospace, Menlo, monospace" },
};

const MIGRATED_V2: CustomStyleSnapshot = {
  ...LEGACY_V1,
  version: 2,
  colors: { light: LEGACY_V1.colors },
};

const CUSTOMISED_DARK: CustomStyleSnapshot = {
  ...CUSTOMISED,
  colors: {
    ...CUSTOMISED.colors,
    dark: {
      primary: "oklch(64.20% 0.1880 252.00)",
      muted: "oklch(20.5% 0 none)",
      accent: "oklch(37.1% 0 none)",
      background: "oklch(16.9% 0 none)",
    },
  },
};

const SHARP: CustomStyleSnapshot = { ...CUSTOMISED, radius: { base: "0px" } };

const SNAPSHOTS = [FACTORY_SNAPSHOT, CUSTOMISED, CUSTOMISED_DARK, SHARP];

function layerText() {
  return document.getElementById(CUSTOM_STYLE_LAYER_ID)?.textContent ?? null;
}

function runBoot(snapshot: CustomStyleSnapshot | typeof LEGACY_V1 | null, pathname: string) {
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
    const text = runBoot(snapshot, "/en/showcase/custom");
    expect(text).toContain(":root {");
    expect(text).toContain(".dark {");
    expect(text?.match(/--primary:/gu)).toHaveLength(2);
  });

  it("migrates a legacy v1 snapshot onto the light shelf", () => {
    expect(runBoot(LEGACY_V1, "/zh")).toBe(layerCss(MIGRATED_V2));
  });

  it("answers the default dark shelf when none is stored", () => {
    const text = runBoot(CUSTOMISED, "/zh") ?? "";
    const [root, dark] = text.split("\n\n");
    expect(root).toContain(":root {");
    expect(dark).toContain(".dark {");
    const primary = (block: string) => /--primary: ([^;]+);/u.exec(block)?.[1];
    expect(primary(dark ?? "")).toBe("oklch(92.9% 0.013 255.508)");
    expect(primary(dark ?? "")).not.toBe(primary(root ?? ""));
  });

  it("reads the shadow colour per shelf, defaulting night to its own ink", () => {
    const DUAL: CustomStyleSnapshot = {
      ...CUSTOMISED,
      shadow: { series: "soft", color: "oklch(55% 0.18 260)", darkColor: "oklch(20% 0.05 255)" },
    };
    const text = runBoot(DUAL, "/zh") ?? "";
    const [root, dark] = text.split("\n\n");
    const ink = (block: string) => /--shadow-ink: ([^;]+);/u.exec(block)?.[1];
    expect(ink(root ?? "")).toBe("oklch(55% 0.18 260)");
    expect(ink(dark ?? "")).toBe("oklch(20% 0.05 255)");
    expect(text).toBe(layerCss(DUAL));
  });

  it("falls back to the light shadow ink when darkColor is absent", () => {
    const text = runBoot(CUSTOMISED, "/zh") ?? "";
    const [, dark] = text.split("\n\n");
    expect(/--shadow-ink: oklch\(55% 0\.18 260\);/u.test(dark ?? "")).toBe(true);
  });

  it("reads the chart anchor per shelf", () => {
    const DUAL: CustomStyleSnapshot = {
      ...CUSTOMISED,
      chart: { light: "oklch(60% 0.15 200)", dark: "oklch(80% 0.12 200)" },
    };
    const text = runBoot(DUAL, "/zh") ?? "";
    const [root, dark] = text.split("\n\n");
    const chart = (block: string) => /--chart: ([^;]+);/u.exec(block)?.[1];
    expect(chart(root ?? "")).toBe("oklch(60% 0.15 200)");
    expect(chart(dark ?? "")).toBe("oklch(80% 0.12 200)");
    expect(text).toBe(layerCss(DUAL));
  });

  it("answers the factory chart anchor when the snapshot predates the slot", () => {
    const text = runBoot(CUSTOMISED, "/zh") ?? "";
    const [root, dark] = text.split("\n\n");
    const chart = (block: string) => /--chart: ([^;]+);/u.exec(block)?.[1];
    expect(chart(root ?? "")).toBe("oklch(54.6% 0.245 262.881)");
    expect(chart(dark ?? "")).toBe("oklch(54.6% 0.245 262.881)");
  });

  it("keeps ink shadows ink and boosts them at night (方案2: no inversion)", () => {
    const text = runBoot(CUSTOMISED, "/zh") ?? "";
    const [root, dark] = text.split("\n\n");
    expect(root).toContain(
      "--elevation-base: 0 1px 1px color-mix(in oklab, var(--shadow-ink) 8%, transparent)",
    );
    expect(dark).toContain(
      "--elevation-base: 0 1px 1px color-mix(in oklab, var(--shadow-ink) 40%, transparent)",
    );
    expect(dark).toContain("var(--shadow-ink) 30%");
    expect(dark).not.toContain("var(--shadow-ink) 8%");
  });

  it("clamps the night ink boost at 75%", () => {
    const INNER: CustomStyleSnapshot = {
      ...CUSTOMISED,
      shadow: { series: "inner", color: "oklch(55% 0.18 260)" },
    };
    const dark = (runBoot(INNER, "/zh") ?? "").split("\n\n")[1] ?? "";
    expect(dark).toContain(
      "--elevation-elevated: inset 0 6px 16px 0 color-mix(in oklab, var(--shadow-ink) 75%, transparent)",
    );
  });

  it("drives every series from the shadow colour, boosted at night", () => {
    for (const series of ["soft", "halo", "glow", "inner", "layered", "elevation"] as const) {
      const SNAP: CustomStyleSnapshot = {
        ...CUSTOMISED,
        shadow: { series, color: "oklch(55% 0.18 260)" },
      };
      const text = runBoot(SNAP, "/zh") ?? "";
      const [root, dark] = text.split("\n\n");
      const base = (block: string) => /--elevation-base: ([^;]+);/u.exec(block)?.[1] ?? "";
      expect(base(root)).toContain("var(--shadow-ink)");
      expect(base(root)).not.toContain("var(--primary)");
      expect(base(dark)).toContain("var(--shadow-ink)");
      expect(base(dark)).not.toContain("var(--primary)");
      const dayAlphas = [...base(root).matchAll(/var\(--shadow-ink\) (\d+)%/gu)].map((m) =>
        Number(m[1]),
      );
      const nightAlphas = [...base(dark).matchAll(/var\(--shadow-ink\) (\d+)%/gu)].map((m) =>
        Number(m[1]),
      );
      expect(nightAlphas).toHaveLength(dayAlphas.length);
      nightAlphas.forEach((alpha, i) => expect(alpha).toBe(Math.min(75, dayAlphas[i] * 5)));
    }
  });

  it("never touches the documentElement attributes", () => {
    runBoot(CUSTOMISED, "/zh");
    expect(document.documentElement.getAttribute("style")).toBeNull();
    expect(document.documentElement.dataset.customStyle).toBeUndefined();
  });

  it.each(["/neo/zh", "/neon/en/docs", "/flat/zh/showcase/custom"])(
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
    expect(text).toContain("--radius-lg: 0px;");
    expect(text).toContain("--radius-xl: 0px;");
  });

  it("keeps the capsule above zero", () => {
    expect(runBoot(CUSTOMISED, "/zh")).toContain("--radius-pill: 9999px;");
  });
});
