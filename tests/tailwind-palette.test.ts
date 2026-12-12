import { describe, expect, it } from "vitest";
import { parseOklch } from "litefy-theme-tint";
import { TAILWIND_FAMILIES, TAILWIND_SHADES } from "@/ui/utils/tailwind-palette";

/* 色墙的命中名按解析后分量取最近的一档（app/routes/appearance-view.tsx 的
   resolveColor）。两格同值时，点哪一格都只能回显同一个家族——选中即失去自证。
   用户定 2026-12-12：色板 242 格两两唯一，同值只微调一格，不靠平手序猜。 */

function canonical(value: string): string {
  const color = parseOklch(value);
  if (!color) throw new Error(`palette cell is not a valid oklch literal: ${value}`);
  /* 无彩度时色相无意义（`none` 解析成 0），归一后再比，避免同色异写逃过检查。 */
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
