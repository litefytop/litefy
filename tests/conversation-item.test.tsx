// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { ConversationItem } from "../app/ui/skins/conversation-item";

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

describe("conversation-item", () => {
    it("渲染标题、时间、摘要与尾部操作槽", () => {
        const container = mount(
            <ul>
                <ConversationItem
                    title="Untitled conversation"
                    time="Jul 15"
                    description="Sure — I can open a PR that swaps…"
                    action={<button type="button" data-testid="more">More</button>}
                />
            </ul>,
        );
        const item = container.querySelector("li");
        expect(item).not.toBeNull();
        expect(item?.textContent).toContain("Untitled conversation");
        expect(item?.textContent).toContain("Jul 15");
        expect(item?.textContent).toContain("Sure — I can open a PR that swaps…");
        expect(container.querySelector('[data-testid="more"]')).not.toBeNull();
        expect(item?.querySelector("button")?.disabled).toBe(false);
    });

    it("点击主按钮触发 onSelect，点击尾部操作槽不冒泡到 onSelect", () => {
        const onSelect = vi.fn();
        const onAction = vi.fn();
        const container = mount(
            <ul>
                <ConversationItem
                    title="Untitled conversation"
                    onSelect={onSelect}
                    action={<button type="button" onClick={onAction}>More</button>}
                />
            </ul>,
        );
        const buttons = container.querySelectorAll("button");
        const trigger = buttons[0];
        const action = buttons[1];
        act(() => {
            action.click();
        });
        expect(onAction).toHaveBeenCalledTimes(1);
        expect(onSelect).not.toHaveBeenCalled();
        act(() => {
            trigger.click();
        });
        expect(onSelect).toHaveBeenCalledTimes(1);
    });

    it("当前项标注 data-current 与 aria-current", () => {
        const container = mount(
            <ul>
                <ConversationItem title="A" current />
                <ConversationItem title="B" />
            </ul>,
        );
        const items = Array.from(container.querySelectorAll("li"));
        const buttons = Array.from(container.querySelectorAll("button"));
        expect(items[0].dataset.current).toBe("true");
        expect(items[1].dataset.current).toBe("false");
        expect(buttons[0].getAttribute("aria-current")).toBe("true");
        expect(buttons[1].getAttribute("aria-current")).toBeNull();
    });

    it("禁用时阻断 onSelect 且标注 data-disabled", () => {
        const onSelect = vi.fn();
        const container = mount(
            <ul>
                <ConversationItem title="A" disabled onSelect={onSelect} />
            </ul>,
        );
        const item = container.querySelector("li");
        const trigger = container.querySelector("button");
        expect(item?.dataset.disabled).toBe("true");
        expect(trigger?.disabled).toBe(true);
        act(() => {
            trigger?.click();
        });
        expect(onSelect).not.toHaveBeenCalled();
    });

    it("合并后的类串不超过 300 字符", () => {
        const container = mount(
            <ul>
                <ConversationItem title="A" />
                <ConversationItem title="B" current />
                <ConversationItem title="C" disabled />
            </ul>,
        );
        const triggers = Array.from(container.querySelectorAll("button"));
        for (const trigger of triggers) {
            expect((trigger.className ?? "").length).toBeLessThanOrEqual(300);
        }
        expect(triggers[1].className).not.toBe(triggers[0].className);
        expect(triggers[2].className).not.toBe(triggers[0].className);
    });
});