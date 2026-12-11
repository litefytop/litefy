// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import BarBasicDemo from "../app/demos/bar/basic";
import BarStackedDemo from "../app/demos/bar/stacked";
import BarHorizontalDemo from "../app/demos/bar/horizontal";
import ScatterBasicDemo from "../app/demos/scatter/basic";
import HeatmapBasicDemo from "../app/demos/heatmap/basic";
import FunnelBasicDemo from "../app/demos/funnel/basic";
import GaugeBasicDemo from "../app/demos/gauge/basic";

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

    it("scatter draws one circle per point", () => {
        const container = mount(<ScatterBasicDemo />);
        expect(container.querySelectorAll("svg circle").length).toBe(12);
        expect(container.querySelector("svg")?.getAttribute("viewBox")).toBe("0 0 640 260");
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
});
