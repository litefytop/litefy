// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import TableBasicDemo from "../app/demos/table/basic";
import TableFilterDemo from "../app/demos/table/filter";
import DataTableFilterDemo from "../app/demos/data-table/filter";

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
        return { finished: Promise.resolve(), cancel() { } };
    };
    const dialogProto = HTMLDialogElement.prototype as unknown as Record<string, unknown>;
    dialogProto.showModal ??= function (this: HTMLDialogElement) {
        this.setAttribute("open", "");
    };
    dialogProto.close ??= function (this: HTMLDialogElement) {
        this.removeAttribute("open");
    };
    globalThis.ResizeObserver ??= class {
        observe() { }
        unobserve() { }
        disconnect() { }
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

    it("self-assembled filter table narrows rows through the toolbar search", () => {
        const container = mount(<TableFilterDemo />);
        expect(container.querySelectorAll("tbody tr")).toHaveLength(10);
        expect(container.textContent).toContain("16 of 16 tests");
        expect(container.querySelector("[data-sortable]")).toBeNull();
        expect(container.querySelector("[data-filterable]")).toBeNull();
        const search = container.querySelector<HTMLInputElement>('input[type="search"]');
        expect(search).not.toBeNull();
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
        act(() => {
            setter?.call(search, "glu");
            search?.dispatchEvent(new Event("input", { bubbles: true }));
        });
        expect(container.querySelectorAll("tbody tr")).toHaveLength(1);
        expect(container.textContent).toContain("Glucose");
    });

    it("data-table demos mount with their own entry points", () => {
        const filter = mount(<DataTableFilterDemo />);
        expect(filter.textContent).toContain("Design review");
        expect(filter.querySelectorAll("th [data-head-action] [aria-label^='Filter']").length).toBe(6);
        expect(filter.querySelectorAll("th[data-sortable]").length).toBe(4);
    });

    it("advanced filter uses a standard trigger aligned with the column picker", () => {
        for (const Demo of [DataTableFilterDemo]) {
            const container = mount(<Demo />);
            const columns = container.querySelector("[aria-label='View']") as HTMLButtonElement;
            const advanced = Array.from(container.querySelectorAll("button")).find(
                (item) => item.dataset.slot === "trigger",
            ) as HTMLButtonElement;
            expect(columns).toBeTruthy();
            expect(advanced).toBeTruthy();
            expect(columns.className).toContain("h-control");
            expect(advanced.className).toContain("h-control");
            expect(columns.className).not.toContain("h-7");
            expect(advanced.className).not.toContain("h-7");
        }
    });
});
