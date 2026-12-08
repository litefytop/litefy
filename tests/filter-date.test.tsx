// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { Filter, type FilterFieldConfig } from "../app/ui/components/filter";
import { Filter as FilterSkin } from "@/ui/skins";
import type { FilterRule } from "../app/ui/utils/filter-query";
import { addDays, addMonths, currentDate, endOfMonth, startOfMonth, toISODate } from "../app/ui/utils/date-math";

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

/* 受控 input / select：走原生 value setter 再派发事件，React 才收得到 */
function setInput(el: HTMLInputElement, value: string): void {
    act(() => {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
        setter.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
    });
}

function setSelect(el: HTMLSelectElement, value: string): void {
    act(() => {
        const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")!.set!;
        setter.call(el, value);
        el.dispatchEvent(new Event("change", { bubbles: true }));
    });
}

function pressEnter(el: HTMLElement): void {
    act(() => {
        el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    });
}

/* 手风琴默认全收起：先展开字段段再与其控件交互 */
function expandSection(root: ParentNode, label: string): void {
    click(buttonByText(root, label)!);
}

/* DatePicker 触发按钮：Filter 触发钮与段标题同为 button，取抽屉内带 aria-haspopup 的那颗；
   应用快捷项后显示文本变成具体日期，占位文案不再可用。 */
