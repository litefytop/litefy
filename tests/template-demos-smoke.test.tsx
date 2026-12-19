// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import AdminDemo from "../app/demos/templates/admin/demo";
import AnalyticsDemo from "../app/demos/templates/dashboard-analytics/demo";
import FinanceDemo from "../app/demos/templates/dashboard-finance/demo";
import DashboardDemo from "../app/demos/templates/dashboard/demo";
import ConversationSidebarDemo from "../app/demos/templates/conversation-sidebar/demo";
import DockedSidebarDemo from "../app/demos/templates/docked-sidebar/demo";
import FilterTableDemo from "../app/demos/templates/filter-table/demo";
import FilterTableFloatingDemo from "../app/demos/templates/filter-table-floating/demo";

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
    return { finished: Promise.resolve(), cancel() { } };
  };
  const htmlProto = HTMLElement.prototype as unknown as Record<string, unknown>;
  htmlProto.showPopover ??= function () { };
  htmlProto.hidePopover ??= function () { };
  htmlProto.togglePopover ??= function () { return true; };
  function resizeObserverStub() {
    return {
      observe() { },
      unobserve() { },
      disconnect() { },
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

describe("template pages render", () => {
  it("overview dashboard keeps its stat row and activity list", () => {
    const container = mount(<DashboardDemo />);
    expect(container.textContent).toContain("Sessions");
    expect(container.textContent).toContain("Recent activity");
  });

  it("analytics dashboard mounts both charts and the range control", () => {
    const container = mount(<AnalyticsDemo />);
    expect(container.querySelectorAll("svg").length).toBeGreaterThanOrEqual(6);
    expect(container.textContent).toContain("Product analytics");
    expect(container.textContent).toContain("Traffic by channel");
    expect(container.textContent).toContain("30 days");
  });

  it("finance dashboard mounts the bridge and stacked bookings", () => {
    const container = mount(<FinanceDemo />);
    expect(container.textContent).toContain("Recurring revenue bridge");
    expect(container.textContent).toContain("Bookings by type");
    expect(container.querySelectorAll("svg").length).toBeGreaterThanOrEqual(5);
  });

  it("admin console lists members and switches sections", () => {
    const container = mount(<AdminDemo />);
    expect(container.textContent).toContain("Members");
    expect(container.textContent).toContain("Ada Lovelace");
    expect(container.textContent).toContain("Roles");
    expect(container.textContent).toContain("Audit log");
    const table = container.querySelector("table");
    expect(table).not.toBeNull();
  });

  it("conversation sidebar switches threads and toggles the sidebar in flow", () => {
    const container = mount(<ConversationSidebarDemo />);
    expect(container.textContent).toContain("Q4 launch narrative");
    expect(container.textContent).toContain("Onboarding checklist");
    expect(container.querySelector<HTMLElement>("aside")?.dataset.open).toBe("true");
    const thread = Array.from(container.querySelectorAll<HTMLButtonElement>("ul button")).find(
      (button) => button.textContent?.includes("Pricing page rewrite"),
    );
    act(() => {
      thread?.click();
    });
    expect(container.querySelector("h2")?.textContent).toBe("Pricing page rewrite");
    const toggle = container.querySelector<HTMLButtonElement>('button[aria-label="Hide conversations"]');
    act(() => {
      toggle?.click();
    });
    expect(container.querySelector<HTMLElement>("aside")?.dataset.open).toBe("false");
    expect(container.querySelector('button[aria-label="Show conversations"]')).not.toBeNull();
  });

  it("non-collapsing sidebar keeps the expanded shell sidebar and updates the page from the tree list", () => {
    const container = mount(<DockedSidebarDemo />);
    expect(container.textContent).toContain("Northwind Studio");
    expect(container.textContent).toContain("Ada Lovelace");
    expect(container.querySelector("h2")?.textContent).toBe("Overview");
    expect(container.querySelector<HTMLElement>("aside")?.dataset.open).toBe("true");
    expect(container.querySelector('aside [role="treeitem"]')).toBeNull();
    expect(container.textContent).toContain("Brand refresh");
    const page = Array.from(container.querySelectorAll<HTMLButtonElement>("aside button")).find(
      (button) => button.textContent?.trim() === "Members",
    );
    act(() => {
      page?.click();
    });
    expect(container.querySelector("h2")?.textContent).toBe("Members");
    expect(container.querySelector('button[aria-label="Hide sidebar"]')).toBeNull();
    expect(container.querySelector('button[aria-label="Show sidebar"]')).toBeNull();
  });

  it("filter table collapses uncommon fields and applies / resets lab request filters", () => {
    const container = mount(<FilterTableDemo />);
    expect(container.textContent).toContain("Lab requests");
    expect(container.textContent).toContain("Showing 1–5 of 14 requests");
    expect(container.querySelectorAll("tbody tr")).toHaveLength(5);
    const toggle = Array.from(container.querySelectorAll("button")).find((button) =>
      button.textContent?.includes("More filters"),
    );
    expect(toggle?.getAttribute("aria-expanded")).toBe("false");
    expect(toggle?.className).not.toContain("hover:bg-");
    const collapseRoot = toggle?.closest<HTMLElement>("[data-reverse]");
    expect(collapseRoot?.dataset.reverse).toBe("true");
    expect(collapseRoot?.firstElementChild?.tagName.toLowerCase()).toBe("section");
    expect(collapseRoot?.lastElementChild).toBe(toggle);
    expect(toggle?.lastElementChild?.tagName.toLowerCase()).toBe("svg");
    act(() => {
      toggle?.click();
    });
    expect(toggle?.getAttribute("aria-expanded")).toBe("true");
    const input = container.querySelector<HTMLInputElement>('input[type="search"]');
    expect(input).not.toBeNull();
    expect(input?.placeholder).toBe("Search patient");
    expect(Array.from(container.querySelectorAll("label"), (label) => label.textContent?.trim())).toContain("Patient");
    expect(Array.from(container.querySelectorAll("thead th"), (cell) => cell.textContent?.trim())).toEqual([
      "Accession",
      "Patient",
      "Sex",
      "Type",
      "Panel",
      "Department",
      "Specimen",
      "Priority",
      "Requested",
      "Doctor",
      "Reviewer",
      "Status",
      "Actions",
    ]);
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    act(() => {
      setter?.call(input, "Xiulan");
      input?.dispatchEvent(new Event("input", { bubbles: true }));
    });
    const search = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "Search",
    );
    act(() => {
      search?.click();
    });
    expect(container.querySelectorAll("tbody tr")).toHaveLength(1);
    expect(container.textContent).toContain("Xiulan Li");
    expect(container.textContent).toContain("Showing 1–1 of 1 requests");
    const reset = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "Reset",
    );
    act(() => {
      reset?.click();
    });
    expect(container.querySelectorAll("tbody tr")).toHaveLength(5);
    expect(container.textContent).toContain("Showing 1–5 of 14 requests");
    expect(input?.value).toBe("");
  });

  it("floating filter table keeps the same data and filters with floating labels", () => {
    const container = mount(<FilterTableFloatingDemo />);
    expect(container.textContent).toContain("Lab requests");
    expect(container.textContent).toContain("Showing 1–5 of 14 requests");
    expect(container.querySelectorAll("tbody tr")).toHaveLength(5);
    expect(container.querySelector("[data-label-placement='top']")).toBeNull();
    expect(container.querySelector("[data-float]")).not.toBeNull();
    const toggle = Array.from(container.querySelectorAll("button")).find((button) =>
      button.textContent?.includes("More filters"),
    );
    act(() => {
      toggle?.click();
    });
    expect(toggle?.getAttribute("aria-expanded")).toBe("true");
    const input = container.querySelector<HTMLInputElement>('input[type="search"]');
    expect(input).not.toBeNull();
    expect(input?.getAttribute("placeholder")).toBeNull();
    expect(Array.from(container.querySelectorAll("label"), (label) => label.textContent?.trim())).toContain("Patient");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
    act(() => {
      setter?.call(input, "Xiulan");
      input?.dispatchEvent(new Event("input", { bubbles: true }));
    });
    const search = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "Search",
    );
    act(() => {
      search?.click();
    });
    expect(container.querySelectorAll("tbody tr")).toHaveLength(1);
    expect(container.textContent).toContain("Xiulan Li");
    const reset = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "Reset",
    );
    act(() => {
      reset?.click();
    });
    expect(container.querySelectorAll("tbody tr")).toHaveLength(5);
  });
});
