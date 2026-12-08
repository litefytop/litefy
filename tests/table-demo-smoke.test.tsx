// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import TableBasicDemo from "../app/demos/table/basic";
import TableFilterDemo from "../app/demos/data-table/filter";

/* jsdom 桩：Popover / 动效 / matchMedia / ResizeObserver（DataTable 的容器测宽）。 */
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
        expect(container.querySelector("th [aria-label^='Filter column']")).toBeNull();
        expect(container.querySelector("[data-toolbar]")).toBeNull();
    });

    it("DataTable filter demo mounts the toolbar and the typed filter columns", () => {
        const container = mount(<TableFilterDemo />);
        expect(container.querySelector("[data-toolbar]")).not.toBeNull();
        expect(container.textContent).toContain("Clear all");
        expect(container.textContent).toContain("Owner");
        expect(container.textContent).toContain("Due date");
        const filterButtons = Array.from(container.querySelectorAll<HTMLElement>("th [aria-label^='Filter column']")).filter((el) => el.tagName === "BUTTON");
        expect(filterButtons.length).toBe(6);
    });
});
