import { describe, expect, it } from "vitest";
import { exportCss, FACTORY_SNAPSHOT, type CustomStyleSnapshot } from "@/lib/style-derive";
import { encodeStylePreset as encodeSiteStylePreset } from "@/lib/style-preset";
import { TAILWIND_FAMILIES } from "../app/ui/utils/tailwind-palette";
import { PALETTE_COLORS } from "../packages/cli/src/utils/palette";
import {
  applyStyleOverrides,
  decodeStylePreset,
  encodeStylePreset,
  FACTORY_PRESET_SNAPSHOT,
  presetDesign,
  presetOverrideCss,
  resolveColorInput,
  type StylePresetSnapshot,
} from "../packages/cli/src/utils/style-preset";

const CUSTOM_SNAPSHOT: StylePresetSnapshot = {
  version: 2,
  colors: {
    light: {
      primary: "oklch(20.8% 0.042 265.755)",
      muted: "oklch(96.8% 0.007 247.896)",
      accent: "oklch(86.9% 0.022 252.894)",
      background: "oklch(98.4% 0.003 247.858)",
    },
    dark: {
      primary: "oklch(92.9% 0.013 255.508)",
      muted: "oklch(44.6% 0.043 257.281)",
      accent: "oklch(92.9% 0.013 255.508)",
      background: "oklch(37.2% 0.044 257.287)",
    },
  },
  chart: { light: "oklch(54.6% 0.245 262.881)", dark: "oklch(70% 0.16 250)" },
  radius: { base: "6px" },
  shadow: { series: "glow", color: "oklch(80% 0.12 90)", darkColor: "oklch(20% 0.02 90)" },
  fonts: { sans: '"Segoe UI", system-ui, sans-serif', mono: "ui-monospace, Consolas, monospace" },
};

