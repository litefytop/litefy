// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import BarBasicDemo from "../app/demos/bar/basic";
import BarStackedDemo from "../app/demos/bar/stacked";
import BarHorizontalDemo from "../app/demos/bar/horizontal";
import DualAxesBasicDemo from "../app/demos/dual-axes/basic";
import DivergingBarBasicDemo from "../app/demos/diverging-bar/basic";
import WaterfallBasicDemo from "../app/demos/waterfall/basic";
import TreemapBasicDemo from "../app/demos/treemap/basic";
import HeatmapBasicDemo from "../app/demos/heatmap/basic";
import FunnelBasicDemo from "../app/demos/funnel/basic";
import GaugeBasicDemo from "../app/demos/gauge/basic";
import SparklineBasicDemo from "../app/demos/sparkline/basic";
import SparklineTrendDemo from "../app/demos/sparkline/trend";

vi.hoisted(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    window.matchMedia ??= ((query: string) => ({
        matches: false,
        media: query,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        onchange: null,
        dispatchEvent: () => false,
    })) as unknown as typeof window.matchMedia;
    const elementProto = Element.prototype as unknown as Record<string, unknown>;
    elementProto.animate ??= function () {
        return { finished: Promise.resolve(), cancel() { /* noop */ } };
    };
    const dialogProto = HTMLDialogElement.prototype as unknown as Record<string, unknown>;
    dialogProto.showModal ??= function (this: HTMLDialogElement) {
        this.setAttribute("open", "");
    };
    dialogProto.close ??= function (this: HTMLDialogElement) {
        this.removeAttribute("open");
    };
    globalThis.ResizeObserver ??= class {
        observe() { /* noop */ }
        unobserve() { /* noop */ }
        disconnect() { /* noop */ }
    } as unknown as typeof ResizeObserver;
});

function mount(node: React.ReactNode): HTMLElement {
    const container = document.createElement("div");
    document.body.append(container);
    act(() => {
        createRoot(container).render(node);
    });
    return container;
}

describe("chart demos render", () => {
    it("bar draws one rect per category and series", () => {
        const container = mount(<BarBasicDemo />);
        expect(container.querySelectorAll("svg rect").length).toBe(12);
        expect(container.textContent).toContain("Desktop");
        expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 640 240");
    });

    it("stacked bar keeps one rect per category and series", () => {
        const container = mount(<BarStackedDemo />);
        expect(container.querySelectorAll("svg rect").length).toBe(12);
    });

    it("horizontal bar swaps the band axis", () => {
        const container = mount(<BarHorizontalDemo />);
        expect(container.querySelectorAll("svg rect").length).toBe(5);
        expect(container.textContent).toContain("Search");
        expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 640 212");
    });

    it("dual axes draws bars on the left scale and a line on the right", () => {
        const container = mount(<DualAxesBasicDemo />);
        expect(container.querySelectorAll("svg rect").length).toBe(12);
        expect(container.querySelectorAll("svg path").length).toBe(1);
        expect(container.textContent).toContain("Revenue");
        expect(container.textContent).toContain("4.0%");
        expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 640 300");
    });

    it("diverging bar mirrors two sides around a centered gutter", () => {
        const container = mount(<DivergingBarBasicDemo />);
        expect(container.querySelectorAll("svg rect").length).toBe(15);
        expect(container.textContent).toContain("Male");
        expect(container.textContent).toContain("Female");
        expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 640 212");
    });

    it("waterfall floats deltas and lands totals on the zero axis", () => {
        const container = mount(<WaterfallBasicDemo />);
        expect(container.querySelectorAll("svg rect").length).toBe(10);
        expect(container.querySelectorAll("svg line").length).toBe(9);
        expect(container.textContent).toContain("Net");
        expect(container.textContent).toContain("+2,100");
        expect(container.textContent).not.toContain("8,300");
        expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 640 260");
    });

    it("treemap lays out one tile per positive item", () => {
        const container = mount(<TreemapBasicDemo />);
        expect(container.querySelectorAll("svg rect").length).toBe(5);
        expect(container.textContent).toContain("Documents");
        expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 640 320");
    });

    it("heatmap draws one rect per finite cell", () => {
        const container = mount(<HeatmapBasicDemo />);
        expect(container.querySelectorAll("svg rect").length).toBe(40);
        expect(container.textContent).toContain("Mon");
        expect(container.textContent).toContain("16");
    });

    it("funnel draws one band per stage and lists values", () => {
        const container = mount(<FunnelBasicDemo />);
        expect(container.querySelectorAll("svg path").length).toBe(4);
        expect(container.textContent).toContain("Signed up");
        expect(container.textContent).toContain("6,800");
    });

    it("gauge draws track, value arc and readout", () => {
        const container = mount(<GaugeBasicDemo />);
        expect(container.querySelectorAll("svg path").length).toBe(2);
        expect(container.textContent).toContain("72");
        expect(container.textContent).toContain("Uptime");
    });

    it("sparkline paints from the chart palette instead of the text color", () => {
        const container = mount(<SparklineBasicDemo />);
        const svgs = container.querySelectorAll("svg");
        expect(svgs.length).toBe(3);
        expect(container.querySelectorAll("svg rect").length).toBe(10);
        const line = svgs[1]?.querySelector("path");
        expect(line?.getAttribute("stroke")).toBeTruthy();
        expect(line?.getAttribute("stroke")).not.toBe("currentColor");
        expect(line?.getAttribute("class") ?? "").not.toContain("stroke-current");
        const area = svgs[0]?.querySelector("path");
        expect(area?.getAttribute("fill")).toBeTruthy();
        expect(area?.getAttribute("fill-opacity")).toBe("0.15");
    });

    it("sparkline trend paints the line, area and bars by direction", () => {
        const container = mount(<SparklineTrendDemo />);
        const svgs = container.querySelectorAll("svg");
        expect(svgs.length).toBe(3);
        expect(container.querySelectorAll("[data-tone]").length).toBe(13);

        const area = svgs[0]?.querySelector("path");
        expect(area?.dataset.tone).toBe("up");
        expect(area?.getAttribute("class") ?? "").toContain("data-[tone=up]:fill-success");

        const line = svgs[1]?.querySelector("path");
        expect(line?.dataset.tone).toBe("up");
        expect(line?.getAttribute("class") ?? "").toContain("data-[tone=up]:stroke-success-independent");

        const bars = Array.from(svgs[2]?.querySelectorAll("rect") ?? []);
        expect(bars.some((bar) => bar.dataset.tone === "down")).toBe(true);
    });
});
