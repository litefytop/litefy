// @vitest-environment jsdom
import { beforeAll, describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { Menu } from "../app/ui/components/menu";
import type { MenuConfig } from "../app/ui/components/menu";

vi.hoisted(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    const observerStub = function () { } as unknown as { new (): ResizeObserver };
    observerStub.prototype.observe = () => undefined;
    observerStub.prototype.unobserve = () => undefined;
    observerStub.prototype.disconnect = () => undefined;
    globalThis.ResizeObserver ??= observerStub;
});

beforeAll(() => {
    const proto = HTMLElement.prototype as unknown as Record<string, unknown>;
    proto.showPopover ??= function (this: HTMLElement) {
        (this as unknown as { __popoverOpen?: boolean }).__popoverOpen = true;
        this.dispatchEvent(new Event("toggle"));
    };
    proto.hidePopover ??= function (this: HTMLElement) {
        (this as unknown as { __popoverOpen?: boolean }).__popoverOpen = false;
        this.dispatchEvent(new Event("toggle"));
    };
    const realMatches = HTMLElement.prototype.matches;
    (proto as { matches: (selector: string) => boolean }).matches = function (this: HTMLElement, selector: string) {
        if (selector === ":popover-open")
            return Boolean((this as unknown as { __popoverOpen?: boolean }).__popoverOpen);
        return realMatches.call(this, selector);
    };
});

const items: MenuConfig[] = [
    {
        group: "Account",
        items: [
            { label: "Profile" },
            { label: "Preferences", children: [{ label: "Theme" }, { label: "Language" }] },
            { label: "Privacy", children: [{ label: "Blocked" }, { label: "Visibility" }] },
        ],
    },
];

function mount(node: React.ReactNode): HTMLElement {
    const container = document.createElement("div");
    document.body.append(container);
    act(() => {
        createRoot(container).render(node);
    });
    return container;
}

function hover(from: Element | null, to: Element): void {
    act(() => {
        if (from)
            from.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, relatedTarget: to }));
        to.dispatchEvent(new MouseEvent("mouseover", { bubbles: true, relatedTarget: from }));
    });
}

function subLabels(container: HTMLElement): string[] {
    const panel = container.querySelector<HTMLElement>("[popover]");
    if (!panel)
        return [];
    return Array.from(panel.querySelectorAll('[role="menuitem"]')).map((b) => b.textContent ?? "");
}

describe("Menu 二级菜单多入口切换", () => {
    it("悬停另一个带子菜单的项时切换子面板", () => {
        const container = mount(<Menu items={items} />);
        const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'));
        const pref = buttons.find((b) => b.textContent === "Preferences")!;
        const privacy = buttons.find((b) => b.textContent === "Privacy")!;
        hover(null, pref);
        expect(subLabels(container)).toEqual(["Theme", "Language"]);
        hover(pref, privacy);
        expect(subLabels(container)).toEqual(["Blocked", "Visibility"]);
    });
});