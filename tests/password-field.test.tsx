// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { Cascader } from "../app/ui/skins/cascader";
import { Combobox, ComboboxField } from "../app/ui/skins/combobox";
import { DatePicker } from "../app/ui/skins/date-picker";
import { datePickerClasses } from "../app/ui/skins/date-picker";
import { fieldAddonClasses, fieldPartClasses, fieldSuffixOverlayClasses, fieldTrailingClasses } from "../app/ui/skins/field";
import { filterComboboxClasses } from "../app/ui/skins/filter-combobox";
import { Input } from "../app/ui/skins/input";
import { MultiSelect } from "../app/ui/skins/multi-select";
import { NativeSelect } from "../app/ui/skins/native-select";
import { NumberField } from "../app/ui/skins/number-field";
import { Password } from "../app/ui/skins/password";
import { passwordPartClasses } from "../app/ui/skins/password";
import { Select } from "../app/ui/skins/select";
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

const options = [{ label: "Alpha", value: "alpha" }, { label: "Beta", value: "beta" }];
const cascaderTree = [{ label: "Alpha", value: "alpha", children: [{ label: "Beta", value: "beta" }] }];

function getFloat(container: HTMLElement): string | null {
    return container.querySelector<HTMLElement>("[data-float]")?.dataset.float ?? null;
}

function labelWrapperClasses(container: HTMLElement): string {
    const wrapper = container.querySelector<HTMLElement>("[data-labeled]")?.firstElementChild;
    const label = wrapper?.querySelector<HTMLElement>("label");
    return [wrapper?.className, label?.className].filter(Boolean).join(" ");
}

describe("字段控件浮动标签", () => {
    it("Password 非受控输入后失焦，data-float 仍为 up（标签不落回压住文字）", () => {
        const container = mount(<Password label="Password" name="password" />);
        const input = container.querySelector("input")!;
        expect(getFloat(container)).toBe("down");

        act(() => {
            input.dispatchEvent(new FocusEvent("focusin", { bubbles: true }));
        });
        act(() => {
            const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
            setter?.call(input, "secret");
            input.dispatchEvent(new Event("input", { bubbles: true }));
        });
        expect(getFloat(container)).toBe("up");

        act(() => {
            input.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
        });
        expect(getFloat(container)).toBe("up");
    });

    it("Password 显隐开关无 hover 外观反馈", () => {
        const container = mount(<Password label="Password" name="password" />);
        const toggle = container.querySelector("button")!;
        expect(toggle.className).not.toMatch(/hover:/u);
    });

    it("字段前后缀控件全部无 hover 外观反馈", () => {
        const classStrings = [
            fieldPartClasses.prefix,
            fieldPartClasses.suffix,
            fieldAddonClasses,
            fieldTrailingClasses,
            fieldSuffixOverlayClasses,
            passwordPartClasses.toggle,
            datePickerClasses.trailingClose,
            filterComboboxClasses.prefix,
            filterComboboxClasses.submit,
            filterComboboxClasses.cancel,
            filterComboboxClasses.clear,
        ];
        for (const className of classStrings) {
            expect(className).not.toMatch(/hover:/u);
        }
    });

    it("Password 清空后失焦，标签落回值线", () => {
        const container = mount(<Password label="Password" defaultValue="secret" name="password" />);
        const input = container.querySelector("input")!;
        expect(getFloat(container)).toBe("up");
        act(() => {
            const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
            setter?.call(input, "");
            input.dispatchEvent(new Event("input", { bubbles: true }));
        });
        expect(getFloat(container)).toBe("down");
    });

    it.each([
        ["Input", <Input key="input" label="Label" />],
        ["Password", <Password key="password" label="Label" />],
        ["Textarea", <Textarea key="textarea" label="Label" />],
        ["Select", <Select key="select" label="Label" options={options} />],
        ["NativeSelect", <NativeSelect key="native-select" label="Label" options={options} />],
        ["MultiSelect", <MultiSelect key="multi-select" label="Label" options={options} />],
        ["Cascader", <Cascader key="cascader" label="Label" tree={cascaderTree} />],
        ["NumberField", <NumberField key="number-field" label="Label" />],
        ["Combobox", <Combobox key="combobox" label="Label" options={["Alpha", "Beta"]} />],
        ["ComboboxField", <ComboboxField key="combobox-field" label="Label" />],
        ["DatePicker", <DatePicker key="date-picker" label="Label" />],
    ])("%s 的浮动标签挂定位类（absolute）", (_name, node) => {
        const container = mount(node);
        expect(labelWrapperClasses(container)).toContain("absolute");
    });
});