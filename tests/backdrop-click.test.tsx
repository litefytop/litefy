// @vitest-environment jsdom
import { describe, expect, it, vi, beforeAll } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { Dialog } from "../app/ui/components/dialog";
import { Drawer } from "../app/ui/components/drawer";
import { Image } from "../app/ui/components/image";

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
    const observerStub = function (this: ResizeObserver) { } as unknown as {
        new (): ResizeObserver;
    };
    observerStub.prototype.observe = () => undefined;
    observerStub.prototype.unobserve = () => undefined;
    observerStub.prototype.disconnect = () => undefined;
    globalThis.ResizeObserver ??= observerStub;
    const fakeImages: HTMLImageElement[] = [];
    const realImage = window.Image.bind(window) as unknown as () => HTMLImageElement;
    const RecordingImage = function () {
        const el = realImage() as HTMLImageElement;
        fakeImages.push(el);
        return el;
    } as unknown as typeof Image;
    (globalThis as unknown as { Image: unknown }).Image = RecordingImage;
    (globalThis as { __fakeImages?: HTMLImageElement[] }).__fakeImages = fakeImages;
});

beforeAll(() => {
    HTMLElement.prototype.animate ??= (function () {
        return { finished: Promise.resolve(), cancel() { } };
    } as unknown as typeof HTMLElement.prototype.animate);
    HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
        this.setAttribute("open", "");
    };
    HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
        this.removeAttribute("open");
    };
});

function mount(node: React.ReactNode): HTMLElement {
    const container = document.createElement("div");
    document.body.append(container);
    act(() => {
        createRoot(container).render(node);
    });
    return container;
}

function fire(el: Element, type: "pointerdown" | "pointerup" | "click"): void {
    const Ctor = (window.PointerEvent ?? window.MouseEvent) as typeof MouseEvent;
    el.dispatchEvent(new Ctor(type, { bubbles: true, cancelable: true }));
}

describe("幕布点击关闭（按下 + 松开都在幕布才关）", () => {
    it("Dialog：内容里按下、幕布上松开（如选中文字拖出）不关闭", () => {
        const onOpenChange = vi.fn();
        const container = mount(<Dialog open onOpenChange={onOpenChange} title="t">
            <div data-testid="content">body</div>
        </Dialog>);
        const backdrop = container.querySelector("dialog")!;
        expect(backdrop.open).toBe(true);
        act(() => {
            fire(backdrop.querySelector("[data-testid=content]")!, "pointerdown");
            fire(backdrop, "pointerup");
            fire(backdrop, "click");
        });
        expect(onOpenChange).not.toHaveBeenCalled();
        expect(backdrop.open).toBe(true);
    });

    it("Dialog：幕布上按下、内容里松开不关闭", () => {
        const onOpenChange = vi.fn();
        const container = mount(<Dialog open onOpenChange={onOpenChange} title="t">
            <div data-testid="content">body</div>
        </Dialog>);
        const backdrop = container.querySelector("dialog")!;
        act(() => {
            fire(backdrop, "pointerdown");
            fire(backdrop.querySelector("[data-testid=content]")!, "pointerup");
            fire(backdrop, "click");
        });
        expect(onOpenChange).not.toHaveBeenCalled();
    });

    it("Dialog：按下与松开都在幕布上，点击关闭", () => {
        const onOpenChange = vi.fn();
        const container = mount(<Dialog open onOpenChange={onOpenChange} title="t">
            <div data-testid="content">body</div>
        </Dialog>);
        const backdrop = container.querySelector("dialog")!;
        act(() => {
            fire(backdrop, "pointerdown");
            fire(backdrop, "pointerup");
            fire(backdrop, "click");
        });
        expect(onOpenChange).toHaveBeenCalledTimes(1);
    });

    it("Drawer：内容里按下、stage 上松开不关闭；stage 上完整点击才关闭", () => {
        const onOpenChange = vi.fn();
        const container = mount(<Drawer open onOpenChange={onOpenChange} placement="right">
            <div data-testid="pane">pane</div>
        </Drawer>);
        const backdrop = container.querySelector("dialog")!;
        const stage = backdrop.firstElementChild!;
        act(() => {
            fire(backdrop.querySelector("[data-testid=pane]")!, "pointerdown");
            fire(stage, "pointerup");
            fire(stage, "click");
        });
        expect(onOpenChange).not.toHaveBeenCalled();
        act(() => {
            fire(stage, "pointerdown");
            fire(stage, "pointerup");
            fire(stage, "click");
        });
        expect(onOpenChange).toHaveBeenCalledTimes(1);
    });

    it("Image 缩放视图：内容里按下、幕布上松开不关闭；幕布完整点击关闭", () => {
        const container = mount(<Image src="a.png" fullSrc="b.png" alt="demo"/>);
        const fake = (globalThis as { __fakeImages?: EventTarget[] }).__fakeImages!;
        act(() => {
            fake.at(-1)?.dispatchEvent(new Event("load"));
        });
        const root = container.querySelector("[data-zoom=true]")!;
        act(() => {
            fire(root, "click");
        });
        const zoom = container.querySelector("dialog")!;
        expect(zoom.open).toBe(true);
        act(() => {
            fire(zoom.querySelector("img")!, "pointerdown");
            fire(zoom, "pointerup");
            fire(zoom, "click");
        });
        expect(zoom.open).toBe(true);
        act(() => {
            fire(zoom, "pointerdown");
            fire(zoom, "pointerup");
            fire(zoom, "click");
        });
        expect(zoom.open).toBe(false);
    });
});
