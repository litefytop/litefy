// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { CardSelectGroup } from "../app/ui/components/card-select";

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
    { label: "基础版", value: "basic" },
    { label: "专业版", value: "pro" },
    { label: "企业版", value: "enterprise" },
];

function inputsOf(container: HTMLElement): HTMLInputElement[] {
    return Array.from(container.querySelectorAll("input"));
}

describe("card-select", () => {
    it("非受控多项：点选后勾选保持不丢（回归：分组容器漏挂 ref 导致每次点击状态被清空）", () => {
        const container = mount(<CardSelectGroup mode="multiple" options={options} />);
        const first = inputsOf(container)[0];
        act(() => {
            first.click();
        });
        expect(first.checked).toBe(true);
        act(() => {
            inputsOf(container)[1].click();
        });
        expect(inputsOf(container).map((el) => el.checked)).toEqual([true, true, false]);
    });

    it("非受控多项：再次点击取消勾选", () => {
        const container = mount(
            <CardSelectGroup mode="multiple" options={options} defaultValue={["basic"]} />,
        );
        const first = inputsOf(container)[0];
        expect(first.checked).toBe(true);
        act(() => {
            first.click();
        });
        expect(first.checked).toBe(false);
    });

    it("非受控单项：点选后互斥且保持", () => {
        const container = mount(<CardSelectGroup options={options} />);
        act(() => {
            inputsOf(container)[1].click();
        });
        expect(inputsOf(container).map((el) => el.checked)).toEqual([false, true, false]);
        act(() => {
            inputsOf(container)[2].click();
        });
        expect(inputsOf(container).map((el) => el.checked)).toEqual([false, false, true]);
    });

    it("受控多项：onChange 回传完整数组", () => {
        const onChange = vi.fn();
        const container = mount(
            <CardSelectGroup mode="multiple" options={options} value={[]} onChange={onChange} />,
        );
        act(() => {
            inputsOf(container)[0].click();
        });
        expect(onChange).toHaveBeenLastCalledWith(["basic"]);
    });

    it("受控单项：onValueChange 回传选中值", () => {
        const onValueChange = vi.fn();
        const container = mount(
            <CardSelectGroup options={options} value="" onValueChange={onValueChange} />,
        );
        act(() => {
            inputsOf(container)[2].click();
        });
        expect(onValueChange).toHaveBeenLastCalledWith("enterprise");
    });
});
