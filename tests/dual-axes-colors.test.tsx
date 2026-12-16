// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { DualAxes } from "../app/ui/components/dual-axes";
import { parseOklch, relativeLuminance } from "../app/ui/utils/use-chart-palette";

vi.hoisted(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
});

const SERIES = [
    { label: "Revenue", type: "bar" as const, values: [10, 20, 30] },
    { label: "Conversion", type: "line" as const, values: [1, 2, 3] },
];

function mount(node: React.ReactNode): HTMLElement {
    const container = document.createElement("div");
    document.body.append(container);
    const root: Root = createRoot(container);
    act(() => {
        root.render(node);
    });
    return container;
}

function luminance(value: string): number {
    const oklch = parseOklch(value);
    if (!oklch) throw new Error(`无法解析色值 ${value}`);
    return relativeLuminance(oklch);
}

describe("dual-axes colors", () => {
    it("柱与折线不用同一个颜色，且柱更浅、折线更深", () => {
        const container = mount(<DualAxes categories={["a", "b", "c"]} series={SERIES} />);
        const barFills = [...container.querySelectorAll("rect[fill]")]
            .map((node) => node.getAttribute("fill") ?? "")
            .filter((fill) => fill && fill !== "none" && fill !== "transparent");
        const line = container.querySelector("path[stroke]");
        expect(barFills.length).toBeGreaterThan(0);
        expect(line).not.toBeNull();
        const bar = barFills[0];
        const stroke = line!.getAttribute("stroke")!;
        expect(bar).not.toBe(stroke);
        expect(luminance(bar)).toBeGreaterThan(luminance(stroke));
    });

    it("显式 color 不被自动分配覆盖", () => {
        const series = [
            { label: "Revenue", type: "bar" as const, values: [1, 2], color: "oklch(70% 0.1 20)" },
            { label: "Conversion", type: "line" as const, values: [1, 2], color: "oklch(40% 0.1 260)" },
        ];
        const container = mount(<DualAxes categories={["a", "b"]} series={series} />);
        const bar = [...container.querySelectorAll("rect[fill]")]
            .map((node) => node.getAttribute("fill") ?? "")
            .find((fill) => fill.startsWith("oklch(70%"));
        expect(bar).toBe("oklch(70% 0.1 20)");
        expect(container.querySelector('path[stroke="oklch(40% 0.1 260)"]')).not.toBeNull();
    });
});
