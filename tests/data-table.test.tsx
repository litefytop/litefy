// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import FilterDemo from "../app/demos/data-table/filter";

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

function click(el: Element): void {
    act(() => {
        el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    });
}

function mount(node: React.ReactNode): HTMLElement {
    const container = document.createElement("div");
    document.body.append(container);
    act(() => {
        createRoot(container).render(node);
    });
    return container;
}

function thByText(container: HTMLElement, text: string): HTMLElement {
    const th = Array.from(container.querySelectorAll<HTMLElement>("th")).find((item) => item.textContent?.includes(text));
    if (!th)
        throw new Error(`missing column ${text}`);
    return th;
}

function buttonByText(root: ParentNode, text: string): HTMLButtonElement {
    const button = Array.from(root.querySelectorAll<HTMLButtonElement>("button")).find((item) => item.textContent?.trim() === text);
    if (!button)
        throw new Error(`missing button ${text}`);
    return button;
}

function checkboxByText(root: ParentNode, text: string): HTMLInputElement {
    const label = Array.from(root.querySelectorAll<HTMLElement>("label")).find((item) => item.textContent?.trim() === text);
    const box = label?.querySelector<HTMLInputElement>('input[type="checkbox"]');
    if (!box)
        throw new Error(`missing checkbox ${text}`);
    return box;
}

function toggleValue(root: ParentNode, value: string): void {
    const box = checkboxByText(root, value);
    act(() => {
        box.click();
    });
}

function rowTexts(container: HTMLElement): string[] {
    return Array.from(container.querySelectorAll("tbody tr")).map((tr) => tr.textContent ?? "");
}

function typeInto(input: HTMLInputElement, value: string): void {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    act(() => {
        setter?.call(input, value);
        input.dispatchEvent(new Event("input", { bubbles: true }));
    });
}

function pressEnter(input: HTMLElement): void {
    act(() => {
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    });
}

