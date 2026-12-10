// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import TableBasicDemo from "../app/demos/table/basic";
import ApplyDemo from "../app/demos/filter-lab/apply";
import OperatorDemo from "../app/demos/filter-lab/operator";
import BarDemo from "../app/demos/filter-lab/bar";
import ComboboxDemo from "../app/demos/filter-lab/combobox";

/* jsdom 桩：Popover / 动效 / matchMedia / ResizeObserver / dialog。 */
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
    elementProto.showPopover ??= function (this: HTMLElement) {
        this.dataset.popoverOpen = "true";
    };
    elementProto.hidePopover ??= function (this: HTMLElement) {
        delete this.dataset.popoverOpen;
    };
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

describe("table demos render", () => {
    it("Table demo is display only — caption present, no data operations", () => {
        const container = mount(<TableBasicDemo />);
        expect(container.textContent).toContain("Sprint tasks");
        expect(container.textContent).toContain("Design review");
        expect(container.querySelector("th [data-head-action]")).toBeNull();
        expect(container.querySelector("[data-sortable]")).toBeNull();
    });

    it("filter-lab schemes mount with their own entry points", () => {
        const apply = mount(<ApplyDemo />);
        expect(apply.textContent).toContain("Design review");
        expect(apply.querySelectorAll("th [data-head-action] [aria-label^='Filter']").length).toBe(6);
        expect(apply.querySelectorAll("th[data-sortable]").length).toBe(6);
        const operator = mount(<OperatorDemo />);
        expect(operator.textContent).toContain("Design review");
        expect(operator.querySelectorAll("th [data-head-action] [aria-label^='Filter']").length).toBe(6);
        const bar = mount(<BarDemo />);
        expect(bar.textContent).toContain("Design review");
        expect(Array.from(bar.querySelectorAll("button")).some((item) => item.textContent?.includes("Filter"))).toBe(true);
        const combobox = mount(<ComboboxDemo />);
        expect(combobox.textContent).toContain("Design review");
        expect(combobox.textContent).toContain("Filter");
    });
});
