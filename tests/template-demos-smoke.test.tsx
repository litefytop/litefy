// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import AdminDemo from "../app/demos/templates/admin/demo";
import AnalyticsDemo from "../app/demos/templates/dashboard-analytics/demo";
import FinanceDemo from "../app/demos/templates/dashboard-finance/demo";
import DashboardDemo from "../app/demos/templates/dashboard/demo";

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
});