describe("data-table", () => {
    it("confirm panel filters rows only after Apply, and Reset clears all rules at once", () => {
        const container = mount(<FilterDemo />);
        const statusTh = thByText(container, "Status");
        click(statusTh.querySelector("[aria-label='Filter Status']")!);
        toggleValue(statusTh, "Doing");
        expect(rowTexts(container)).toHaveLength(10);
        click(buttonByText(statusTh, "Apply"));
        expect(rowTexts(container)).toHaveLength(3);
        expect(rowTexts(container).some((row) => row.includes("Release notes"))).toBe(false);
        click(statusTh.querySelector("[aria-label='Filter Status']")!);
        click(buttonByText(statusTh, "Reset"));
        expect(rowTexts(container)).toHaveLength(10);
    });

    it("number panel: Reset clears applied conditions at once", () => {
        const container = mount(<FilterDemo />);
        const pointsTh = thByText(container, "Points");
        click(pointsTh.querySelector("[aria-label='Filter Points']")!);
        typeInto(pointsTh.querySelector<HTMLInputElement>("input[type='number']")!, "5");
        click(buttonByText(pointsTh, "Apply"));
        expect(rowTexts(container)).toHaveLength(5);
        click(pointsTh.querySelector("[aria-label='Filter Points']")!);
        click(buttonByText(pointsTh, "Reset"));
        expect(rowTexts(container)).toHaveLength(10);
    });

    it("text column filters through the multi combobox", () => {
        const container = mount(<FilterDemo />);
        const taskTh = thByText(container, "Task");
        click(taskTh.querySelector("[aria-label='Filter Task']")!);
        const input = taskTh.querySelector<HTMLInputElement>("input[role='combobox']");
        expect(input).toBeTruthy();
        typeInto(input!, "Design review");
        pressEnter(input!);
        expect(taskTh.textContent).toContain("Selected (1)");
        click(buttonByText(taskTh, "Apply"));
        expect(rowTexts(container)).toHaveLength(1);
        expect(rowTexts(container)[0]).toContain("Design review");
    });

    it("header click cycles asc → desc → none, and panel clicks do not sort", () => {
        const container = mount(<FilterDemo />);
        const pointsTh = thByText(container, "Points");
        expect(rowTexts(container)[0]).toContain("Design review");
        click(pointsTh.querySelector("[data-head-label]")!);
        expect(pointsTh.dataset.sorted).toBe("true");
        expect(rowTexts(container)[0]).toContain("Release notes");
        click(pointsTh.querySelector("[data-head-label]")!);
        expect(rowTexts(container)[0]).toContain("Ship release");
        click(pointsTh.querySelector("[aria-label='Filter Points']")!);
        expect(pointsTh.dataset.sorted).toBe("true");
        expect(pointsTh.querySelector("input[type='number']")).toBeTruthy();
        click(pointsTh.querySelector("[data-head-label]")!);
        expect(pointsTh.dataset.sorted).toBeUndefined();
        expect(rowTexts(container)[0]).toContain("Design review");
    });

    it("toolbar wraps its filter controls instead of forcing one row", () => {
        const container = mount(<FilterDemo />);
        const toolbar = container.querySelector("[aria-label='View']")!.parentElement!;
        expect(toolbar.className).toContain("flex-wrap");
        expect(toolbar.className).toContain("[&>[data-toolbar-extra]]:ms-auto");
        expect(toolbar.className).toContain("[&>[data-toolbar-extra]]:min-w-0");
        expect(toolbar.querySelector("[data-toolbar-extra]")).not.toBeNull();
    });

    it("column picker toggles visible columns", () => {
        const container = mount(<FilterDemo />);
        click(container.querySelector("[aria-label='View']")!);
        const ownerBox = checkboxByText(container, "Owner");
        act(() => {
            ownerBox.click();
        });
        expect(Array.from(container.querySelectorAll("th")).some((th) => th.textContent?.includes("Owner"))).toBe(false);
        act(() => {
            ownerBox.click();
        });
        expect(Array.from(container.querySelectorAll("th")).some((th) => th.textContent?.includes("Owner"))).toBe(true);
    });

    it("enum sort panel reorders the sequence from the handle keyboard", () => {
        const container = mount(<FilterDemo />);
        const statusTh = thByText(container, "Status");
        expect(rowTexts(container)[0]).toContain("Design review");
        click(statusTh.querySelector("[aria-label='Sort Status']")!);
        click(statusTh.querySelector("[aria-label='Sort descending']")!);
        expect(statusTh.dataset.sorted).toBe("true");
        expect(rowTexts(container)[0]).toContain("API integration");
        click(statusTh.querySelector("[aria-label='Sort Status']")!);
        click(statusTh.querySelector("[aria-label='Sort ascending']")!);
        expect(rowTexts(container)[0]).toContain("Design review");
        click(statusTh.querySelector("[aria-label='Sort Status']")!);
        const handles = Array.from(statusTh.querySelectorAll<HTMLElement>("[data-drag-handle]"));
        expect(handles.map((handle) => handle.getAttribute("aria-label"))).toEqual([
            "Doing, Drag to reorder",
            "Done, Drag to reorder",
            "Todo, Drag to reorder",
        ]);
        act(() => {
            handles[2].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }));
        });
        expect(statusTh.dataset.sorted).toBe("true");
        expect(rowTexts(container)[0]).toContain("Design review");
        expect(rowTexts(container)[9]).toContain("Audit tokens");
    });

    it("column picker reorders columns from the drag handle keyboard", () => {
        const container = mount(<FilterDemo />);
        click(container.querySelector("[aria-label='View']")!);
        const ownerHandle = Array.from(container.querySelectorAll<HTMLElement>("[data-drag-handle]"))
            .find((handle) => handle.getAttribute("aria-label")?.startsWith("Owner"));
        expect(ownerHandle).toBeTruthy();
        act(() => {
            ownerHandle!.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }));
        });
        const keys = Array.from(container.querySelectorAll<HTMLElement>("th[data-col]")).map((th) => th.dataset.col);
        expect(keys.slice(0, 2)).toEqual(["owner", "title"]);
    });

    it("number filter composes a between from greater-than and less-than condition rows", () => {
        const container = mount(<FilterDemo />);
        const pointsTh = thByText(container, "Points");
        click(pointsTh.querySelector("[aria-label='Filter Points']")!);
        const gtInput = pointsTh.querySelector<HTMLInputElement>("input[type='number'][aria-label='> Points']");
        expect(gtInput).toBeTruthy();
        typeInto(gtInput!, "5");
        click(buttonByText(pointsTh, "Apply"));
        expect(rowTexts(container)).toHaveLength(5);
        click(pointsTh.querySelector("[aria-label='Filter Points']")!);
        click(buttonByText(pointsTh, "Add condition"));
        const gteInput = pointsTh.querySelector<HTMLInputElement>("input[type='number'][aria-label='≥ Points']");
        expect(gteInput).toBeTruthy();
        typeInto(gteInput!, "13");
        click(buttonByText(pointsTh, "Apply"));
        expect(rowTexts(container)).toHaveLength(3);
        click(pointsTh.querySelector("[aria-label='Filter Points']")!);
        expect(pointsTh.querySelector<HTMLInputElement>("input[type='number'][aria-label='> Points']")!.value).toBe("5");
        expect(pointsTh.querySelector<HTMLInputElement>("input[type='number'][aria-label='≥ Points']")!.value).toBe("13");
        const selects = Array.from(pointsTh.querySelectorAll<HTMLSelectElement>("select"));
        expect(selects).toHaveLength(2);
        expect(selects[0].querySelector<HTMLOptionElement>("option[value='gte']")!.disabled).toBe(true);
        expect(selects[1].querySelector<HTMLOptionElement>("option[value='gt']")!.disabled).toBe(true);
        expect(selects[0].querySelector<HTMLOptionElement>("option[value='gt']")!.disabled).toBe(false);
    });
});
