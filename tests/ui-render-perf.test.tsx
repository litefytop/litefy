// @vitest-environment jsdom
import { afterAll, describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import BarBasicDemo from "../app/demos/bar/basic";
import DualAxesBasicDemo from "../app/demos/dual-axes/basic";
import TreemapBasicDemo from "../app/demos/treemap/basic";
import WaterfallBasicDemo from "../app/demos/waterfall/basic";
import DivergingBarBasicDemo from "../app/demos/diverging-bar/basic";
import DataTableDemo from "../app/demos/data-table/basic";
import TableDemo from "../app/demos/table/basic";
import CalendarDemo from "../app/demos/calendar/basic";
import ChatDemo from "../app/demos/chat/basic";
import TabsDemo from "../app/demos/tabs/basic";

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
  (elementProto as unknown as { scrollTo?: () => void }).scrollTo ??= () => undefined;
  const htmlProto = HTMLElement.prototype as unknown as Record<string, unknown>;
  htmlProto.showPopover ??= function () { /* noop */ };
  htmlProto.hidePopover ??= function () { /* noop */ };
  htmlProto.togglePopover ??= function () { return true; };
  const dialogProto = HTMLDialogElement.prototype as unknown as Record<string, unknown>;
  dialogProto.showModal ??= function (this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  dialogProto.close ??= function (this: HTMLDialogElement) {
    this.removeAttribute("open");
  };
  function resizeObserverStub() {
    return {
      observe() { /* noop */ },
      unobserve() { /* noop */ },
      disconnect() { /* noop */ },
    };
  }
  function intersectionObserverStub() {
    return {
      observe() { /* noop */ },
      unobserve() { /* noop */ },
      disconnect() { /* noop */ },
      takeRecords() { return []; },
      root: null,
      rootMargin: "",
      thresholds: [],
    };
  }
  globalThis.ResizeObserver ??= resizeObserverStub as unknown as typeof ResizeObserver;
  globalThis.IntersectionObserver ??= intersectionObserverStub as unknown as typeof IntersectionObserver;
});

const RUNS = 5;
const BUDGET_MS = 600;

interface Sample {
  name: string;
  median: number;
  p95: number;
}

const samples: Sample[] = [];

function measure(name: string, Demo: React.ComponentType): void {
  const durations: number[] = [];
  for (let run = 0; run < RUNS + 1; run += 1) {
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    const start = performance.now();
    act(() => {
      root.render(React.createElement(Demo));
    });
    const elapsed = performance.now() - start;
    act(() => {
      root.unmount();
    });
    container.remove();
    if (run > 0) durations.push(elapsed);
  }
  durations.sort((a, b) => a - b);
  const median = durations[Math.floor(durations.length / 2)] ?? 0;
  const p95 = durations[Math.max(0, durations.length - 1)] ?? 0;
  samples.push({ name, median: Math.round(median * 10) / 10, p95: Math.round(p95 * 10) / 10 });
}

describe("ui render performance", () => {
  it("keeps every representative component under the render budget", () => {
    measure("Bar", BarBasicDemo);
    measure("DualAxes", DualAxesBasicDemo);
    measure("Treemap", TreemapBasicDemo);
    measure("Waterfall", WaterfallBasicDemo);
    measure("DivergingBar", DivergingBarBasicDemo);
    measure("DataTable", DataTableDemo);
    measure("Table", TableDemo);
    measure("Calendar", CalendarDemo);
    measure("Chat", ChatDemo);
    measure("Tabs", TabsDemo);

    for (const sample of samples) {
      expect(sample.median, `${sample.name} median mount time`).toBeLessThan(BUDGET_MS);
    }
  });
});

afterAll(() => {
  const pad = (value: string | number, width: number) => String(value).padStart(width);
  const lines = samples.map(
    (sample) => `${sample.name.padEnd(14)} median ${pad(sample.median, 7)}ms  p95 ${pad(sample.p95, 7)}ms`,
  );
  process.stdout.write(`\nui render perf (jsdom, ${RUNS} runs after warmup)\n${lines.join("\n")}\n`);
});
