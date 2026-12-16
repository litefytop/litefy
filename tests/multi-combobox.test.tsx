// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import Demo from "../app/demos/multi-combobox/basic";

vi.hoisted(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    HTMLElement.prototype.showPopover ??= () => undefined;
    HTMLElement.prototype.hidePopover ??= () => undefined;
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

function typeInto(input: HTMLInputElement, value: string): void {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    act(() => {
        setter?.call(input, value);
        input.dispatchEvent(new Event("input", { bubbles: true }));
    });
}

function click(el: Element): void {
    act(() => {
        el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    });
}

const triggerButton = (container: HTMLElement): HTMLButtonElement =>
    container.querySelector("button")!;

const triggerSummary = (container: HTMLElement): string =>
    triggerButton(container).querySelector("[data-empty], span:not([aria-hidden])")?.textContent ?? "";

const selectedRows = (container: HTMLElement): string[] =>
    Array.from(container.querySelectorAll("ul:not([role]) > li")).map((item) => item.textContent ?? "");

function optionByText(container: ParentNode, text: string): HTMLElement {
    const option = Array.from(container.querySelectorAll<HTMLElement>("li[role='option']")).find((item) => item.textContent?.includes(text));
    if (!option)
        throw new Error(`missing option ${text}`);
    return option;
}

function buttonByText(root: ParentNode, text: string): HTMLButtonElement {
    const button = Array.from(root.querySelectorAll<HTMLButtonElement>("button")).find((item) => item.textContent?.trim() === text);
    if (!button)
        throw new Error(`missing button ${text}`);
    return button;
}

describe("multi-combobox", () => {
    it("opens a plain summary trigger, picks from the panel and mirrors the count", () => {
        const container = mount(<Demo />);
        expect(triggerSummary(container)).toBe("Selected (2)");
        expect(Object.hasOwn(triggerButton(container).dataset, "empty")).toBe(false);
        click(triggerButton(container));
        const input = container.querySelector<HTMLInputElement>("input[role='combobox']");
        expect(input).toBeTruthy();
        typeInto(input!, "Barbara");
        click(optionByText(container, "Barbara Liskov"));
        expect(triggerSummary(container)).toBe("Selected (3)");
        expect(container.textContent).toContain("Selected (3)");
        expect(selectedRows(container).some((row) => row.includes("Barbara Liskov"))).toBe(true);
        expect(input!.value).toBe("");
    });

    it("removes from the panel row and clears the rest, updating the trigger summary", () => {
        const container = mount(<Demo />);
        click(triggerButton(container));
        const remove = container.querySelector<HTMLButtonElement>("[aria-label='Remove Ada Lovelace']");
        expect(remove).toBeTruthy();
        click(remove!);
        expect(triggerSummary(container)).toBe("Selected (1)");
        expect(selectedRows(container).every((row) => !row.includes("Ada Lovelace"))).toBe(true);
        click(buttonByText(container, "Clear"));
        expect(triggerSummary(container)).toBe("Select values");
        expect(Object.hasOwn(triggerButton(container).dataset, "empty")).toBe(true);
    });
});
