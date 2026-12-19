// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { Button as ButtonSkeleton } from "../app/ui/components/button";
import { Input as InputSkeleton } from "../app/ui/components/input";
import { Button } from "../app/ui/skins/button";
import { Input } from "../app/ui/skins/input";
import { resetUnstyledWarnings } from "../app/ui/utils/unstyled-warning";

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

describe("骨架未上皮肤开发告警", () => {
  let warnings: string[];

  beforeEach(() => {
    resetUnstyledWarnings();
    warnings = [];
    vi.spyOn(console, "warn").mockImplementation((...args: unknown[]) => {
      warnings.push(args.map(String).join(" "));
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("裸用骨架 Button（无皮肤类串）输出一次告警，并按组件名去重", () => {
    mount(<ButtonSkeleton>Save</ButtonSkeleton>);
    mount(<ButtonSkeleton>Save again</ButtonSkeleton>);
    const buttonWarnings = warnings.filter((message) => message.includes("<Button>"));
    expect(buttonWarnings).toHaveLength(1);
    expect(buttonWarnings[0]).toContain("@/ui/litefy/skins");
  });

  it("骨架 Button 自带类串时静默，皮肤 Button 渲染也静默", () => {
    mount(<ButtonSkeleton className="bg-primary">Save</ButtonSkeleton>);
    mount(<Button>Save</Button>);
    expect(warnings).toHaveLength(0);
  });

  it("裸用骨架 Input 输出告警，皮肤 Input 静默", () => {
    mount(<InputSkeleton label="Patient" />);
    expect(warnings.some((message) => message.includes("<Input>"))).toBe(true);
    resetUnstyledWarnings();
    warnings = [];
    mount(<Input label="Patient" />);
    expect(warnings).toHaveLength(0);
  });
});