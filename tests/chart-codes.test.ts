import { describe, expect, it } from "vitest";
import {
  buildSeries,
  contrastRatio,
  fixedCodes,
  nearestCode,
  parseOklch,
  CHART_CODES,
} from "@/ui/utils/chart-codes";

const BLUE_600 = parseOklch("oklch(54.6% 0.245 262.881)")!;
const PAPER = parseOklch("oklch(98.5% 0 0)")!;
const NIGHT = parseOklch("oklch(21.5% 0.04 243)")!;

/* 四套方案的真实锚与底：档序在每套底上都要可辨（亮底 ≥1.5:1，暗底 2:1–8:1）。 */
const SCHEMES = [
  {
    name: "flat-minimal 日",
    anchor: parseOklch("oklch(39.1% 0.09 240.876)")!,
    background: parseOklch("oklch(97.7% 0.009 236)")!,
  },
  {
    name: "flat-minimal 夜",
    anchor: parseOklch("oklch(68.5% 0.169 237.323)")!,
    background: parseOklch("oklch(21.5% 0.04 243)")!,
  },
  {
    name: "neo-brutalist 日",
    anchor: parseOklch("oklch(76.8% 0.233 130.85)")!,
    background: parseOklch("oklch(98.5% 0 0)")!,
  },
  {
    name: "neo-brutalist 夜",
    anchor: parseOklch("oklch(76.8% 0.233 130.85)")!,
    background: parseOklch("oklch(21.6% 0.006 56.043)")!,
  },
  {
    name: "neon-gradient 日",
    anchor: parseOklch("oklch(78.9% 0.154 211.53)")!,
    background: parseOklch("oklch(97.5% 0.015 325)")!,
  },
  {
    name: "neon-gradient 夜",
    anchor: parseOklch("oklch(78.9% 0.154 211.53)")!,
    background: parseOklch("oklch(32% 0.06 262)")!,
  },
];

describe("chart-codes", () => {
  it("把默认锚映射到 blue 600", () => {
    const code = nearestCode(BLUE_600);
    expect(code.family).toBe("blue");
    expect(code.shade).toBe(600);
  });

  it("码表是 22 族 × 11 档", () => {
    expect(CHART_CODES.length).toBe(242);
    expect(new Set(CHART_CODES.map((code) => code.family)).size).toBe(22);
  });

  it("日间档序从锚开始、全部过亮底下限", () => {
    const series = buildSeries(BLUE_600, PAPER, 8);
    expect(series[0]).toBe(nearestCode(BLUE_600).value);
    expect(series.length).toBe(8);
    for (const value of series) {
      expect(contrastRatio(parseOklch(value)!, PAPER)).toBeGreaterThanOrEqual(1.5 - 1e-6);
    }
  });

  it("夜间档序全部落在 [2, 8] 带内", () => {
    const series = buildSeries(BLUE_600, NIGHT, 8);
    for (const value of series) {
      const ratio = contrastRatio(parseOklch(value)!, NIGHT);
      expect(ratio).toBeGreaterThanOrEqual(2 - 1e-6);
      expect(ratio).toBeLessThanOrEqual(8 + 1e-6);
    }
  });

  it("前五档明度互相错开，同族不够才借相邻色相", () => {
    for (const [anchor, background] of [
      [BLUE_600, PAPER],
      [BLUE_600, NIGHT],
      [parseOklch("oklch(64.5% 0.246 16.439)")!, PAPER],
      [parseOklch("oklch(75% 0.183 55.934)")!, PAPER],
      [parseOklch("oklch(76.8% 0.233 130.85)")!, PAPER],
    ] as const) {
      const series = buildSeries(anchor, background, 5);
      const colors = series.map((value) => parseOklch(value)!);
      expect(new Set(series).size).toBe(5);
      const families = new Set(series.map((value) => nearestCode(parseOklch(value)!).family));
      expect(families.size).toBeLessThanOrEqual(2);
      for (let i = 0; i < colors.length; i++) {
        for (let j = i + 1; j < colors.length; j++) {
          expect(Math.abs(colors[i].l - colors[j].l)).toBeGreaterThanOrEqual(0.025 - 1e-6);
        }
      }
    }
  });

  it("第 6 档起换色相，不重复前五档", () => {
    const series = buildSeries(BLUE_600, PAPER, 8);
    expect(new Set(series).size).toBe(8);
    const firstFive = new Set(series.slice(0, 5));
    expect(series.slice(5).every((value) => !firstFive.has(value))).toBe(true);
  });

  it("fixed 打底仍是 8 个交错色相", () => {
    const series = fixedCodes(BLUE_600, 8);
    expect(series.length).toBe(8);
    expect(series[0]).toBe("oklch(70.4% 0.191 22.216)");
  });

  for (const scheme of SCHEMES) {
    it(`${scheme.name} 的档序在自带底色上都可辨`, () => {
      const series = buildSeries(scheme.anchor, scheme.background, 8);
      expect(series[0]).toBe(nearestCode(scheme.anchor).value);
      expect(new Set(series).size).toBe(8);
      for (const [index, value] of series.entries()) {
        const ratio = contrastRatio(parseOklch(value)!, scheme.background);
        const floor = scheme.background.l >= 0.5 ? 1.5 : 2;
        expect(ratio).toBeGreaterThanOrEqual(floor - 1e-6);
        /* 首档就是锚，只核下限；其余档暗底还要压住上限，别亮成高光。 */
        if (index > 0 && scheme.background.l < 0.5) {
          expect(ratio).toBeLessThanOrEqual(8 + 1e-6);
        }
      }
    });
  }
});
