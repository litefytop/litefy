// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import InputErrorDemo from "../app/demos/input/error";
import PasswordErrorDemo from "../app/demos/password/error";
import TextareaErrorDemo from "../app/demos/textarea/error";
import SelectErrorDemo from "../app/demos/select/error";
import MultiSelectErrorDemo from "../app/demos/multi-select/error";
import CascaderErrorDemo from "../app/demos/cascader/error";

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

function setValue(element: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto = element instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")?.set;
  act(() => {
    setter?.call(element, value);
    element.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function errorText(container: HTMLElement): string {
  return container.querySelector('[role="alert"]')?.textContent ?? "";
}

function clickOption(container: HTMLElement, text: string) {
  const option = Array.from(container.querySelectorAll<HTMLElement>('[role="option"]')).find(
    (element) => element.textContent?.trim() === text,
  );
  expect(option).toBeDefined();
  act(() => {
    option?.click();
  });
}

async function flush(): Promise<void> {
  await act(async () => {
    await new Promise((resolve) => {
      setTimeout(resolve, 50);
    });
  });
}

describe("校验示例：正常值不报错，非法值时显示错误", () => {
  it("Input 输入不合法邮箱时报错，修正后清除", () => {
    const container = mount(<InputErrorDemo />);
    expect(errorText(container)).toBe("");
    const input = container.querySelector("input")!;
    setValue(input, "ada@");
    expect(errorText(container)).toBe("Enter a valid email address");
    setValue(input, "ada@example.com");
    expect(errorText(container)).toBe("");
  });

  it("Password 少于 8 位时报错，补足后清除", () => {
    const container = mount(<PasswordErrorDemo />);
    expect(errorText(container)).toBe("");
    const input = container.querySelector("input")!;
    setValue(input, "1234");
    expect(errorText(container)).toBe("Use at least 8 characters");
    setValue(input, "litefy-demo");
    expect(errorText(container)).toBe("");
  });

  it("Textarea 少于 20 字时报错，补足后清除", () => {
    const container = mount(<TextareaErrorDemo />);
    expect(errorText(container)).toBe("");
    const textarea = container.querySelector("textarea")!;
    setValue(textarea, "Hi");
    expect(errorText(container)).toBe("Message must be at least 20 characters");
    setValue(textarea, "This message is long enough.");
    expect(errorText(container)).toBe("");
  });

  it("Select 选择不支持的值时报错，切回后清除", async () => {
    const container = mount(<SelectErrorDemo />);
    expect(errorText(container)).toBe("");
    const trigger = container.querySelector<HTMLButtonElement>('[role="combobox"]')!;
    act(() => {
      trigger.click();
    });
    clickOption(container, "Svelte");
    await flush();
    const alert = container.querySelector('[role="alert"]')!;
    expect(alert.textContent).toBe("Svelte isn't supported yet");
    expect(alert.getAttribute("aria-hidden")).toBeNull();
    act(() => {
      trigger.click();
    });
    clickOption(container, "React");
    await flush();
    expect(errorText(container)).toBe("");
  });

  it("MultiSelect 超过 2 项时报错，减少后清除", () => {
    const container = mount(<MultiSelectErrorDemo />);
    expect(errorText(container)).toBe("");
    const trigger = container.querySelector<HTMLButtonElement>('[role="combobox"]')!;
    act(() => {
      trigger.click();
    });
    clickOption(container, "Carrot");
    const alert = container.querySelector('[role="alert"]')!;
    expect(alert.textContent).toBe("Choose up to 2 categories");
    expect(alert.getAttribute("aria-hidden")).toBeNull();
    clickOption(container, "Carrot");
    expect(errorText(container)).toBe("");
  });

  it("Cascader 选择不可用地区时报错，切回后清除", async () => {
    const container = mount(<CascaderErrorDemo />);
    expect(errorText(container)).toBe("");
    const trigger = container.querySelector<HTMLButtonElement>("button")!;
    act(() => {
      trigger.click();
    });
    clickOption(container, "California");
    clickOption(container, "San Francisco");
    await flush();
    const alert = container.querySelector('[role="alert"]')!;
    expect(alert.textContent).toBe("San Francisco isn't available");
    expect(alert.getAttribute("aria-hidden")).toBeNull();
    act(() => {
      trigger.click();
    });
    clickOption(container, "California");
    clickOption(container, "Los Angeles");
    await flush();
    expect(errorText(container)).toBe("");
  });
});