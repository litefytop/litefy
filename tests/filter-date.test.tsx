// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Filter, type FilterFieldConfig } from "../app/ui/components/filter";
import { Filter as FilterSkin } from "@/ui/skins";
import type { FilterRule } from "../app/ui/utils/filter-query";

/* jsdom 没有 Popover / Web Animations / 对话框模态能力，这里打最小桩：
   只验证状态与事件链路，不验证几何定位。hoisted 先于模块导入执行
   （use-motion-preference 在 import 阶段就读 matchMedia）。 */
vi.hoisted(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    /* 动效偏好读取（use-motion-preference）在 jsdom 下无 matchMedia。 */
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
    elementProto.showPopover ??= function (this: HTMLElement) {
        this.dataset.popoverOpen = "true";
    };
    elementProto.hidePopover ??= function (this: HTMLElement) {
        delete this.dataset.popoverOpen;
    };
    elementProto.animate ??= function () {
        return { finished: Promise.resolve(), cancel() { /* noop */ } };
    };
    const dialogProto = HTMLDialogElement.prototype as unknown as Record<string, unknown>;
    dialogProto.showModal ??= function (this: HTMLDialogElement) {
        this.setAttribute("open", "");
    };
    dialogProto.close ??= function (this: HTMLDialogElement) {
        this.removeAttribute("open");
    };
});

function click(el: Element): void {
    act(() => {
        el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    });
}

function buttonByText(root: ParentNode, text: string): HTMLElement | null {
    const buttons = Array.from(root.querySelectorAll<HTMLElement>("button"));
    return buttons.find((item) => item.textContent?.includes(text)) ?? null;
}

describe("filter date range interaction", () => {
    let container: HTMLElement;
    let root: Root;

    const fields: FilterFieldConfig[] = [
        { name: "dueDate", label: "Due date", type: "date" },
    ];

    const setup = (onChange: (rules: FilterRule[]) => void) => {
        act(() => {
            root.render(<Filter fields={fields} onChange={onChange} />);
        });
    };

    it("drawer opens, picking two days emits a between rule", () => {
        container = document.createElement("div");
        document.body.append(container);
        root = createRoot(container);
        const onChange = vi.fn();
        setup(onChange);

        click(buttonByText(container, "Filters")!);
        expect(container.querySelector("dialog[open]")).not.toBeNull();

        click(buttonByText(container, "Select a date range")!);

        const days = Array.from(
            container.querySelectorAll<HTMLElement>("button[data-date]:not([data-outside-month])"),
        );
        expect(days.length).toBeGreaterThanOrEqual(2);
        const startISO = days[2].dataset.date!;
        const endISO = days[5].dataset.date!;

        click(days[2]);
        click(days[5]);

        const lastCall = onChange.mock.calls.at(-1)?.[0] as FilterRule[];
        expect(lastCall).toEqual([
            { id: "filter-dueDate", field: "dueDate", operator: "between", value: [startISO, endISO] },
        ]);
    });

    it("picking the same day twice emits a single-day between rule", () => {
        container = document.createElement("div");
        document.body.append(container);
        root = createRoot(container);
        const onChange = vi.fn();
        setup(onChange);

        click(buttonByText(container, "Filters")!);
        click(buttonByText(container, "Select a date range")!);

        const days = Array.from(
            container.querySelectorAll<HTMLElement>("button[data-date]:not([data-outside-month])"),
        );
        const sameISO = days[4].dataset.date!;
        click(days[4]);
        click(days[4]);

        const lastCall = onChange.mock.calls.at(-1)?.[0] as FilterRule[];
        expect(lastCall).toEqual([
            { id: "filter-dueDate", field: "dueDate", operator: "between", value: [sameISO, sameISO] },
        ]);
    });

    /* 回归：Filter 内嵌的是 headless DatePicker，日历子皮肤必须由 filter
       皮肤经 date 槽注入——否则日历网格、表头、导航钮全部 class 为空。 */
    it("skin Filter renders calendar with non-empty classes and plain enum rows", () => {
        container = document.createElement("div");
        document.body.append(container);
        root = createRoot(container);
        const onChange = vi.fn();
        act(() => {
            root.render(
                <FilterSkin
                    fields={[
                        { name: "dueDate", label: "Due date", type: "date" },
                        {
                            name: "status",
                            label: "Status",
                            type: "enum",
                            options: [
                                { label: "Todo", value: "todo" },
                                { label: "Doing", value: "doing" },
                            ],
                        },
                    ]}
                    onChange={onChange}
                />,
            );
        });

        click(buttonByText(container, "Filters")!);
        click(buttonByText(container, "Select a date range")!);

        const grid = container.querySelector('[role="grid"]');
        expect(grid?.getAttribute("class")).toBeTruthy();
        const week = container.querySelector('[role="row"][data-heading="false"]');
        expect(week?.getAttribute("class")).toContain("grid-cols-7");
        const header = container.querySelector("header");
        expect(header?.getAttribute("class")).toBeTruthy();
        const nav = header?.querySelector("button");
        expect(nav?.getAttribute("class")).toContain("size-control");

        /* 枚举行 = 纯文本全宽按钮行（Polaris 截图），点击累积多选并携带皮肤类。 */
        const todoRow = buttonByText(container, "Todo")!;
        expect(todoRow.getAttribute("class")).toBeTruthy();
        expect(todoRow.getAttribute("aria-pressed")).toBe("false");
        click(todoRow);
        expect(onChange).toHaveBeenLastCalledWith([
            { id: "filter-status", field: "status", operator: "is", value: ["todo"] },
        ]);
        const doingRow = buttonByText(container, "Doing")!;
        click(doingRow);
        expect(onChange).toHaveBeenLastCalledWith([
            { id: "filter-status", field: "status", operator: "is", value: ["todo", "doing"] },
        ]);
        expect(todoRow.dataset.selected).toBe("true");
        expect(todoRow.querySelector("svg")).not.toBeNull();
    });
});
