// @vitest-environment jsdom
import { describe, expect, it, vi } from "vitest";
import * as React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { DateTimePicker } from "../app/ui/skins/date-time-picker";
import { toDicomDateTime } from "../app/ui/components/date-time-picker";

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
    globalThis.ResizeObserver ??= class {
        observe() { }
        unobserve() { }
        disconnect() { }
    } as unknown as typeof ResizeObserver;
    HTMLElement.prototype.showPopover ??= () => undefined;
    HTMLElement.prototype.hidePopover ??= () => undefined;
});

function mount(node: React.ReactNode): HTMLElement {
    const container = document.createElement("div");
    document.body.append(container);
    act(() => {
        createRoot(container).render(node);
    });
    return container;
}

function mountWithRoot(node: React.ReactNode): { container: HTMLElement; root: ReturnType<typeof createRoot> } {
    const container = document.createElement("div");
    document.body.append(container);
    const root = createRoot(container);
    act(() => {
        root.render(node);
    });
    return { container, root };
}

function triggerOf(container: HTMLElement): HTMLButtonElement {
    return container.querySelector<HTMLButtonElement>('button[aria-haspopup="dialog"]')!;
}

function timeList(container: HTMLElement, index: 0 | 1): HTMLElement {
    return container.querySelectorAll<HTMLElement>('[role="listbox"]')[index]!;
}

function optionByText(list: HTMLElement, text: string): HTMLElement {
    return Array.from(list.querySelectorAll<HTMLElement>('[role="option"]')).find((option) => option.textContent === text)!;
}

