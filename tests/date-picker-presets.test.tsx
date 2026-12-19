// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { DatePicker } from "../app/ui/skins/date-picker";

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
        observe() { }
        unobserve() { }
        disconnect() { }
    } as unknown as typeof ResizeObserver;
    HTMLElement.prototype.showPopover ??= () => undefined;
    HTMLElement.prototype.hidePopover ??= () => undefined;
});

function mount(node: React.ReactNode): HTMLElement {
    const container = document.createElement("div");
    document.body.append(container);
    act(() => {
        createRoot(container).render(node);
    });
    return container;
}

describe("date-picker range presets", () => {
    it("区间快捷方式保持原样渲染", () => {
        const today = new Date(2026, 11, 18);
        const container = mount(
            <DatePicker
                mode="range"
                label="Date range"
                presets={[
                    { label: "Today", value: { start: today, end: today } },
                    { label: "Last 7 days", value: { start: new Date(2026, 11, 12), end: today } },
                ]}
            />,
        );
        const trigger = container.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]') ?? container.querySelector<HTMLButtonElement>("button");
        act(() => {
            trigger!.click();
        });
        const presetTexts = Array.from(container.querySelectorAll("button")).map((button) => button.textContent?.trim());
        expect(presetTexts).toContain("Today");
        expect(presetTexts).toContain("Last 7 days");
        const popover = container.querySelector<HTMLElement>("[data-open]");
        expect(popover).not.toBeNull();
        expect(popover?.className ?? "").not.toContain("max-h-64");
        expect(container.innerHTML).not.toContain("max-sm:");
        expect(container.innerHTML).not.toContain("flex-wrap");
    });
});