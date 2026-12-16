// @vitest-environment jsdom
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
        observe() { }
        unobserve() { }
        disconnect() { }
    } as unknown as typeof ResizeObserver;
    if (typeof HTMLElement.prototype.showPopover !== "function") {
        HTMLElement.prototype.showPopover = function showPopover() {};
        HTMLElement.prototype.hidePopover = function hidePopover() {};
    }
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

function fireInput(input: HTMLInputElement, value: string, inputType?: string) {
    const setter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value",
    )!.set!;
    act(() => {
        setter.call(input, value);
        input.dispatchEvent(new InputEvent("input", { inputType, bubbles: true }));
    });
}

function ControlledHost({ onLog }: { onLog?: (v: number | string | undefined) => void }) {
    const [v, setV] = React.useState<number | string | undefined>(5);
    return (
        <NumberField
            value={v}
            onValueChange={(next: number | string | undefined) => {
                onLog?.(next);
                setV(next);
            }}
            aria-label="Amount"
        />
    );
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

    it("键盘提示：hint 浮泡渲染（kbd↑↓ + Step）且 aria-describedby 指向它", () => {
        const field = mount(<NumberField aria-label="Amount" />);
        const input = getInput(field);
        const tooltip = field.querySelector<HTMLElement>("[role='tooltip']");
        expect(tooltip).not.toBeNull();
        expect(tooltip!.textContent).toContain("Step");
        expect(input.getAttribute("aria-describedby")!.split(" ")).toContain(tooltip!.id);

        const stepper = mount(<NumberStepper aria-label="Qty" />);
        const sInput = getInput(stepper);
        const sTooltip = stepper.querySelector<HTMLElement>("[role='tooltip']");
        expect(sTooltip).not.toBeNull();
        expect(sInput.getAttribute("aria-describedby")!.split(" ")).toContain(sTooltip!.id);
        const merged = mount(<NumberField aria-describedby="custom-desc" />);
        expect(getInput(merged).getAttribute("aria-describedby")!.split(" ")).toEqual(
            expect.arrayContaining(["custom-desc"]),
        );
    });

    it("受控模式可清空：删除类操作发射 undefined，受控值同步为空", () => {
        const onLog = vi.fn();
        const container = mount(<ControlledHost onLog={onLog} />);
        const input = getInput(container);
        expect(input.value).toBe("5");
        fireInput(input, "", "deleteContentBackward");
        expect(onLog).toHaveBeenCalledWith(undefined);
        expect(input.value).toBe("");
        act(() => {
            input.blur();
        });
        expect(onLog).toHaveBeenCalledTimes(1);
        expect(input.value).toBe("");
    });

    it("非法中间态（insertText 空串）不误清受控值，继续输入可恢复", () => {
        const onLog = vi.fn();
        const container = mount(<ControlledHost onLog={onLog} />);
        const input = getInput(container);
        fireInput(input, "", "insertText");
        expect(onLog).not.toHaveBeenCalled();
        fireInput(input, "12", "insertText");
        expect(onLog).toHaveBeenCalledWith("12");
        expect(input.value).toBe("12");
        expect(onLog).not.toHaveBeenCalledWith(undefined);
    });

    it("粘贴非法内容视为有意清空；text 内核的 NumberStepper 清空直通", () => {
        const onLog = vi.fn();
        const container = mount(<ControlledHost onLog={onLog} />);
        fireInput(getInput(container), "", "insertFromPaste");
        expect(onLog).toHaveBeenCalledWith(undefined);

        const stepperLog = vi.fn();
        const stepper = mount(
            <NumberStepper defaultValue={7} onValueChange={stepperLog} aria-label="Qty" />,
        );
        fireInput(getInput(stepper), "", "deleteContentBackward");
        expect(stepperLog).toHaveBeenCalledWith(undefined);
        expect(getInput(stepper).value).toBe("");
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