function pickerTrigger(root: ParentNode): HTMLElement | null {
    return root.querySelector<HTMLElement>("dialog button[aria-haspopup='dialog']");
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

        expandSection(container, "Due date");
        click(buttonByText(container, "Select a date range")!);
        /* 双列同显：日历直接可见（无菜单态）。 */
        expect(container.querySelector('[role="grid"]')).not.toBeNull();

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
            { id: "filter-dueDate-between", field: "dueDate", operator: "between", value: [startISO, endISO] },
        ]);
    });

    it("picking the same day twice emits a single-day between rule", () => {
        container = document.createElement("div");
        document.body.append(container);
        root = createRoot(container);
        const onChange = vi.fn();
        setup(onChange);

        click(buttonByText(container, "Filters")!);
        expandSection(container, "Due date");
        click(buttonByText(container, "Select a date range")!);

        const days = Array.from(
            container.querySelectorAll<HTMLElement>("button[data-date]:not([data-outside-month])"),
        );
        const sameISO = days[4].dataset.date!;
        click(days[4]);
        click(days[4]);

        const lastCall = onChange.mock.calls.at(-1)?.[0] as FilterRule[];
        expect(lastCall).toEqual([
            { id: "filter-dueDate-between", field: "dueDate", operator: "between", value: [sameISO, sameISO] },
        ]);
    });

    /* 快捷区间：点击 preset 直接产出 between 规则并关面板（用户定 2026-12-07）。 */
    it("date presets emit between rules with absolute dates", () => {
        container = document.createElement("div");
        document.body.append(container);
        root = createRoot(container);
        const onChange = vi.fn();
        setup(onChange);

        click(buttonByText(container, "Filters")!);
        expandSection(container, "Due date");
        click(buttonByText(container, "Select a date range")!);

        const today = currentDate();
        click(buttonByText(container, "Today")!);
        const todayISO = toISODate(today);
        expect(onChange).toHaveBeenLastCalledWith([
            { id: "filter-dueDate-between", field: "dueDate", operator: "between", value: [todayISO, todayISO] },
        ]);

        click(pickerTrigger(container)!);
        click(buttonByText(container, "This month")!);
        expect(onChange).toHaveBeenLastCalledWith([
            {
                id: "filter-dueDate-between",
                field: "dueDate",
                operator: "between",
                value: [toISODate(startOfMonth(today)), toISODate(endOfMonth(today))],
            },
        ]);

        click(pickerTrigger(container)!);
        click(buttonByText(container, "Last month")!);
        const lastMonth = addMonths(today, -1);
        expect(onChange).toHaveBeenLastCalledWith([
            {
                id: "filter-dueDate-between",
                field: "dueDate",
                operator: "between",
                value: [toISODate(startOfMonth(lastMonth)), toISODate(endOfMonth(lastMonth))],
            },
        ]);
    });

    /* 值与快捷项逐端相等时该行发 data-selected，换值后取消。 */
    it("preset rows reflect selected state after applying", () => {
        container = document.createElement("div");
        document.body.append(container);
        root = createRoot(container);
        const onChange = vi.fn();
        setup(onChange);

        click(buttonByText(container, "Filters")!);
        expandSection(container, "Due date");
        click(buttonByText(container, "Select a date range")!);
        const todayRow = buttonByText(container, "Today")!;
        expect(todayRow.dataset.selected).toBeUndefined();

        click(todayRow);
        click(pickerTrigger(container)!);
        const selectedRow = buttonByText(container, "Today")!;
        expect(selectedRow.dataset.selected).toBe("true");
        expect(selectedRow.getAttribute("aria-pressed")).toBe("true");

        /* 换成昨天后 Today 行取消选中。 */
        click(buttonByText(container, "Yesterday")!);
        click(pickerTrigger(container)!);
        expect(buttonByText(container, "Today")!.dataset.selected).toBeUndefined();
        const yesterdayISO = toISODate(addDays(currentDate(), -1));
        expect(onChange).toHaveBeenLastCalledWith([
            { id: "filter-dueDate-between", field: "dueDate", operator: "between", value: [yesterdayISO, yesterdayISO] },
        ]);
    });

    /* 双列同显（用户定 2026-12-07 三次定稿）：list 与日历同屏、紧凑档 33px 覆写，无菜单态。
       紧凑类来自皮肤注入，用皮肤 Filter 验证。 */
    it("side-by-side presets render with compact density", () => {
        container = document.createElement("div");
        document.body.append(container);
        root = createRoot(container);
        const onChange = vi.fn();
        act(() => {
            root.render(
                <FilterSkin fields={[{ name: "dueDate", label: "Due date", type: "date" }]} onChange={onChange} />,
            );
        });

        click(buttonByText(container, "Filters")!);
        expandSection(container, "Due date");
        click(pickerTrigger(container)!);

        expect(buttonByText(container, "Today")).not.toBeNull();
        expect(container.querySelector('[role="grid"]')).not.toBeNull();
        expect(buttonByText(container, "Custom range")).toBeNull();

        /* 紧凑档：双列容器局部覆写 --width-control 为 33px，日历在其中。 */
        const panel = Array.from(container.querySelectorAll<HTMLElement>("div")).find((item) =>
            item.getAttribute("class")?.includes("--width-control:2.0625rem"),
        );
        expect(panel).not.toBeUndefined();
        expect(panel!.querySelector('[role="grid"]')).not.toBeNull();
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
        expandSection(container, "Due date");
        click(pickerTrigger(container)!);

        const grid = container.querySelector('[role="grid"]');
        expect(grid?.getAttribute("class")).toBeTruthy();
        const week = container.querySelector('[role="row"][data-heading="false"]');
        expect(week?.getAttribute("class")).toContain("grid-cols-7");
        const header = container.querySelector("header");
        expect(header?.getAttribute("class")).toBeTruthy();
        const nav = header?.querySelector("button");
        expect(nav?.getAttribute("class")).toContain("size-control");

        /* 枚举行 = 纯文本全宽按钮行（Polaris 截图），点击累积多选并携带皮肤类。 */
        expandSection(container, "Status");
        const todoRow = buttonByText(container, "Todo")!;
        expect(todoRow.getAttribute("class")).toBeTruthy();
        expect(todoRow.getAttribute("aria-pressed")).toBe("false");
        click(todoRow);
        expect(onChange).toHaveBeenLastCalledWith([
            { id: "filter-status-is", field: "status", operator: "is", value: ["todo"] },
        ]);
        const doingRow = buttonByText(container, "Doing")!;
        click(doingRow);
        expect(onChange).toHaveBeenLastCalledWith([
            { id: "filter-status-is", field: "status", operator: "is", value: ["todo", "doing"] },
        ]);
        expect(todoRow.dataset.selected).toBe("true");
        expect(todoRow.querySelector("svg")).not.toBeNull();
    });
});

