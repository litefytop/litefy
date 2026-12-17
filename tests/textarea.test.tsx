// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { Textarea } from "../app/ui/skins/textarea";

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

describe("Textarea 宽度", () => {
    it("块级控件默认撑满容器，字段根与 chrome root 都不带 20rem 上限", () => {
        const container = mount(<Textarea label="Message" description="Help" />);
        const field = container.querySelector<HTMLElement>("[role=group]")!;
        const chromeRoot = field.parentElement!.parentElement!;
        expect(field.className).toContain("w-full");
        expect(field.className).toContain("min-w-0");
        expect(field.className).toContain("max-w-none");
        expect(field.className).not.toContain("max-w-[20rem]");
        expect(chromeRoot.className).toContain("max-w-none");
        expect(chromeRoot.className).not.toContain("max-w-[20rem]");
    });

    it("消费方传入 className 仍可收窄宽度", () => {
        const container = mount(<Textarea label="Message" className="max-w-60" />);
        const field = container.querySelector<HTMLElement>("[role=group]")!;
        expect(field.className).toContain("max-w-60");
        expect(field.className).not.toContain("max-w-none");
    });
});