// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import ComboboxVirtualDemo from "../app/demos/combobox/virtual";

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

function keydown(el: Element, key: string): void {
    act(() => {
        el.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    });
}

describe("combobox virtual scrolling", () => {
    it("renders only the visible window and pins rows to the fixed 45px height", () => {
        const container = mount(<ComboboxVirtualDemo />);
        const input = container.querySelector<HTMLInputElement>("input[role='combobox']");
        expect(input).toBeTruthy();
        keydown(input!, "ArrowDown");
        const options = container.querySelectorAll("li[role='option']");
        // 窗口 = visibleCount 5 + overscan 5，而不是全量 500 条
        expect(options.length).toBe(10);
        // 虚拟行类固定 45px，不走密度令牌
        expect(options[0]!.className).toContain("h-[45px]");
        // 占位 padding 按行距像素数学铺：尾部 = (500 - 10) × 45
        const list = container.querySelector("[role='listbox'] ul") as HTMLElement | null;
        expect(list).toBeTruthy();
        expect(list!.style.paddingBottom).toBe("22050px");
    });

    it("keyboard highlight lands in the rendered window", () => {
        const container = mount(<ComboboxVirtualDemo />);
        const input = container.querySelector<HTMLInputElement>("input[role='combobox']");
        expect(input).toBeTruthy();
        keydown(input!, "ArrowDown");
        keydown(input!, "ArrowDown");
        const highlighted = container.querySelector("li[data-highlighted='true']");
        expect(highlighted).toBeTruthy();
        expect(highlighted!.id).toMatch(/-0$/u);
        expect(container.querySelector("[role='listbox']")!.getAttribute("aria-activedescendant")).toBe(highlighted!.id);
    });

    it("typing wakes the panel from the closed state", () => {
        const container = mount(<ComboboxVirtualDemo />);
        const input = container.querySelector<HTMLInputElement>("input[role='combobox']");
        expect(input).toBeTruthy();
        // 不点击、不按方向键，直接键入即唤起面板
        const el = input!;
        act(() => {
            const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")!.set!;
            setter.call(el, "00");
            el.dispatchEvent(new Event("input", { bubbles: true }));
        });
        const options = container.querySelectorAll("li[role='option']");
        expect(options.length).toBe(10);
        // 过滤结果从顶部开始显示
        expect(options[0]!.textContent).toBe("Item 001");
        expect(input!.getAttribute("aria-expanded")).toBe("true");
    });
});
