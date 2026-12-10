// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import Demo from "../app/demos/multi-combobox/basic";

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

const selectedRows = (container: HTMLElement): string[] =>
    Array.from(container.querySelectorAll("ul:not([role]) > li")).map((item) => item.textContent ?? "");

function buttonByText(root: ParentNode, text: string): HTMLButtonElement {
    const button = Array.from(root.querySelectorAll<HTMLButtonElement>("button")).find((item) => item.textContent?.trim() === text);
    if (!button)
        throw new Error(`missing button ${text}`);
    return button;
}

describe("multi-combobox", () => {
    it("moves a picked candidate into the selected list, not into the input", () => {
        const container = mount(<Demo />);
        const input = container.querySelector<HTMLInputElement>("input[role='combobox']");
        expect(input).toBeTruthy();
        typeInto(input!, "Barbara");
        const option = Array.from(container.querySelectorAll<HTMLElement>("li[role='option']")).find((item) => item.textContent?.includes("Barbara Liskov"));
        expect(option).toBeTruthy();
        click(option!);
        expect(container.textContent).toContain("Selected (2)");
        expect(selectedRows(container).some((row) => row.includes("Barbara Liskov"))).toBe(true);
        expect(input!.value).toBe("");
    });

    it("removes a single value from its row and clears the rest", () => {
        const container = mount(<Demo />);
        const remove = container.querySelector<HTMLButtonElement>("[aria-label='Remove Ada Lovelace']");
        expect(remove).toBeTruthy();
        click(remove!);
        expect(container.textContent).not.toContain("Selected (");
        const input = container.querySelector<HTMLInputElement>("input[role='combobox']")!;
        typeInto(input, "Grace");
        const option = Array.from(container.querySelectorAll<HTMLElement>("li[role='option']")).find((item) => item.textContent?.includes("Grace Hopper"));
        click(option!);
        expect(container.textContent).toContain("Selected (1)");
        click(buttonByText(container, "Clear"));
        expect(container.textContent).not.toContain("Selected (");
    });
});
