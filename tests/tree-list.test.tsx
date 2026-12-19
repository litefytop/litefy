// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { TreeList } from "../app/ui/skins/tree-list";
import type { TreeListConfig } from "../app/ui/components/tree-list";

vi.hoisted(() => {
  (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
});

function mount(node: React.ReactNode): HTMLElement {
  const container = document.createElement("div");
  document.body.append(container);
  act(() => {
    createRoot(container).render(node);
  });
  return container;
}

const items: TreeListConfig[] = [
  { type: "separator", label: "Workspace" },
  {
    label: "Projects",
    value: "projects",
    children: [
      { label: "Website", value: "website" },
      { label: "Mobile app", value: "mobile", disabled: true },
    ],
  },
  { label: "Docs", value: "docs", href: "#docs" },
];

describe("tree-list", () => {
  it("renders group headings and all children visible without any expand state", () => {
    const container = mount(<TreeList items={items} value="website" />);
    expect(container.textContent).toContain("Workspace");
    expect(container.textContent).toContain("Projects");
    expect(container.textContent).toContain("Website");
    expect(container.textContent).toContain("Mobile app");
    expect(container.textContent).toContain("Docs");
    expect(container.querySelector("[aria-expanded]")).toBeNull();
    expect(container.querySelector('[role="tree"]')).toBeNull();
    const heading = Array.from(container.querySelectorAll("div")).find(
      (node) => node.textContent?.trim() === "Projects",
    );
    expect(heading).not.toBeNull();
    expect(heading?.dataset.value).toBe("projects");
    const active = Array.from(container.querySelectorAll<HTMLButtonElement>("button")).find(
      (button) => button.textContent?.trim() === "Website",
    );
    expect(active?.dataset.active).toBe("true");
    expect(container.querySelector("button")?.textContent).toContain("Website");
  });

  it("calls onValueChange for enabled leaves and keeps disabled leaves inert", () => {
    const onValueChange = vi.fn();
    const container = mount(<TreeList items={items} onValueChange={onValueChange} />);
    const buttons = container.querySelectorAll<HTMLButtonElement>("button");
    const website = buttons[0];
    const mobile = buttons[1];
    expect(mobile.disabled).toBe(true);
    act(() => {
      website.click();
    });
    expect(onValueChange).toHaveBeenCalledWith("website");
    act(() => {
      mobile.click();
    });
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it("marks the active href leaf current and routes plain clicks through navigate", () => {
    const navigate = vi.fn();
    const container = mount(
      <TreeList items={[{ label: "Docs", value: "docs", href: "/docs" }]} value="docs" navigate={navigate} />,
    );
    const link = container.querySelector("a");
    expect(link?.getAttribute("aria-current")).toBe("page");
    const event = new MouseEvent("click", { bubbles: true, cancelable: true, button: 0 });
    act(() => {
      link?.dispatchEvent(event);
    });
    expect(event.defaultPrevented).toBe(true);
    expect(navigate).toHaveBeenCalledWith("/docs", expect.any(Object));
  });
});