describe("filter chips, accordion, number draft, guard", () => {
    let container: HTMLElement;
    let root: Root;

    function setup(props: Partial<React.ComponentProps<typeof Filter>> & { fields: FilterFieldConfig[] }) {
        container = document.createElement("div");
        document.body.append(container);
        root = createRoot(container);
        const onChange = vi.fn();
        act(() => {
            root.render(<Filter {...props} onChange={props.onChange ?? onChange} />);
        });
        return { onChange };
    }

    /* chip 区是唯一权威展示与删除入口：段产出的条件逐条成 chip，删除即写回。 */
    it("enum rules render as chips and chip removal writes back", () => {
        const { onChange } = setup({
            fields: [
                {
                    name: "status",
                    label: "Status",
                    type: "enum",
                    options: [
                        { label: "Todo", value: "todo" },
                        { label: "Doing", value: "doing" },
                    ],
                },
            ],
        });

        click(buttonByText(container, "Filters")!);
        expect(container.textContent).not.toContain("Applied rules");
        expandSection(container, "Status");
        click(buttonByText(container, "Todo")!);

        expect(container.querySelector('li[data-rule-id="filter-status-is"]')).not.toBeNull();
        expect(container.textContent).toContain("Applied rules");
        expect(container.textContent).toContain("Status is");

        const remove = container.querySelector<HTMLElement>('li[data-rule-id="filter-status-is"] button[aria-label="Remove filter"]')!;
        click(remove);
        expect(onChange).toHaveBeenLastCalledWith([]);
        expect(container.querySelector("ul.chip-list, ul")).toBeNull();
    });

    /* number 草稿器：同字段跨操作符追加——> 100 与 < 200 各占一条规则、各出一枚 chip。 */
    it("number draft appends per-operator rules", () => {
        const { onChange } = setup({
            fields: [{ name: "points", label: "Points", type: "number" }],
        });

        click(buttonByText(container, "Filters")!);
        expandSection(container, "Points");
        const input = container.querySelector<HTMLInputElement>('input[aria-label="Points"]')!;
        setInput(input, "100");
        pressEnter(input);
        expect(onChange).toHaveBeenLastCalledWith([
            { id: "filter-points-gt", field: "points", operator: "gt", value: "100" },
        ]);

        click(buttonByText(container, "less than")!);
        const input2 = container.querySelector<HTMLInputElement>('input[aria-label="Points"]')!;
        setInput(input2, "200");
        pressEnter(input2);
        expect(onChange).toHaveBeenLastCalledWith([
            { id: "filter-points-gt", field: "points", operator: "gt", value: "100" },
            { id: "filter-points-lt", field: "points", operator: "lt", value: "200" },
        ]);
        expect(container.querySelectorAll("li[data-rule-id]")).toHaveLength(2);
    });

    /* 段护栏（用户定 2026-12-08）：高级筛选写入段外操作符后整段锁定，
       删除对应 chip 自动解除。 */
    it("advanced rule with out-of-section operator locks the section until chip removal", () => {
        const { onChange } = setup({
            fields: [
                {
                    name: "status",
                    label: "Status",
                    type: "enum",
                    options: [
                        { label: "Todo", value: "todo" },
                        { label: "Doing", value: "doing" },
                    ],
                },
            ],
        });

        click(buttonByText(container, "Filters")!);
        click(buttonByText(container, "Advanced filter")!);
        const operatorSelect = container.querySelector<HTMLSelectElement>("select[aria-label='Operator']")!;
        setSelect(operatorSelect, "isNot");
        click(buttonByText(container, "Add")!);

        expect(onChange).toHaveBeenLastCalledWith([
            { id: "filter-status-isNot", field: "status", operator: "isNot", value: "todo" },
        ]);

        const section = container.querySelector<HTMLElement>('[data-field="status"]')!;
        expect(section.dataset.locked).toBe("true");
        expandSection(container, "Status");
        expect(section.textContent).toContain("Conflicting filters active");
        expect(buttonByText(section, "Todo")).toBeNull();

        const remove = container.querySelector<HTMLElement>("button[aria-label='Remove filter']")!;
        click(remove);
        expect(section.dataset.locked).toBeUndefined();
        expect(buttonByText(section, "Todo")).not.toBeNull();
    });

    /* 手风琴：默认全收起，展开才渲染控件；受控折叠不写规则。 */
    it("sections are collapsed by default and toggling reports collapsed fields", () => {
        const onCollapsedFieldsChange = vi.fn();
        setup({
            fields: [
                {
                    name: "status",
                    label: "Status",
                    type: "enum",
                    options: [{ label: "Todo", value: "todo" }],
                },
            ],
            onCollapsedFieldsChange,
        });

        click(buttonByText(container, "Filters")!);
        expect(container.querySelector('[data-field="status"] [role="group"]')).toBeNull();

        expandSection(container, "Status");
        expect(container.querySelector('[data-field="status"] [role="group"]')).not.toBeNull();
        expect(onCollapsedFieldsChange).toHaveBeenLastCalledWith([]);

        expandSection(container, "Status");
        expect(container.querySelector('[data-field="status"] [role="group"]')).toBeNull();
        expect(onCollapsedFieldsChange).toHaveBeenLastCalledWith(["status"]);
    });

    /* 受控折叠：collapsedFields 接管，onCollapsedFieldsChange 只回传不生效。 */
    it("controlled collapsedFields keep sections collapsed", () => {
        const onCollapsedFieldsChange = vi.fn();
        setup({
            fields: [
                {
                    name: "status",
                    label: "Status",
                    type: "enum",
                    options: [{ label: "Todo", value: "todo" }],
                },
            ],
            collapsedFields: ["status"],
            onCollapsedFieldsChange,
        });

        click(buttonByText(container, "Filters")!);
        expandSection(container, "Status");
        expect(onCollapsedFieldsChange).toHaveBeenLastCalledWith([]);
        expect(container.querySelector('[data-field="status"] [role="group"]')).toBeNull();
    });
});
