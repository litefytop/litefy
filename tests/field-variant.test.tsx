// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { Cascader } from "../app/ui/skins/cascader";
import { Combobox, ComboboxField } from "../app/ui/skins/combobox";
import { DatePicker } from "../app/ui/skins/date-picker";
import { DateTimePicker } from "../app/ui/skins/date-time-picker";
import { DropdownSelect } from "../app/ui/skins/dropdown-select";
import { Field } from "../app/ui/skins/field";
import { Input } from "../app/ui/skins/input";
import { MultiSelect } from "../app/ui/skins/multi-select";
import { NativeSelect } from "../app/ui/skins/native-select";
import { NumberField } from "../app/ui/skins/number-field";
import { Password } from "../app/ui/skins/password";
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

function expectFlatFrame(frame: HTMLElement) {
  expect(frame.className).toContain("rounded-none");
  expect(frame.className).toContain("border-0");
  expect(frame.className).toContain("bg-transparent");
  expect(frame.className).not.toContain("rounded-md");
  expect(frame.className).not.toContain("border-frame");
  expect(frame.className).not.toContain("bg-background");
}

describe("字段扁平变体 variant=flat", () => {
  it.each([
    ["Input", <Input key="input" label="Label" variant="flat" />],
    ["Password", <Password key="password" label="Label" variant="flat" />],
    ["Textarea", <Textarea key="textarea" label="Label" variant="flat" />],
    ["NumberField", <NumberField key="number-field" label="Label" variant="flat" />],
    ["Select", <Select key="select" label="Label" options={options} variant="flat" />],
    ["NativeSelect", <NativeSelect key="native-select" label="Label" options={options} variant="flat" />],
    ["MultiSelect", <MultiSelect key="multi-select" label="Label" options={options} variant="flat" />],
    ["Cascader", <Cascader key="cascader" label="Label" tree={cascaderTree} variant="flat" />],
    ["Combobox", <Combobox key="combobox" label="Label" options={["Alpha", "Beta"]} variant="flat" />],
    ["DatePicker", <DatePicker key="date-picker" label="Label" variant="flat" />],
    ["DateTimePicker", <DateTimePicker key="date-time-picker" label="Label" variant="flat" />],
    ["Field", <Field key="field" label="Label" variant="flat">value</Field>],
  ])("%s 外壳去掉圆角、边框与默认背景，浮动标签不再补底色", (_name, node) => {
    const container = mount(node);
    const frame = container.querySelector<HTMLElement>("[role=group]")!;
    expect(frame).not.toBeNull();
    expectFlatFrame(frame);
    const label = frame.querySelector("label");
    if (label) {
      expect(label.className).not.toContain("bg-background");
    }
  });

  it("ComboboxField 值面去掉圆角、边框、背景与阴影，浮动标签不再补底色", () => {
    const container = mount(<ComboboxField label="Label" variant="flat" />);
    const input = container.querySelector<HTMLElement>('[role="combobox"]')!;
    expect(input).not.toBeNull();
    expectFlatFrame(input);
    expect(input.className).not.toContain("shadow-base");
    const label = container.querySelector<HTMLElement>('[role="group"] > span');
    expect(label).not.toBeNull();
    expect(label!.className).not.toContain("bg-background");
  });

  it("默认变体仍保留圆角描边与背景", () => {
    const container = mount(<Input label="Label" />);
    const frame = container.querySelector<HTMLElement>("[role=group]")!;
    expect(frame.className).toContain("rounded-md");
    expect(frame.className).toContain("border-frame");
    expect(frame.className).toContain("bg-background");
  });
});

describe("Select / DropdownSelect 的 className 落到触发钮", () => {
  it("Select className 覆盖触发钮高度、字号与内距，不再落在外壳上", () => {
    const container = mount(<Select label="Label" options={options} className="h-7 px-1 text-xs" />);
    const trigger = container.querySelector<HTMLElement>('button[role="combobox"]')!;
    expect(trigger.className).toContain("h-7");
    expect(trigger.className).toContain("px-1");
    expect(trigger.className).toContain("text-xs");
    expect(trigger.className).not.toContain("h-control");
    const shell = container.querySelector<HTMLElement>("[role=group]")!;
    expect(shell.className).not.toContain("h-7");
    expect(shell.className).not.toContain("px-1");
  });

  it("DropdownSelect className 覆盖触发钮，包裹层不再被 className 压扁", () => {
    const container = mount(<DropdownSelect options={options} className="h-7 text-xs" />);
    const trigger = container.querySelector<HTMLElement>('button[role="combobox"]')!;
    expect(trigger.className).toContain("h-7");
    expect(trigger.className).toContain("text-xs");
    expect(trigger.className).not.toContain("h-control");
    const wrapper = container.querySelector<HTMLElement>("[role=group]")!;
    expect(wrapper.className).toContain("inline-flex");
    expect(wrapper.className).not.toContain("h-7");
  });
});