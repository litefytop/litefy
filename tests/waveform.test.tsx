// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { Waveform } from "../app/ui/skins/waveform";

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

function mount(node: React.ReactNode): { container: HTMLElement; unmount: () => void } {
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    act(() => {
        root.render(node);
    });
    return { container, unmount: () => act(() => root.unmount()) };
}

describe("Waveform 装饰波形", () => {
    it("按 bars 数量渲染竖条，根为 role=img 且带可访问名", () => {
        const { container, unmount } = mount(<Waveform bars={12} label="Recording" />);
        const root = container.querySelector<HTMLElement>('[role="img"]')!;
        expect(root.getAttribute("aria-label")).toBe("Recording");
        expect(root.querySelectorAll("[data-wave-bar]")).toHaveLength(12);
        expect(root.dataset.playing).toBe("false");
        unmount();
    });

    it("非 active 时保留静态帧且 scaleY 有下限", () => {
        const { container, unmount } = mount(<Waveform bars={8} />);
        const bars = container.querySelectorAll<HTMLElement>("[data-wave-bar]");
        bars.forEach((bar) => {
            const scale = Number(bar.style.transform.match(/scaleY\(([^)]+)\)/u)?.[1]);
            expect(scale).toBeGreaterThanOrEqual(0.15);
        });
        unmount();
    });

    it("相同 seed 得到相同静态序列，不同 seed 得到不同序列", () => {
        const a = mount(<Waveform bars={8} seed={1} />);
        const b = mount(<Waveform bars={8} seed={1} />);
        const c = mount(<Waveform bars={8} seed={3} />);
        const read = (container: HTMLElement) =>
            [...container.querySelectorAll<HTMLElement>("[data-wave-bar]")]
                .map((bar) => bar.style.transform)
                .join("|");
        expect(read(a.container)).toBe(read(b.container));
        expect(read(a.container)).not.toBe(read(c.container));
        a.unmount();
        b.unmount();
        c.unmount();
    });

    it("active 时发 data-playing=true", () => {
        const { container, unmount } = mount(<Waveform active bars={8} />);
        const root = container.querySelector<HTMLElement>('[role="img"]')!;
        expect(root.dataset.active).toBe("true");
        expect(root.dataset.playing).toBe("true");
        unmount();
    });
});