describe("date-time-picker", () => {
    it("toDicomDateTime 输出本地时间 14 位纯数字", () => {
        expect(toDicomDateTime(new Date(2026, 11, 18, 9, 5, 7))).toBe("20261218090507");
    });

    it("defaultValue 显示 YYYY-MM-DD HH:mm 且带清除钮", () => {
        const container = mount(<DateTimePicker label="Appointment time" defaultValue={new Date(2026, 11, 18, 14, 30)} />);
        expect(triggerOf(container).textContent).toContain("2026-12-18 14:30");
        expect(container.querySelector('button[aria-label="Clear"]')).not.toBeNull();
        expect(container.querySelector("[data-open]")).toBeNull();
    });

    it("选日期与时分立即提交且面板保持打开", () => {
        const onValueChange = vi.fn();
        const today = new Date();
        const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-15`;
        const container = mount(
            <DateTimePicker label="Appointment time" minuteStep={15} onValueChange={onValueChange} />,
        );
        const trigger = triggerOf(container);
        act(() => {
            trigger.click();
        });
        expect(trigger.getAttribute("aria-expanded")).toBe("true");
        expect(container.querySelector("[data-open]")).not.toBeNull();

        act(() => {
            container.querySelector<HTMLButtonElement>(`button[data-date="${dateKey}"]`)!.click();
        });
        expect(trigger.textContent).toBe(`${dateKey} 00:00`);
        expect(trigger.getAttribute("aria-expanded")).toBe("true");

        act(() => {
            optionByText(timeList(container, 0), "14").click();
        });
        expect(trigger.textContent).toBe(`${dateKey} 14:00`);

        act(() => {
            optionByText(timeList(container, 1), "30").click();
        });
        expect(trigger.textContent).toBe(`${dateKey} 14:30`);
        const committed = onValueChange.mock.calls.at(-1)?.[0] as Date;
        expect(committed.getFullYear()).toBe(today.getFullYear());
        expect(committed.getMonth()).toBe(today.getMonth());
        expect(committed.getDate()).toBe(15);
        expect(committed.getHours()).toBe(14);
        expect(committed.getMinutes()).toBe(30);
        expect(committed.getSeconds()).toBe(0);
    });

    it("minuteStep 收敛分钟选项且小时列恒为 24 项", () => {
        const container = mount(<DateTimePicker label="Appointment time" minuteStep={15} />);
        expect(timeList(container, 0).querySelectorAll('[role="option"]').length).toBe(24);
        const minuteTexts = Array.from(timeList(container, 1).querySelectorAll('[role="option"]')).map((option) => option.textContent);
        expect(minuteTexts).toEqual(["00", "15", "30", "45"]);
    });

    it("时间区是两条窄列，定高 6 格，列内可滚动", () => {
        const container = mount(<DateTimePicker label="Appointment time" />);
        const hourList = timeList(container, 0);
        const minuteList = timeList(container, 1);
        expect(hourList.querySelectorAll('[role="option"]').length).toBe(24);
        expect(minuteList.querySelectorAll('[role="option"]').length).toBe(60);
        expect(hourList.className).toContain("overflow-auto");
        expect(hourList.className).toContain("h-[calc(6*var(--width-control))]");
        expect(hourList.className).toContain("max-h-none");
        expect(minuteList.className).toContain("h-[calc(6*var(--width-control))]");
        expect(hourList.className).not.toMatch(/\bmax-h-\d/u);
        expect(hourList.firstElementChild?.className).not.toContain("grid");
        expect(container.textContent).toBeTruthy();
        const body = hourList.closest(".flex.flex-row");
        expect(body?.className).not.toContain("max-sm:");
    });

    it("未选日期时先选时间以今天为日期", () => {
        const onValueChange = vi.fn();
        const container = mount(<DateTimePicker label="Appointment time" onValueChange={onValueChange} />);
        act(() => {
            optionByText(timeList(container, 0), "09").click();
        });
        const committed = onValueChange.mock.calls.at(-1)?.[0] as Date;
        const now = new Date();
        expect(committed.getFullYear()).toBe(now.getFullYear());
        expect(committed.getMonth()).toBe(now.getMonth());
        expect(committed.getDate()).toBe(now.getDate());
        expect(committed.getHours()).toBe(9);
        expect(committed.getMinutes()).toBe(0);
    });

    it("Backspace 与清除钮都会清空值并回调 null", () => {
        const onValueChange = vi.fn();
        const container = mount(
            <DateTimePicker label="Appointment time" defaultValue={new Date(2026, 11, 18, 14, 30)} onValueChange={onValueChange} />,
        );
        const trigger = triggerOf(container);
        act(() => {
            trigger.dispatchEvent(new KeyboardEvent("keydown", { key: "Backspace", bubbles: true }));
        });
        expect(trigger.textContent).toBe("");
        expect(onValueChange).toHaveBeenLastCalledWith(null);

        const container2 = mount(
            <DateTimePicker label="Appointment time" defaultValue={new Date(2026, 11, 18, 14, 30)} onValueChange={onValueChange} />,
        );
        act(() => {
            container2.querySelector<HTMLButtonElement>('button[aria-label="Clear"]')!.click();
        });
        expect(triggerOf(container2).textContent).toBe("");
        expect(onValueChange).toHaveBeenLastCalledWith(null);
    });

    it("disabled 时触发钮禁用、面板打不开、选项全部禁用", () => {
        const container = mount(
            <DateTimePicker label="Appointment time" disabled defaultValue={new Date(2026, 11, 18, 14, 30)} />,
        );
        const trigger = triggerOf(container);
        expect(trigger.disabled).toBe(true);
        act(() => {
            trigger.click();
        });
        expect(trigger.getAttribute("aria-expanded")).toBe("false");
        expect(container.querySelector("[data-open]")).toBeNull();
        for (const option of Array.from(timeList(container, 0).querySelectorAll<HTMLElement>('[role="option"]'))) {
            expect(option.getAttribute("aria-disabled")).toBe("true");
        }
    });

    it("受控 value 变化时显示文本与选中态同步", () => {
        const { container, root } = mountWithRoot(
            <DateTimePicker label="Appointment time" value={new Date(2026, 11, 18, 8, 5)} onValueChange={() => undefined} />,
        );
        const trigger = triggerOf(container);
        expect(trigger.textContent).toBe("2026-12-18 08:05");
        expect(optionByText(timeList(container, 0), "08").getAttribute("aria-selected")).toBe("true");
        expect(optionByText(timeList(container, 1), "05").getAttribute("aria-selected")).toBe("true");
        act(() => {
            root.render(
                <DateTimePicker label="Appointment time" value={new Date(2026, 11, 19, 21, 45)} onValueChange={() => undefined} />,
            );
        });
        expect(trigger.textContent).toBe("2026-12-19 21:45");
        expect(optionByText(timeList(container, 0), "21").getAttribute("aria-selected")).toBe("true");
        expect(optionByText(timeList(container, 1), "45").getAttribute("aria-selected")).toBe("true");
    });
});