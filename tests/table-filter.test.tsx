// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { type SortState, type TableColumn } from "../app/ui/components/table";
import { DataTable as DataTableSkin, Table as TablePure } from "@/ui/skins";
import type { FilterRule } from "../app/ui/utils/filter-query";

/* jsdom 桩：Popover / 动效 / matchMedia / ResizeObserver（移动端折叠的容器测宽）。 */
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
    globalThis.ResizeObserver ??= class {
        observe() { /* noop */ }
        unobserve() { /* noop */ }
        disconnect() { /* noop */ }
    } as unknown as typeof ResizeObserver;
});

interface Task {
    title: string;
    owner: string;
    priority: "high" | "medium" | "low";
    points: number;
}

const tasks: Task[] = [
    { title: "Alpha", owner: "Ada", priority: "high", points: 8 },
    { title: "Beta", owner: "Linus", priority: "medium", points: 3 },
    { title: "Gamma", owner: "Ada", priority: "low", points: 5 },
];

const columns: TableColumn<Task>[] = [
    { key: "title", header: "Task", sortable: true, span: 3 },
    { key: "owner", header: "Owner", span: 2 },
    { key: "priority", header: "Priority", filterType: "enum", sortable: true, span: 2 },
    { key: "points", header: "Points", filterType: "number", sortable: true },
];

function click(el: Element): void {
    act(() => {
        el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    });
}

function pressEnter(el: HTMLElement): void {
    act(() => {
        el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true }));
    });
}

function setInput(el: HTMLInputElement, value: string): void {
    act(() => {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
        setter.call(el, value);
        el.dispatchEvent(new Event("input", { bubbles: true }));
    });
}

