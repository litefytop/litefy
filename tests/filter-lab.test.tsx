// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import ApplyDemo from "../app/demos/filter-lab/apply";
import OperatorDemo from "../app/demos/filter-lab/operator";

/* jsdom 桩：Popover 的 popover API / 动效 / matchMedia / ResizeObserver / dialog。 */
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

function click(el: Element): void {
    act(() => {
        el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    });
}

function setInput(el: HTMLInputElement, value: string): void {
    act(() => {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
        setter.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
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

function checkRowByText(root: ParentNode, text: string): HTMLElement {
    const row = Array.from(root.querySelectorAll<HTMLElement>('[role="checkbox"]')).find((item) => (item.getAttribute("aria-label") ?? "").trim() === text);
    if (!row)
        throw new Error(`missing value ${text}`);
    return row;
}

function rowTexts(container: HTMLElement): string[] {
    return Array.from(container.querySelectorAll("tbody tr")).map((tr) => tr.textContent ?? "");
}

describe("filter-lab schemes", () => {
    it("apply-confirm panel filters rows only after Apply, and Reset clears the rule", () => {
        const container = mount(<ApplyDemo />);
        const statusTh = thByText(container, "Status");
        click(statusTh.querySelector("[aria-label='Filter Status']")!);
        click(checkRowByText(statusTh, "Doing"));
        expect(rowTexts(container)).toHaveLength(10);
        click(buttonByText(statusTh, "Apply"));
        expect(rowTexts(container)).toHaveLength(3);
        expect(rowTexts(container).some((row) => row.includes("Release notes"))).toBe(false);
        click(statusTh.querySelector("[aria-label='Filter Status']")!);
        click(buttonByText(statusTh, "Reset"));
        click(buttonByText(statusTh, "Apply"));
        expect(rowTexts(container)).toHaveLength(10);
    });

    it("operator column menu applies a contains condition", () => {
        const container = mount(<OperatorDemo />);
        const titleTh = thByText(container, "Task");
        click(titleTh.querySelector("[aria-label='Filter Task']")!);
        const value = Array.from(titleTh.querySelectorAll<HTMLInputElement>("input")).find((item) => item.getAttribute("aria-label") === "Value");
        expect(value).toBeTruthy();
        setInput(value!, "review");
        click(buttonByText(titleTh, "Apply"));
        const rows = rowTexts(container);
        expect(rows).toHaveLength(1);
        expect(rows[0]).toContain("Design review");
    });

    it("header click cycles asc → desc → none, and panel clicks do not sort", () => {
        const container = mount(<ApplyDemo />);
        const pointsTh = thByText(container, "Points");
        expect(rowTexts(container)[0]).toContain("Design review");
        click(pointsTh.querySelector("[data-head-label]")!);
        expect(pointsTh.dataset.sorted).toBe("true");
        expect(rowTexts(container)[0]).toContain("Release notes");
        click(pointsTh.querySelector("[data-head-label]")!);
        expect(rowTexts(container)[0]).toContain("Ship release");
        click(pointsTh.querySelector("[aria-label='Filter Points']")!);
        expect(pointsTh.dataset.sorted).toBe("true");
        expect(checkRowByText(pointsTh, "1")).toBeTruthy();
        click(pointsTh.querySelector("[data-head-label]")!);
        expect(pointsTh.dataset.sorted).toBeUndefined();
        expect(rowTexts(container)[0]).toContain("Design review");
    });
});