describe("style preset code", () => {
  it("round-trips the factory snapshot", () => {
    const code = encodeStylePreset(FACTORY_PRESET_SNAPSHOT);
    expect(code.startsWith("litefy1.")).toBe(true);
    expect(decodeStylePreset(code)).toEqual(FACTORY_PRESET_SNAPSHOT);
  });

  it("round-trips a custom snapshot", () => {
    const code = encodeStylePreset(CUSTOM_SNAPSHOT);
    expect(decodeStylePreset(`  ${code}\n`)).toEqual(CUSTOM_SNAPSHOT);
  });

  it("renders the same override block as the site export", () => {
    const factory = decodeStylePreset(encodeStylePreset(FACTORY_PRESET_SNAPSHOT));
    expect(presetOverrideCss(factory)).toBe(exportCss(FACTORY_SNAPSHOT));
    const custom = decodeStylePreset(encodeStylePreset(CUSTOM_SNAPSHOT));
    expect(presetOverrideCss(custom)).toBe(exportCss(CUSTOM_SNAPSHOT));
  });

  it("generates a design reference from the snapshot", () => {
    const design = presetDesign(decodeStylePreset(encodeStylePreset(CUSTOM_SNAPSHOT)));
    expect(design).toContain("--primary");
    expect(design).toContain("oklch(80% 0.12 90)");
    expect(design).toContain("glow");
    expect(design).toContain("6px");
  });

  it("carries the base design language body into the generated reference", () => {
    const base = "---\nversion: alpha\nname: Base\n---\n\n# Base design language\n\n## Colors\n\n1. Use semantic tokens only.\n";
    const design = presetDesign(decodeStylePreset(encodeStylePreset(CUSTOM_SNAPSHOT)), base);
    expect(design).toContain("# Design language (minimal grammar carried by this custom style)");
    expect(design).toContain("## Colors");
    expect(design).toContain("1. Use semantic tokens only.");
    expect(design).not.toContain("version: alpha");
  });

  it("rejects malformed codes", () => {
    expect(() => decodeStylePreset("")).toThrow();
    expect(() => decodeStylePreset("minimal")).toThrow();
    expect(() => decodeStylePreset("litefy1.***")).toThrow();
    expect(() => decodeStylePreset("litefy1.bm90")).toThrow();
    const badVersion = Buffer.from(JSON.stringify({ ...CUSTOM_SNAPSHOT, version: 1 })).toString("base64url");
    expect(() => decodeStylePreset(`litefy1.${badVersion}`)).toThrow();
    const badColor = Buffer.from(
      JSON.stringify({
        ...CUSTOM_SNAPSHOT,
        colors: { ...CUSTOM_SNAPSHOT.colors, light: { ...CUSTOM_SNAPSHOT.colors.light, primary: "red; } body {" } },
      }),
    ).toString("base64url");
    expect(() => decodeStylePreset(`litefy1.${badColor}`)).toThrow();
  });

  it("matches the site factory snapshot and palette", () => {
    const factory: CustomStyleSnapshot = FACTORY_SNAPSHOT;
    expect(encodeSiteStylePreset(FACTORY_SNAPSHOT)).toBe(encodeStylePreset(FACTORY_PRESET_SNAPSHOT));
    expect(FACTORY_PRESET_SNAPSHOT.colors.light).toEqual(factory.colors.light);
    expect(FACTORY_PRESET_SNAPSHOT.colors.dark).toEqual(factory.colors.dark);
    expect(FACTORY_PRESET_SNAPSHOT.chart).toEqual(factory.chart);
    expect(FACTORY_PRESET_SNAPSHOT.radius).toEqual(factory.radius);
    expect(FACTORY_PRESET_SNAPSHOT.shadow.series).toBe(factory.shadow.series);
    expect(FACTORY_PRESET_SNAPSHOT.fonts).toEqual(factory.fonts);
    for (const family of TAILWIND_FAMILIES) {
      for (const shade of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const) {
        expect(PALETTE_COLORS[`${family.key}-${shade}`]).toBe(family.shades[shade]);
      }
    }
    expect(Object.keys(PALETTE_COLORS)).toHaveLength(242);
  });

  it("applies semantic overrides onto the factory snapshot", () => {
    const next = applyStyleOverrides(FACTORY_PRESET_SNAPSHOT, {
      primary: "slate-900",
      background: "#ffffff",
      darkAccent: "sky-600",
      radius: "6px",
      shadow: "glow",
    });
    expect(next.colors.light.primary).toBe(PALETTE_COLORS["slate-900"]);
    expect(next.colors.light.background).toContain("oklch(");
    expect(next.colors.dark.accent).toBe(PALETTE_COLORS["sky-600"]);
    expect(next.radius.base).toBe("6px");
    expect(next.shadow.series).toBe("glow");
    expect(next.colors.dark.primary).toBe(FACTORY_PRESET_SNAPSHOT.colors.dark.primary);
    const decoded = decodeStylePreset(encodeStylePreset(next));
    expect(presetOverrideCss(decoded)).toBe(exportCss(next));
  });

  it("applies overrides onto an existing custom preset", () => {
    const base = decodeStylePreset(encodeStylePreset(CUSTOM_SNAPSHOT));
    const next = applyStyleOverrides(base, { muted: "oklch(90% 0.02 250)", darkPrimary: "zinc-100" });
    expect(next.colors.light.muted).toBe("oklch(90% 0.02 250)");
    expect(next.colors.dark.primary).toBe(PALETTE_COLORS["zinc-100"]);
    expect(next.colors.light.primary).toBe(CUSTOM_SNAPSHOT.colors.light.primary);
    expect(next.shadow.series).toBe("glow");
  });

  it("rejects invalid semantic override values", () => {
    expect(() => resolveColorInput("not-a-color", "--primary")).toThrow();
    expect(() => resolveColorInput("slate-1000", "--primary")).toThrow();
    expect(() => resolveColorInput("red; } body {", "--primary")).toThrow();
    expect(() => applyStyleOverrides(FACTORY_PRESET_SNAPSHOT, { radius: "6px; }" })).toThrow();
    expect(() => applyStyleOverrides(FACTORY_PRESET_SNAPSHOT, { shadow: "neon" })).toThrow();
  });
});