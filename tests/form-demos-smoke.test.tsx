// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import BasicDemo from "../app/demos/form/basic";
import FieldsDemo from "../app/demos/form/fields";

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
  const elementProto = Element.prototype as unknown as Record<string, unknown>;
  elementProto.animate ??= function () {
    return { finished: Promise.resolve(), cancel() { /* noop */ } };
  };
  const htmlProto = HTMLElement.prototype as unknown as Record<string, unknown>;
  htmlProto.showPopover ??= function () { /* noop */ };
  htmlProto.hidePopover ??= function () { /* noop */ };
  htmlProto.togglePopover ??= function () { return true; };
  function resizeObserverStub() {
    return {
      observe() { /* noop */ },
      unobserve() { /* noop */ },
      disconnect() { /* noop */ },
    };
  }
  globalThis.ResizeObserver ??= resizeObserverStub as unknown as typeof ResizeObserver;
});

function mount(node: React.ReactNode): HTMLElement {
  const container = document.createElement("div");
  document.body.append(container);
  act(() => {
    createRoot(container).render(node);
  });
  return container;
}

async function flush(): Promise<void> {
  await act(async () => {
    await new Promise((resolve) => {
      setTimeout(resolve, 50);
    });
  });
}

describe("form demos interaction", () => {
  it("basic: submit empty shows field error text and refocus clears it", async () => {
    const container = mount(<BasicDemo />);
    const submit = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    act(() => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    });
    await flush();
    const alerts = Array.from(container.querySelectorAll("[role=alert]"));
    const texts = alerts.map((el) => el.textContent);
    expect(texts).toContain("Name is required");
    expect(texts).toContain("Password is required");
    // 错误覆层必须锚进字段根（Field 的孩子），而不是字段壳的兄弟节点——
    // 否则 absolute inset-0 漂到最近的远处定位祖先，整块预览区被覆层吞掉。
    for (const alert of alerts) {
      expect(alert.parentElement?.dataset.invalid).toBe("true");
    }
    const nameInput = container.querySelector('input[name="name"]') as HTMLInputElement;
    act(() => {
      nameInput.focus();
    });
    await flush();
    const alertAfterFocus = container.querySelector('[role="alert"]');
    expect(alertAfterFocus?.getAttribute("aria-hidden")).toBe("true");
  });

  it("fields: submit does not throw", async () => {
    const container = mount(<FieldsDemo />);
    const submit = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    act(() => {
      submit.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    });
    await flush();
    expect(container.querySelector("form")).not.toBeNull();
  });
});
