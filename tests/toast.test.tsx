// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Toaster } from "../app/ui/skins";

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
    elementProto.animate ??= function () {
        return {
            pause: () => undefined,
            play: () => undefined,
            cancel: () => undefined,
            finish: () => undefined,
        };
    };
});

let root: Root | null = null;
const containers: HTMLElement[] = [];

function mount(node: React.ReactNode): HTMLElement {
    const container = document.createElement("div");
    document.body.append(container);
    containers.push(container);
    act(() => {
        root = createRoot(container);
        root.render(node);
    });
    return container;
}

function toastNodes(container: HTMLElement): HTMLElement[] {
    return Array.from(container.querySelectorAll<HTMLElement>("[data-toast-id]"));
}

describe("toast", () => {
    afterEach(() => {
        act(() => {
            Toaster.dismiss();
            if (vi.isFakeTimers()) {
                vi.runAllTimers();
            }
        });
        act(() => {
            root?.unmount();
        });
        root = null;
        containers.splice(0).forEach((node) => node.remove());
        vi.useRealTimers();
    });

    it("点击固定暂停计时，再次点击按剩余时间续算并自动关闭", () => {
        vi.useFakeTimers();
        const container = mount(<Toaster />);
        const onClose = vi.fn();
        act(() => {
            Toaster.info({ content: "Saved", duration: 1000, onClose });
        });
        const toast = toastNodes(container)[0];
        expect(toast.querySelector("[data-progress]")).not.toBeNull();
        expect(Object.hasOwn(toast.dataset, "tapped")).toBe(false);

        act(() => {
            vi.advanceTimersByTime(400);
        });
        act(() => {
            toast.click();
        });
        expect(Object.hasOwn(toast.dataset, "tapped")).toBe(true);

        act(() => {
            vi.advanceTimersByTime(5000);
        });
        expect(toastNodes(container)).toHaveLength(1);
        expect(onClose).not.toHaveBeenCalled();

        act(() => {
            toast.click();
        });
        expect(Object.hasOwn(toast.dataset, "tapped")).toBe(false);
        act(() => {
            vi.advanceTimersByTime(500);
        });
        expect(toastNodes(container)).toHaveLength(1);
        act(() => {
            vi.advanceTimersByTime(100);
        });
        expect(onClose).toHaveBeenCalledWith({ type: "auto", id: expect.any(String) });
        act(() => {
            vi.advanceTimersByTime(10);
        });
        expect(onClose).toHaveBeenCalledWith({ type: "complete", id: expect.any(String) });
        expect(toastNodes(container)).toHaveLength(0);
    });

    it("固定卡不被新 toast 挤出可见集，也不参与折叠堆叠", () => {
        vi.useFakeTimers();
        const container = mount(<Toaster />);
        act(() => {
            Toaster.info({ content: "Pinned", duration: Infinity });
        });
        const pinned = toastNodes(container)[0];
        act(() => {
            pinned.click();
        });
        for (let index = 0; index < 4; index++) {
            act(() => {
                Toaster.info({ content: `Later ${index}`, duration: Infinity });
            });
        }
        const nodes = toastNodes(container);
        expect(nodes).toHaveLength(4);
        const pinnedNode = container.querySelector<HTMLElement>(`[data-toast-id="${pinned.dataset.toastId}"]`)!;
        expect(Object.hasOwn(pinnedNode.dataset, "tapped")).toBe(true);
        expect(Object.hasOwn(pinnedNode.dataset, "stacked")).toBe(false);
        expect(Object.hasOwn(pinnedNode.dataset, "depth")).toBe(false);
        expect(Object.hasOwn(nodes[0].dataset, "stacked")).toBe(false);
        expect(Object.hasOwn(nodes[1].dataset, "stacked")).toBe(true);
        expect(Object.hasOwn(nodes[2].dataset, "stacked")).toBe(true);
        expect(nodes[3].dataset.expanded).toBe("false");
    });

    it("键盘 Enter / Space 切换固定，关闭钮按键不触发固定", () => {
        vi.useFakeTimers();
        const container = mount(<Toaster />);
        act(() => {
            Toaster.info({ content: "Closable", duration: 5000, closable: true });
        });
        const toast = toastNodes(container)[0];
        const close = toast.querySelector("button")!;
        act(() => {
            close.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(Object.hasOwn(toast.dataset, "tapped")).toBe(false);
        act(() => {
            toast.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(Object.hasOwn(toast.dataset, "tapped")).toBe(true);
        act(() => {
            toast.dispatchEvent(new KeyboardEvent("keydown", { key: " ", bubbles: true }));
        });
        expect(Object.hasOwn(toast.dataset, "tapped")).toBe(false);
    });

    it("promise pending 无进度条，settle 后出现并开始计时", async () => {
        vi.useFakeTimers();
        let resolveTask: (value: string) => void = () => undefined;
        const task = () => new Promise<string>((resolve) => {
            resolveTask = resolve;
        });
        const container = mount(<Toaster />);
        act(() => {
            Toaster.promise(task, { loading: "Loading", success: "Done", error: "Failed" });
        });
        expect(toastNodes(container)[0].querySelector("[data-progress]")).toBeNull();
        await act(async () => {
            resolveTask("ok");
            await Promise.resolve();
        });
        const toast = toastNodes(container)[0];
        expect(toast.querySelector("[data-progress]")).not.toBeNull();
        expect(toast.textContent).toContain("Done");
    });
});