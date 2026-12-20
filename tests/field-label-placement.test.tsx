// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { Input } from "../app/ui/skins/input";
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

function frame(container: HTMLElement): HTMLElement {
  return container.querySelector<HTMLElement>("[role=group]")!;
}

function shell(container: HTMLElement): HTMLElement {
  return frame(container).parentElement!.parentElement!;
}

describe("字段标签位 labelPlacement", () => {
  it("默认 floating：label 在字段框内，空态占位由 label 承担", () => {
    const container = mount(<Input label="Email" placeholder="ignored" />);
    const label = frame(container).querySelector("label")!;
    expect(label).not.toBeNull();
    expect(label.textContent).toContain("Email");
    expect(shell(container).firstElementChild).not.toBe(label);
    expect(frame(container).dataset.float).toBe("down");
    expect(container.querySelector("input")!.getAttribute("placeholder")).toBeNull();
  });

  it("floating：单行框落底档按 --padding-snug 居中，多行域保持 py-3 首行对齐", () => {
    const input = mount(<Input label="Email" />);
    expect(frame(input).querySelector("label")!.className).toContain("translate-y-[var(--padding-snug)]");
    expect(frame(input).querySelector("label")!.className).toContain("pointer-events-none");
    const textarea = mount(<Textarea label="Message" />);
    const label = frame(textarea).querySelector("label")!;
    expect(label.className).toContain("translate-y-3");
    expect(label.className).not.toContain("translate-y-[var(--padding-snug)]");
  });

  it("top：label 渲染在字段框外上方并指向输入框，占位透传，框内不再有浮层 label", () => {
    const container = mount(<Input label="Email" labelPlacement="top" placeholder="you@example.com" />);
    const root = shell(container);
    const label = root.querySelector("label")!;
    const input = container.querySelector("input")!;
    expect(label.parentElement).toBe(root);
    expect(root.querySelector("[data-field-control]")?.previousElementSibling).toBe(label);
    expect(root.dataset.labelPlacement).toBe("top");
    expect(label.className).toContain("control-label");
    expect(frame(container).querySelector("label")).toBeNull();
    expect(label.getAttribute("for")).toBe(input.id);
    expect(input.getAttribute("placeholder")).toBe("you@example.com");
  });

  it("top：错误覆层仍锚在字段框内，不撑开外层布局", () => {
    const container = mount(
      <Input label="Email" labelPlacement="top" invalid error="At least 3 characters" />,
    );
    const alert = frame(container).querySelector<HTMLElement>("[role=alert]")!;
    const input = container.querySelector("input")!;
    expect(alert).not.toBeNull();
    expect(alert.className).toContain("absolute");
    expect(alert.className).toContain("inset-0");
    expect(input.getAttribute("aria-describedby")).toBe(alert.id);
    expect(input.getAttribute("aria-invalid")).toBe("true");
  });

  it("top：禁用态落在外壳根上供 label 变色", () => {
    const container = mount(<Input label="Email" labelPlacement="top" disabled />);
    expect(shell(container).dataset.disabled).toBe("true");
  });
});