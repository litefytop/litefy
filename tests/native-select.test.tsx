// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { NativeSelect } from "../app/ui/skins/native-select";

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

const options = [
    { group: "Frontend", options: [{ label: "React", value: "react" }, { label: "Vue", value: "vue" }] },
    { label: "Node.js", value: "node" },
];

function getFloat(container: HTMLElement): string | null {
    return container.querySelector<HTMLElement>("[data-float]")?.dataset.float ?? null;
}

function getSelect(container: HTMLElement): HTMLSelectElement {
    const select = container.querySelector("select");
    if (!select)
        throw new Error("missing select");
    return select as HTMLSelectElement;
}

describe("native-select", () => {
    it("值命中选项时 data-float=up（非受控 defaultValue）", () => {
        const container = mount(<NativeSelect options={options} defaultValue="vue" label="Tech" />);
        expect(getFloat(container)).toBe("up");
        expect(getSelect(container).value).toBe("vue");
    });

    it("值命中选项时 data-float=up（受控 value）", () => {
        const container = mount(<NativeSelect options={options} value="node" onValueChange={() => {}} label="Tech" />);
        expect(getFloat(container)).toBe("up");
        expect(getSelect(container).value).toBe("node");
    });

    it("无默认值 → 标签落回值线且 selectedIndex=-1 空白显示（蓝图 components/native-select.md 第 9 条）", () => {
        const container = mount(<NativeSelect options={options} label="Tech" />);
        expect(getFloat(container)).toBe("down");
        expect(getSelect(container).selectedIndex).toBe(-1);
    });

    it("defaultValue 不在 options 中 → 同上空白显示", () => {
        const container = mount(<NativeSelect options={options} defaultValue="nope" label="Tech" />);
        expect(getFloat(container)).toBe("down");
        expect(getSelect(container).selectedIndex).toBe(-1);
    });

    it('受控 value="" → 空白显示且 selectedIndex=-1', () => {
        const container = mount(<NativeSelect options={options} value="" onValueChange={() => {}} label="Tech" />);
        expect(getFloat(container)).toBe("down");
        expect(getSelect(container).selectedIndex).toBe(-1);
    });
});
