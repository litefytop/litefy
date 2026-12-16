// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Ellipsis, Table } from "../app/ui/skins";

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
    globalThis.ResizeObserver ??= class {
        observe() { }
        unobserve() { }
        disconnect() { }
    } as unknown as typeof ResizeObserver;
});

const originalScrollWidth = Object.getOwnPropertyDescriptor(Element.prototype, "scrollWidth");
const originalClientWidth = Object.getOwnPropertyDescriptor(Element.prototype, "clientWidth");
let overflowing = false;

beforeEach(() => {
    overflowing = false;
    Object.defineProperty(Element.prototype, "scrollWidth", {
        configurable: true,
        get(this: Element) {
            return overflowing && (this as HTMLElement).dataset.ellipsisContent !== undefined ? 400 : 0;
        },
    });
    Object.defineProperty(Element.prototype, "clientWidth", {
        configurable: true,
        get(this: Element) {
            return (this as HTMLElement).dataset.ellipsisContent !== undefined ? 200 : 0;
        },
    });
});

afterEach(() => {
    if (originalScrollWidth)
        Object.defineProperty(Element.prototype, "scrollWidth", originalScrollWidth);
    if (originalClientWidth)
        Object.defineProperty(Element.prototype, "clientWidth", originalClientWidth);
    document.body.innerHTML = "";
});

function mount(node: React.ReactNode): { container: HTMLElement; root: Root } {
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    act(() => {
        root.render(node);
    });
    return { container, root };
}

function triggerOf(container: ParentNode): HTMLButtonElement | null {
    return container.querySelector<HTMLButtonElement>("[data-ellipsis-trigger]");
}

describe("Ellipsis", () => {
    it("renders plain text with no trigger when the content fits", () => {
        const { container } = mount(<Ellipsis>Short summary</Ellipsis>);
        const root = container.querySelector<HTMLElement>("[data-ellipsis]");
        expect(root?.dataset.truncated).toBeUndefined();
        expect(triggerOf(container)).toBeNull();
        expect(container.querySelector("[data-ellipsis-body]")).toBeNull();
        expect(container.textContent).toBe("Short summary");
    });

    it("reveals the trigger only while truncated and opens the full text panel on click", () => {
        overflowing = true;
        const text = "Walked through the updated dashboard wireframes with the design team.";
        const { container } = mount(<Ellipsis>{text}</Ellipsis>);
        const root = container.querySelector<HTMLElement>("[data-ellipsis]");
        expect(root?.dataset.truncated).toBeDefined();
        const trigger = triggerOf(container);
        expect(trigger?.textContent).toBe("View full text");
        expect(trigger?.getAttribute("aria-haspopup")).toBe("dialog");
        expect(trigger?.getAttribute("aria-expanded")).toBe("false");
        expect(trigger?.dataset.anchorName).toBeDefined();
        expect(container.querySelector("[data-ellipsis-body]")).toBeNull();
        act(() => {
            trigger?.focus();
        });
        act(() => {
            trigger?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
        });
        expect(trigger?.getAttribute("aria-expanded")).toBe("true");
        const dialog = container.querySelector<HTMLElement>('[role="dialog"]');
        const body = container.querySelector<HTMLElement>("[data-ellipsis-body]");
        expect(body?.textContent).toBe(text);
        expect(dialog?.getAttribute("aria-labelledby")).toBe(trigger?.id);
        expect(dialog?.getAttribute("tabindex")).toBe("-1");
        expect(container.querySelector("[data-ellipsis-body]")?.parentElement).toBe(dialog);
        act(() => {
            dialog?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
        });
        expect(trigger?.getAttribute("aria-expanded")).toBe("false");
        expect(container.querySelector("[data-ellipsis-body]")).toBeNull();
        expect(document.activeElement).toBe(trigger);
    });

    it("supports controlled open state and a custom label", () => {
        const onOpenChange = vi.fn();
        const { container } = mount(<Ellipsis label="查看全文" open onOpenChange={onOpenChange}>Short summary</Ellipsis>);
        const trigger = triggerOf(container);
        expect(trigger?.textContent).toBe("查看全文");
        expect(trigger?.getAttribute("aria-expanded")).toBe("true");
        expect(container.querySelector("[data-ellipsis-body]")?.textContent).toBe("Short summary");
        act(() => {
            trigger?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
        });
        expect(onOpenChange).toHaveBeenCalledWith(false);
        expect(container.querySelector("[data-ellipsis-body]")?.textContent).toBe("Short summary");
    });

    it("expands and collapses in place in inline mode", () => {
        overflowing = true;
        const text = "Inline expanding summary that wraps onto several lines inside its host.";
        const { container } = mount(<Ellipsis mode="inline" collapseLabel="收起">{text}</Ellipsis>);
        const root = container.querySelector<HTMLElement>("[data-ellipsis]");
        expect(root?.dataset.collapsed).toBeDefined();
        expect(root?.dataset.expanded).toBeUndefined();
        const content = container.querySelector<HTMLElement>("[data-ellipsis-content]");
        const trigger = triggerOf(container);
        expect(trigger?.textContent).toBe("View full text");
        expect(trigger?.getAttribute("aria-expanded")).toBe("false");
        expect(trigger?.getAttribute("aria-controls")).toBe(content?.id);
        expect(trigger?.getAttribute("aria-haspopup")).toBeNull();
        expect(trigger?.dataset.anchorName).toBeUndefined();
        expect(container.querySelector('[role="dialog"]')).toBeNull();
        act(() => {
            trigger?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
        });
        expect(root?.dataset.expanded).toBeDefined();
        expect(root?.dataset.collapsed).toBeUndefined();
        expect(trigger?.textContent).toBe("收起");
        expect(trigger?.getAttribute("aria-expanded")).toBe("true");
        expect(container.querySelector('[role="dialog"]')).toBeNull();
        expect(container.querySelector("[data-ellipsis-body]")).toBeNull();
        act(() => {
            trigger?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
        });
        expect(root?.dataset.collapsed).toBeDefined();
        expect(trigger?.textContent).toBe("View full text");
        expect(trigger?.getAttribute("aria-expanded")).toBe("false");
    });

    it("supports controlled open state in inline mode", () => {
        overflowing = true;
        const onOpenChange = vi.fn();
        const { container } = mount(<Ellipsis mode="inline" open={false} onOpenChange={onOpenChange}>Short summary</Ellipsis>);
        const trigger = triggerOf(container);
        act(() => {
            trigger?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
        });
        expect(onOpenChange).toHaveBeenCalledWith(true);
        expect(container.querySelector<HTMLElement>("[data-ellipsis]")?.dataset.expanded).toBeUndefined();
    });

    it("is reused by Table collapse columns", () => {
        overflowing = true;
        const summary = "Cover the keyboard paths for column reordering and row selection.";
        const columns = [
            { key: "id" as const, header: "ID" },
            { key: "summary" as const, header: "Summary", collapse: true },
        ];
        const rows = [{ id: "1", summary }];
        const { container, root } = mount(<Table data={rows} columns={columns}/>);
        const trigger = triggerOf(container.querySelector("tbody") ?? container);
        expect(trigger).not.toBeNull();
        act(() => {
            trigger?.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
        });
        expect(container.querySelector("[data-ellipsis-body]")?.textContent).toBe(summary);
        act(() => {
            root.unmount();
        });
        overflowing = false;
        const plain = mount(<Table data={rows} columns={columns}/>);
        expect(triggerOf(plain.container)).toBeNull();
        expect(plain.container.querySelector("tbody")?.textContent).toContain(summary);
    });
});