import { describe, expect, it } from "vitest";
import { parseOklch } from "../app/lib/style-color";
import { TAILWIND_FAMILIES, TAILWIND_SHADES } from "@/ui/utils/tailwind-palette";


function canonical(value: string): string {
  const color = parseOklch(value);
  if (!color) throw new Error(`palette cell is not a valid oklch literal: ${value}`);
  const hue = color.c < 0.0005 ? 0 : Math.round(color.h * 100) / 100;
  return `${color.l.toFixed(4)}/${color.c.toFixed(4)}/${hue}`;
}

describe("tailwind palette", () => {
  it("22 族 × 11 档", () => {
    expect(TAILWIND_FAMILIES.length).toBe(22);
    expect(TAILWIND_SHADES.length).toBe(11);
  });

  it("242 格两两唯一", () => {
    const cells = TAILWIND_FAMILIES.flatMap((family) =>
      TAILWIND_SHADES.map((shade) => ({
        name: `${family.key}-${shade}`,
        key: canonical(family.shades[shade]),
      })),
    );
    expect(cells.length).toBe(242);
    const duplicates = cells.filter(
      (cell, index) => cells.findIndex((other) => other.key === cell.key) !== index,
    );
    expect(duplicates.map((cell) => cell.name)).toEqual([]);
  });
});
