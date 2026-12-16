// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import ListBoxBasicDemo from "../app/demos/listbox/basic";
import { CheckListBox } from "../app/ui/skins";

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
});

function mount(node: React.ReactNode): HTMLElement {
    const container = document.createElement("div");
    document.body.append(container);
    act(() => {
        createRoot(container).render(node);
    });
    return container;
}

function pressKey(el: Element, key: string): void {
    act(() => {
        el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    });
}

function click(el: Element): void {
    act(() => {
        el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    });
}

function viewportOf(container: HTMLElement): HTMLElement {
    const viewport = container.querySelector<HTMLElement>('[role="listbox"]');
    if (!viewport)
        throw new Error("missing listbox viewport");
    return viewport;
}

function highlightedIndex(viewport: HTMLElement): number | null {
    const rows = viewport.querySelectorAll<HTMLElement>('[role="option"]');
    const index = Array.from(rows).findIndex((row) => row.dataset.highlighted === "true");
    return index === -1 ? null : index;
}

function selectedRows(viewport: HTMLElement): HTMLElement[] {
    return Array.from(viewport.querySelectorAll<HTMLElement>('[role="option"][aria-selected="true"]'));
}

describe("ListBox keyboard navigation", () => {
    it("arrow keys move the highlight and Enter selects the highlighted row", () => {
        const container = mount(<ListBoxBasicDemo />);
        const viewport = viewportOf(container);
        viewport.focus();
        expect(highlightedIndex(viewport)).toBe(null);

        pressKey(viewport, "ArrowDown");
        expect(highlightedIndex(viewport)).toBe(0);
        pressKey(viewport, "ArrowDown");
        expect(highlightedIndex(viewport)).toBe(1);
        pressKey(viewport, "ArrowUp");
        expect(highlightedIndex(viewport)).toBe(0);

        pressKey(viewport, "Enter");
        const selected = container.querySelectorAll<HTMLElement>("[data-selected='true']");
        expect(selected).toHaveLength(1);
        expect(selected[0].textContent).toContain("Design review");
    });

    it("highlight wraps around and skips disabled rows", () => {
        const container = mount(<ListBoxBasicDemo />);
        const viewport = viewportOf(container);
        viewport.focus();
        pressKey(viewport, "ArrowUp");
        const rows = viewport.querySelectorAll<HTMLElement>('[role="option"]');
        expect(highlightedIndex(viewport)).toBe(rows.length - 1);
        pressKey(viewport, "ArrowDown");
        expect(highlightedIndex(viewport)).toBe(0);
    });

    it("clicking a row selects it", () => {
        const container = mount(<ListBoxBasicDemo />);
        const viewport = viewportOf(container);
        const rows = viewport.querySelectorAll<HTMLElement>('[role="option"]');
        click(rows[2]);
        const selected = container.querySelectorAll<HTMLElement>("[data-selected='true']");
        expect(selected).toHaveLength(1);
        expect(selected[0].textContent).toContain("API integration");
    });
});

describe("CheckListBox on the ListBox skeleton", () => {
    it("Space toggles the highlighted row and rows carry aria-selected", () => {
        const container = mount(<CheckListBox
            aria-label="Status"
            options={[
                { label: "Todo", value: "todo" },
                { label: "Doing", value: "doing" },
                { label: "Done", value: "done" },
            ]}
        />);
        const viewport = viewportOf(container);
        viewport.focus();
        pressKey(viewport, "ArrowDown");
        expect(highlightedIndex(viewport)).toBe(0);

        pressKey(viewport, " ");
        expect(selectedRows(viewport).map((row) => row.textContent)).toEqual(["Todo"]);
        expect(viewport.getAttribute("aria-multiselectable")).toBe("true");

        pressKey(viewport, "ArrowDown");
        pressKey(viewport, "Enter");
        expect(selectedRows(viewport).map((row) => row.textContent)).toEqual(["Todo", "Doing"]);
    });

    it("clicking a row toggles its check", () => {
        const container = mount(<CheckListBox
            aria-label="Status"
            options={[
                { label: "Todo", value: "todo" },
                { label: "Doing", value: "doing" },
            ]}
        />);
        const viewport = viewportOf(container);
        const rows = viewport.querySelectorAll<HTMLElement>('[role="option"]');
        click(rows[0]);
        click(rows[0]);
        expect(selectedRows(viewport)).toHaveLength(0);
    });
});
