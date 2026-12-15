// @vitest-environment jsdom
// number-field / number-stepper 拆分后的渲染与交互自测
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { NumberField } from "../app/ui/skins/number-field";
import { NumberStepper } from "../app/ui/skins/number-stepper";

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

function getInput(container: HTMLElement): HTMLInputElement {
    const input = container.querySelector("input");
    if (!input) throw new Error("missing input");
    return input as HTMLInputElement;
}

function getButtons(container: HTMLElement): HTMLButtonElement[] {
    return [...container.querySelectorAll("button")];
}

describe("number-field 拆分自测", () => {
    it("NumberField 裸用：原生 number 输入 + 前后置插件槽渲染", () => {
        const container = mount(
            <NumberField prefix="$" suffix="USD" defaultValue={2026} max={999999} aria-label="Amount" />,
        );
        const input = getInput(container);
        expect(input.type).toBe("number");
        expect(input.value).toBe("2026");
        expect(input.getAttribute("aria-label")).toBe("Amount");
        expect(container.textContent).toContain("$");
        expect(container.textContent).toContain("USD");
    });

    it("NumberField 字段模式：label 进 Field 机制、data-invalid 生效", () => {
        const container = mount(<NumberField label="Quantity" defaultValue={1} min={1} max={99} />);
        const input = getInput(container);
        expect(input.type).toBe("number");
        expect(container.querySelector("[data-float]")).not.toBeNull();
        const invalid = mount(<NumberField label="Quantity" defaultValue={1} invalid />);
        expect(invalid.querySelector("[data-invalid]")).not.toBeNull();
        expect(getInput(invalid).getAttribute("aria-invalid")).toBe("true");
    });
});

describe("number-stepper 拆分自测", () => {
    it("三格壳：text 内核 spinbutton + 两侧步进钮，点 + 步进受 max 钳制", () => {
        const container = mount(
            <NumberStepper positiveInteger min={1} max={3} defaultValue={2} aria-label="Qty" />,
        );
        const input = getInput(container);
        expect(input.type).toBe("text");
        expect(input.getAttribute("role")).toBe("spinbutton");
        expect(input.getAttribute("aria-valuenow")).toBe("2");
        const [down, up] = getButtons(container);
        expect(down.getAttribute("aria-label")).toBe("Decrease");
        expect(up.getAttribute("aria-label")).toBe("Increase");
        act(() => {
            up.click();
        });
        expect(input.value).toBe("3");
        expect(up.disabled).toBe(true);
        act(() => {
            up.click();
        });
        expect(input.value).toBe("3");
        act(() => {
            down.click();
        });
        expect(input.value).toBe("2");
        expect(down.disabled).toBe(false);
    });

    it("positiveInteger 时 onValueChange 发 number；thousands 未聚焦显示千分位", () => {
        const onValueChange = vi.fn();
        const container = mount(
            <NumberStepper positiveInteger defaultValue={1234} max={99999} thousands onValueChange={onValueChange} />,
        );
        const input = getInput(container);
        expect(input.value).toBe("1,234");
        const [, up] = getButtons(container);
        act(() => {
            up.click();
        });
        expect(onValueChange).toHaveBeenCalledWith(1235);
        act(() => {
            input.focus();
        });
        expect(input.value).toBe("1235");
    });

    it("disabled：输入区与两钮同时禁用", () => {
        const container = mount(<NumberStepper defaultValue={1} disabled />);
        expect(getInput(container).disabled).toBe(true);
        for (const b of getButtons(container)) expect(b.disabled).toBe(true);
    });
});