function checkboxByLabel(root: ParentNode, label: string): HTMLInputElement | null {
    const inputs = Array.from(root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
    return inputs.find((item) => item.getAttribute("aria-label") === label || (item.closest("label")?.textContent ?? "").trim().includes(label)) ?? null;
}

function radioByText(root: ParentNode, text: string): HTMLElement | null {
    const radios = Array.from(root.querySelectorAll<HTMLElement>('[role="radio"]'));
    return radios.find((item) => item.textContent?.includes(text)) ?? null;
}

function showFilterTab(container: HTMLElement): void {
    for (const th of Array.from(container.querySelectorAll<HTMLElement>("th"))) {
        const tab = Array.from(th.querySelectorAll<HTMLElement>('[role="tab"]')).find((item) => item.textContent === "Filter");
        if (tab)
            click(tab);
    }
}

function mountTarget(): HTMLElement {
    const el = document.createElement("div");
    document.body.append(el);
    return el;
}

let root: Root | null = null;
function mount(node: React.ReactNode): HTMLElement {
    const container = mountTarget();
    root = createRoot(container);
    act(() => {
        root!.render(node);
    });
    return container;
}

describe("Table header filtering", () => {
    it("Table stays display-only: no filter buttons, no header sorting, no sortable column fields", () => {
        const container = mount(<TablePure data={tasks} columns={columns} rowKey={(row) => row.title} />);
        expect(container.querySelector("th [aria-label^='Filter column']")).toBeNull();
        expect(container.querySelector("[data-filterable]")).toBeNull();
        expect(container.querySelector("[data-sortable]")).toBeNull();
        expect(container.querySelector("[data-active]")).toBeNull();
        expect(container.querySelector("th[onclick]")).toBeNull();
    });

    it("header cut: filterable headers sort from the panel, non-filterable headers keep click sorting", () => {
        const onSortChange = vi.fn();
        const container = mount(<DataTableSkin data={tasks} columns={[{ key: "title", header: "Task", sortable: true }, { key: "owner", header: "Owner", sortable: true, filterable: false }]} rowKey={(row) => row.title} onSortChange={onSortChange} />);
        const titleTh = Array.from(container.querySelectorAll("th")).find((th) => th.textContent?.includes("Task"));
        expect(titleTh?.dataset.sortable).toBeUndefined();
        click(titleTh!);
        expect(onSortChange).not.toHaveBeenCalled();
        const ownerTh = Array.from(container.querySelectorAll("th")).find((th) => th.textContent?.includes("Owner"));
        expect(ownerTh?.dataset.sortable).toBe("true");
        click(ownerTh!);
        expect(onSortChange).toHaveBeenLastCalledWith({ key: "owner", direction: "asc" });
    });

    it("renders a filter button per filterable column, honoring filterable: false", () => {
        const container = mount(<DataTableSkin data={tasks} columns={[columns[0], columns[2], columns[3], { key: "owner", header: "Owner", filterable: false }]} rowKey={(row) => row.title} />);
        const buttons = Array.from(container.querySelectorAll<HTMLElement>("th [aria-label^='Filter column']")).filter((el) => el.tagName === "BUTTON");
        expect(buttons.length).toBe(3);
        const ths = Array.from(container.querySelectorAll("th"));
        expect(ths.some((th) => Object.hasOwn(th.dataset, "filterable"))).toBe(true);
    });

    it("checks a value and filters rows via the built-in pipeline", () => {
        const onFiltersChange = vi.fn();
        const container = mount(<DataTableSkin data={tasks} columns={columns} rowKey={(row) => row.title} onFiltersChange={onFiltersChange} />);
        showFilterTab(container);
        const check = checkboxByLabel(container, "high");
        expect(check).not.toBeNull();
        click(check!);
        expect(onFiltersChange).toHaveBeenCalled();
        const rules = onFiltersChange.mock.lastCall?.[0] as FilterRule[];
        expect(rules).toHaveLength(1);
        expect(rules[0]).toMatchObject({ id: "filter-priority-is", field: "priority", operator: "is", value: ["high"] });
        /* 受控接回规则后内置过滤生效（只看数据行，面板值列表不算） */
        act(() => {
            root!.render(<DataTableSkin data={tasks} columns={columns} rowKey={(row) => row.title} filters={rules} onFiltersChange={onFiltersChange} />);
        });
        const rows = Array.from(container.querySelectorAll("tbody tr")).map((tr) => tr.textContent ?? "");
        expect(rows).toHaveLength(1);
        expect(rows[0]).toContain("Alpha");
    });

    it("toggles a value by clicking its text, not just the checkbox indicator", () => {
        const onFiltersChange = vi.fn();
        const container = mount(<DataTableSkin data={tasks} columns={columns} rowKey={(row) => row.title} onFiltersChange={onFiltersChange} />);
        showFilterTab(container);
        const row = Array.from(container.querySelectorAll("label")).find((item) => item.textContent?.trim() === "high");
        expect(row).not.toBeNull();
        const text = row!.querySelector("span.truncate");
        expect(text?.textContent).toBe("high");
        click(text!);
        const rules = onFiltersChange.mock.lastCall?.[0] as FilterRule[];
        expect(rules).toMatchObject([{ id: "filter-priority-is", field: "priority", operator: "is", value: ["high"] }]);
    });

    it("commits a number condition rule on Enter and clears via the panel button", () => {
        const onFiltersChange = vi.fn();
        const container = mount(<DataTableSkin data={tasks} columns={columns} rowKey={(row) => row.title} onFiltersChange={onFiltersChange} />);
        showFilterTab(container);
        const gt = Array.from(container.querySelectorAll<HTMLInputElement>('input[type="number"]')).find((item) => item.getAttribute("aria-label")?.includes(">"));
        expect(gt).not.toBeNull();
        setInput(gt!, "4");
        pressEnter(gt!);
        let rules = onFiltersChange.mock.lastCall?.[0] as FilterRule[];
        expect(rules).toMatchObject([{ id: "filter-points-gt", field: "points", operator: "gt", value: "4" }]);
        act(() => {
            root!.render(<DataTableSkin data={tasks} columns={columns} rowKey={(row) => row.title} filters={rules} onFiltersChange={onFiltersChange} />);
        });
        const pointsTh = Array.from(container.querySelectorAll("th")).find((th) => th.textContent?.includes("Points"));
        const clear = Array.from(pointsTh!.querySelectorAll<HTMLElement>("button")).find((item) => item.textContent === "Clear filter");
        click(clear!);
        rules = onFiltersChange.mock.lastCall?.[0] as FilterRule[];
        expect(rules).toHaveLength(0);
    });

    it("applies a custom order sequence over the sort state", () => {
        const onSortChange = vi.fn();
        const container = mount(<DataTableSkin data={tasks} columns={columns} rowKey={(row) => row.title} onSortChange={onSortChange} />);
        const priorityTh = Array.from(container.querySelectorAll("th")).find((th) => th.textContent?.includes("Priority"));
        const custom = radioByText(priorityTh!, "Custom order");
        expect(custom).not.toBeNull();
        click(custom!);
        const next = onSortChange.mock.lastCall?.[0] as SortState<Task>;
        expect(next).toMatchObject({ key: "priority", direction: "asc", sequence: ["high", "medium", "low"] });
        /* 回写受控状态后按序列索引排序：high → medium → low → 序列外 */
        act(() => {
            root!.render(<DataTableSkin data={tasks} columns={columns} rowKey={(row) => row.title} sort={next} onSortChange={onSortChange} />);
        });
        const priorities = Array.from(container.querySelectorAll("tbody tr")).map((tr) => tr.textContent ?? "");
        expect(priorities[0]).toContain("Alpha");
        expect(priorities[1]).toContain("Beta");
        expect(priorities[2]).toContain("Gamma");
    });

    it("remoteFilters keeps built-in filtering off", () => {
        const container = mount(<DataTableSkin data={tasks} columns={columns} rowKey={(row) => row.title} remoteFilters filters={[{ id: "filter-priority-is", field: "priority", operator: "is", value: ["high"] }]} />);
        expect(container.textContent).toContain("Beta");
        expect(container.textContent).toContain("Gamma");
    });

    it("toolbar columns panel toggles visibility and data-collapsed marks the frame", () => {
        const onVisibleColumnsChange = vi.fn();
        const container = mount(<DataTableSkin data={tasks} columns={columns} rowKey={(row) => row.title} toolbar onVisibleColumnsChange={onVisibleColumnsChange} />);
        expect(container.querySelector("[data-toolbar]")).not.toBeNull();
        const columnsButton = Array.from(container.querySelectorAll<HTMLElement>("button")).find((item) => item.textContent === "Columns");
        expect(columnsButton).not.toBeNull();
        const ownerCheck = checkboxByLabel(container, "Owner");
        expect(ownerCheck).not.toBeNull();
        click(ownerCheck!);
        const next = onVisibleColumnsChange.mock.lastCall?.[0] as string[];
        expect(next).toEqual(["title", "priority", "points"]);
        act(() => {
            root!.render(<DataTableSkin data={tasks} columns={columns} rowKey={(row) => row.title} toolbar visibleColumns={next} onVisibleColumnsChange={onVisibleColumnsChange} />);
        });
        expect(container.textContent).not.toContain("Linus");
        const frame = container.querySelector("[data-collapsed]");
        expect(frame).toBeNull();
    });
});
