// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { Table } from "../app/ui/skins/table";

vi.hoisted(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    globalThis.ResizeObserver ??= class {
        observe() { }
        unobserve() { }
        disconnect() { }
    } as unknown as typeof ResizeObserver;
    const elementProto = Element.prototype as unknown as Record<string, unknown>;
    elementProto.showPopover ??= function (this: HTMLElement) {
        this.dataset.popoverOpen = "true";
    };
    elementProto.hidePopover ??= function (this: HTMLElement) {
        delete this.dataset.popoverOpen;
    };
});

interface Row {
    id: string;
    name: string;
}

const rows: Row[] = [
    { id: "a", name: "Design review" },
    { id: "b", name: "API integration" },
    { id: "c", name: "Write tests" },
];

function mount(node: React.ReactNode): { container: HTMLElement; rerender: (next: React.ReactNode) => void } {
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    act(() => {
        root.render(node);
    });
    return {
        container,
        rerender: (next) => {
            act(() => {
                root.render(next);
            });
        },
    };
}

const checkboxesOf = (container: HTMLElement) =>
    Array.from(container.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));

function table(extra: Partial<React.ComponentProps<typeof Table<Row>>> = {}) {
    return (
        <Table
            selectable
            data={rows}
            rowKey={(row) => row.id}
            columns={[{ key: "name", header: "Name" }]}
            {...extra}
        />
    );
}

describe("Table row selection", () => {
    it("renders a native checkbox column with header select-all and no custom Checkbox indicator", () => {
        const { container } = mount(table());
        const boxes = checkboxesOf(container);
        expect(boxes).toHaveLength(4);
        for (const box of boxes) {
            expect(box.className).toContain("accent-primary");
            expect(box.className).toContain("size-4");
        }
        expect(container.querySelector("[data-selection-cell]")).not.toBeNull();
        expect(container.querySelectorAll("tbody [data-selection-cell]")).toHaveLength(3);
        expect(container.querySelector("[data-selected]")).toBeNull();
    });

    it("toggles a row by clicking the row unless an interactive element is clicked", () => {
        const onSelectionChange = vi.fn();
        const { container } = mount(table({
            onSelectionChange,
            columns: [
                { key: "name", header: "Name" },
                { key: "id", header: "Action", render: () => <button type="button">Edit</button> },
            ],
        }));
        const bodyRows = Array.from(container.querySelectorAll<HTMLTableRowElement>("tbody tr"));
        act(() => {
            bodyRows[0].dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(onSelectionChange).toHaveBeenLastCalledWith(["a"]);
        expect(bodyRows[0].dataset.selected).toBe("true");

        const button = bodyRows[1].querySelector("button")!;
        act(() => {
            button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(onSelectionChange).toHaveBeenCalledTimes(1);
        expect(bodyRows[1].dataset.selected).toBeUndefined();

        act(() => {
            bodyRows[0].dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(onSelectionChange).toHaveBeenLastCalledWith([]);
        expect(bodyRows[0].dataset.selected).toBeUndefined();
    });

    it("supports defaultSelectedKeys and the header indeterminate state", () => {
        const onSelectionChange = vi.fn();
        const { container } = mount(table({ defaultSelectedKeys: ["b"], onSelectionChange }));
        const [header, first, second, third] = checkboxesOf(container);
        expect(second.checked).toBe(true);
        expect(first.checked).toBe(false);
        expect(header.checked).toBe(false);
        expect(header.indeterminate).toBe(true);

        act(() => {
            header.click();
        });
        expect(onSelectionChange).toHaveBeenLastCalledWith(["b", "a", "c"]);
        expect(header.checked).toBe(true);
        expect(header.indeterminate).toBe(false);
        expect([first, second, third].every((box) => box.checked)).toBe(true);

        act(() => {
            header.click();
        });
        expect(onSelectionChange).toHaveBeenLastCalledWith([]);
        expect(header.checked).toBe(false);
        expect([first, second, third].some((box) => box.checked)).toBe(false);
    });

    it("keeps selection controlled when selectedKeys is passed", () => {
        const onSelectionChange = vi.fn();
        const { container, rerender } = mount(table({ selectedKeys: ["a"], onSelectionChange }));
        const [, first, second] = checkboxesOf(container);
        expect(first.checked).toBe(true);
        act(() => {
            second.click();
        });
        expect(onSelectionChange).toHaveBeenLastCalledWith(["a", "b"]);
        expect(second.checked).toBe(false);
        rerender(table({ selectedKeys: ["a", "b"], onSelectionChange }));
        expect(checkboxesOf(container)[2].checked).toBe(true);
    });

    it("does not render a selection column unless selectable is set", () => {
        const { container } = mount(table({ selectable: false }));
        expect(checkboxesOf(container)).toHaveLength(0);
        expect(container.querySelector("[data-selection-cell]")).toBeNull();
        expect(container.querySelector<HTMLTableRowElement>("tbody tr")?.dataset.selectable).toBeUndefined();
    });
});