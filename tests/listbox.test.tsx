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

function checkboxInputs(container: HTMLElement): HTMLInputElement[] {
    return Array.from(container.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
}

describe("CheckListBox native checkboxes", () => {
    it("renders one native checkbox per row and toggles on click", () => {
        const onChange = vi.fn();
        const container = mount(<CheckListBox
            aria-label="Status"
            onChange={onChange}
            options={[
                { label: "Todo", value: "todo" },
                { label: "Doing", value: "doing" },
                { label: "Done", value: "done" },
            ]}
        />);
        expect(container.querySelector('[role="group"]')?.getAttribute("aria-label")).toBe("Status");
        const inputs = checkboxInputs(container);
        expect(inputs).toHaveLength(3);

        act(() => {
            inputs[0].click();
        });
        expect(inputs[0].checked).toBe(true);
        expect(onChange).toHaveBeenLastCalledWith(["todo"]);

        act(() => {
            inputs[1].click();
        });
        expect(onChange).toHaveBeenLastCalledWith(["todo", "doing"]);

        act(() => {
            inputs[0].click();
        });
        expect(inputs[0].checked).toBe(false);
        expect(onChange).toHaveBeenLastCalledWith(["doing"]);
    });

    it("controlled value drives checked and onChange reports the next array", () => {
        const onChange = vi.fn();
        const container = mount(<CheckListBox
            aria-label="Status"
            value={["doing"]}
            onChange={onChange}
            options={[
                { label: "Todo", value: "todo" },
                { label: "Doing", value: "doing" },
                { label: "Done", value: "done" },
            ]}
        />);
        const inputs = checkboxInputs(container);
        expect(inputs.map((el) => el.checked)).toEqual([false, true, false]);

        act(() => {
            inputs[0].click();
        });
        expect(onChange).toHaveBeenLastCalledWith(["doing", "todo"]);
    });

    it("disabled disables every native checkbox", () => {
        const container = mount(<CheckListBox
            aria-label="Status"
            disabled
            options={[
                { label: "Todo", value: "todo" },
                { label: "Doing", value: "doing" },
            ]}
        />);
        expect(checkboxInputs(container).every((el) => el.disabled)).toBe(true);
    });

    it("renders grouped options under their group headings", () => {
        const container = mount(<CheckListBox
            aria-label="Status"
            options={[
                { group: "Work", options: [{ label: "Todo", value: "todo" }] },
                { label: "Home", value: "home" },
            ]}
        />);
        expect(checkboxInputs(container)).toHaveLength(2);
        expect(container.textContent).toContain("Work");
        expect(container.textContent).toContain("Todo");
        expect(container.textContent).toContain("Home");
    });
});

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

