"use client";
import * as React from "react";
import { CalendarIcon } from "../icons/icon-calendar";
import { XIcon as CloseIcon } from "../icons/icon-x";
import { Calendar, type CalendarClassNames, type CalendarView } from "./calendar";
import { Field } from "./field";
import { ListBox } from "./listbox";
import { PopoverContent } from "./popover";
import { Button } from "./button";
import { currentDate, dateFromParts, startOfMonth, toISODate } from "../utils/date-math";

const HOURS = /* @__PURE__ */ Array.from({ length: 24 }, (_, index) => index);

function pad2(value: number): string {
    return String(value).padStart(2, "0");
}

function usePanelFocus({ open, panelRef }: { open: boolean; panelRef: React.RefObject<HTMLElement | null> }) {
    return React.useCallback((e: React.KeyboardEvent<HTMLElement>) => {
        if (!open)
            return;
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp")
            return;
        const panel = panelRef.current;
        if (!panel)
            return;
        e.preventDefault();
        const focusables = Array.from(panel.querySelectorAll<HTMLElement>('button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
        const target = e.key === "ArrowDown" ? focusables[0] : focusables.at(-1);
        (target ?? panel).focus();
    }, [open, panelRef]);
}

function validMinuteStep(step: number): number {
    if (!Number.isFinite(step)) return 1;
    return Math.max(1, Math.min(60, Math.trunc(step)));
}

export function toDicomDateTime(date: Date): string {
    return `${date.getFullYear()}${pad2(date.getMonth() + 1)}${pad2(date.getDate())}${pad2(date.getHours())}${pad2(date.getMinutes())}${pad2(date.getSeconds())}`;
}

export interface DateTimePickerClassNames {
    root?: string;
    trigger?: string;
    icon?: string;
    text?: string;
    label?: string;
    suffix?: string;
    trailing?: string;
    trailingClose?: string;
    popover?: string;
    body?: string;
    panel?: string;
    calendar?: CalendarClassNames;
    time?: string;
    timeColumn?: string;
    timeHeader?: string;
    timeList?: string;
    timeListRoot?: string;
    timeOption?: string;
}

export interface DateTimePickerStyles {
    root?: React.CSSProperties;
    trigger?: React.CSSProperties;
    icon?: React.CSSProperties;
    text?: React.CSSProperties;
    trailing?: React.CSSProperties;
    popover?: React.CSSProperties;
    body?: React.CSSProperties;
    panel?: React.CSSProperties;
    time?: React.CSSProperties;
    timeColumn?: React.CSSProperties;
    timeHeader?: React.CSSProperties;
    timeList?: React.CSSProperties;
    timeListRoot?: React.CSSProperties;
    timeOption?: React.CSSProperties;
}

export interface DateTimePickerProps {
    value?: Date | null;
    defaultValue?: Date | null;
    onValueChange?: (value: Date | null) => void;
    label?: React.ReactNode;
    clearText?: string;
    weekdayLabels?: string[];
    monthLabels?: string[];
    hourLabel?: string;
    minuteLabel?: string;
    minuteStep?: number;
    isDateDisabled?: (date: Date) => boolean;
    firstDayOfWeek?: 0 | 1;
    disabled?: boolean;
    invalid?: boolean;
    trailing?: React.ReactNode;
    onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
    className?: string;
    classNames?: DateTimePickerClassNames;
    styles?: DateTimePickerStyles;
}

export function DateTimePicker({
    value: controlledValue,
    defaultValue,
    onValueChange,
    label,
    clearText = "Clear",
    weekdayLabels,
    monthLabels,
    hourLabel = "Hour",
    minuteLabel = "Minute",
    minuteStep = 1,
    isDateDisabled,
    firstDayOfWeek = 0,
    disabled,
    invalid,
    trailing,
    onKeyDown,
    className,
    classNames,
    styles,
}: DateTimePickerProps) {
    const [internal, setInternal] = React.useState<Date | null>(() => defaultValue ?? null);
    const value = controlledValue !== undefined ? controlledValue : internal;
    const singleValue = value instanceof Date ? value : null;

    const [selectedDate, setSelectedDate] = React.useState<Date | null>(() =>
        singleValue ? dateFromParts(singleValue.getFullYear(), singleValue.getMonth(), singleValue.getDate()) : null,
    );
    const [hours, setHours] = React.useState(() => (singleValue ? singleValue.getHours() : 0));
    const [minutes, setMinutes] = React.useState(() => (singleValue ? singleValue.getMinutes() : 0));
    const [open, setOpen] = React.useState(false);
    const [view, setView] = React.useState<CalendarView>("days");
    const [visibleMonth, setVisibleMonth] = React.useState<Date>(() => startOfMonth(singleValue ?? currentDate()));
    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const handlePanelArrowKeys = usePanelFocus({ open, panelRef });
    const anchorName = `--date-time-picker-${React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "")}`;
    const panelId = `${anchorName}-panel`;

    const step = validMinuteStep(minuteStep);
    const minuteOptions = React.useMemo(
        () => Array.from({ length: Math.ceil(60 / step) }, (_, index) => index * step),
        [step],
    );

    const handleOpenChange = (next: boolean) => {
        if (disabled && next) return;
        setOpen(next);
    };

    const signature = singleValue ? String(singleValue.getTime()) : "";
    const [prevSignature, setPrevSignature] = React.useState(signature);
    if (signature !== prevSignature) {
        setPrevSignature(signature);
        setSelectedDate(singleValue ? dateFromParts(singleValue.getFullYear(), singleValue.getMonth(), singleValue.getDate()) : null);
        setHours(singleValue ? singleValue.getHours() : 0);
        setMinutes(singleValue ? singleValue.getMinutes() : 0);
        if (singleValue) setVisibleMonth(startOfMonth(singleValue));
    }

    const commit = (date: Date | null, nextHours: number, nextMinutes: number) => {
        if (disabled || !date) return;
        const next = new Date(date.getFullYear(), date.getMonth(), date.getDate(), nextHours, nextMinutes, 0, 0);
        setInternal(next);
        onValueChange?.(next);
    };

    const handleSelectDate = (date: Date) => {
        if (disabled) return;
        const day = dateFromParts(date.getFullYear(), date.getMonth(), date.getDate());
        setSelectedDate(day);
        setVisibleMonth(startOfMonth(date));
        commit(day, hours, minutes);
    };

    const selectHour = (nextHours: number) => {
        if (disabled) return;
        const day = selectedDate ?? currentDate();
        if (!selectedDate) setSelectedDate(day);
        setHours(nextHours);
        commit(day, nextHours, minutes);
    };

    const selectMinute = (nextMinutes: number) => {
        if (disabled) return;
        const day = selectedDate ?? currentDate();
        if (!selectedDate) setSelectedDate(day);
        setMinutes(nextMinutes);
        commit(day, hours, nextMinutes);
    };

    const clearValue = () => {
        if (disabled || !singleValue) return;
        setSelectedDate(null);
        setHours(0);
        setMinutes(0);
        setInternal(null);
        onValueChange?.(null);
    };

    const openPicker = () => {
        if (disabled) return;
        setOpen(true);
    };

    const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
        if (disabled) return;
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "Backspace") {
            if (singleValue) {
                e.preventDefault();
                clearValue();
            }
            return;
        }
        if (e.key === "Escape") {
            handleOpenChange(false);
            return;
        }
        if (e.key === "ArrowDown" && !open) {
            e.preventDefault();
            openPicker();
            return;
        }
        handlePanelArrowKeys(e);
    };

    const displayText = singleValue
        ? `${toISODate(singleValue)} ${pad2(singleValue.getHours())}:${pad2(singleValue.getMinutes())}`
        : null;
    const clearable = Boolean(singleValue);

    const renderTimeColumn = (
        columnLabel: string,
        items: number[],
        selected: number,
        onSelect: (next: number) => void,
    ) => (
        <div className={classNames?.timeColumn} style={styles?.timeColumn}>
            <div className={classNames?.timeHeader} style={styles?.timeHeader} aria-hidden>
                {columnLabel}
            </div>
            <ListBox
                aria-label={columnLabel}
                items={items}
                getKey={(item) => item}
                renderItem={(item) => pad2(item)}
                isSelected={(item) => item === selected}
                onSelect={(item) => onSelect(item)}
                isItemDisabled={disabled ? () => true : undefined}
                className={classNames?.timeList}
                style={styles?.timeList}
                classNames={{
                    root: classNames?.timeListRoot,
                    item: classNames?.timeOption,
                }}
                styles={{ item: styles?.timeOption }}
            />
        </div>
    );

    return (
        <>
            <Field
                data-anchor-name={anchorName}
                style={styles?.root}
                className={[classNames?.root, className].filter(Boolean).join(" ") || undefined}
                data-open={open || undefined}
                data-invalid={invalid || undefined}
                data-disabled={disabled || undefined}
                aria-disabled={disabled || undefined}
                label={label}
                filled={Boolean(displayText)}
                focused={open}
                disabled={disabled}
                invalid={invalid}
                classNames={{ label: classNames?.label }}
                suffix={
                    trailing || clearable ? (
                        <span className={classNames?.suffix}>
                            {trailing ? (
                                <span className={classNames?.trailing} style={styles?.trailing}>
                                    {trailing}
                                </span>
                            ) : null}
                            {clearable ? (
                                <Button
                                    type="button"
                                    disabled={disabled}
                                    aria-label={clearText}
                                    className={classNames?.trailingClose}
                                    onClick={clearValue}
                                >
                                    <CloseIcon aria-hidden />
                                </Button>
                            ) : null}
                        </span>
                    ) : undefined
                }
            >
                <Button
                    type="button"
                    disabled={disabled}
                    aria-haspopup="dialog"
                    aria-expanded={open}
                    aria-controls={panelId}
                    aria-label={typeof label === "string" ? label : "Select date and time"}
                    onClick={() => (open ? handleOpenChange(false) : openPicker())}
                    onKeyDown={handleTriggerKeyDown}
                    className={classNames?.trigger}
                    style={styles?.trigger}
                >
                    <span className={classNames?.text} style={styles?.text}>
                        {displayText ?? ""}
                    </span>
                    {clearable ? null : (
                        <span className={classNames?.icon} style={styles?.icon} aria-hidden>
                            <CalendarIcon />
                        </span>
                    )}
                </Button>
            </Field>
            <PopoverContent
                open={open}
                onOpenChange={handleOpenChange}
                ref={panelRef}
                id={panelId}
                anchorName={anchorName}
                placement={{ matchWidth: false }}
                autofocus={false}
                restoreFocus
                onKeyDown={(e) => {
                    if (e.key === "Escape") {
                        e.preventDefault();
                        handleOpenChange(false);
                    }
                }}
                style={styles?.popover}
                className={classNames?.popover}
            >
                <div className={classNames?.body} style={styles?.body}>
                    <Calendar
                        disabled={disabled}
                        className={classNames?.panel}
                        style={styles?.panel}
                        value={selectedDate}
                        weekdayLabels={weekdayLabels}
                        monthLabels={monthLabels}
                        visibleMonth={visibleMonth}
                        view={view}
                        onChange={handleSelectDate}
                        onVisibleMonthChange={setVisibleMonth}
                        onViewChange={setView}
                        isDateDisabled={isDateDisabled}
                        firstDayOfWeek={firstDayOfWeek}
                        classNames={classNames?.calendar}
                    />
                    <div className={classNames?.time} style={styles?.time}>
                        {renderTimeColumn(hourLabel, HOURS, hours, selectHour)}
                        {renderTimeColumn(minuteLabel, minuteOptions, minutes, selectMinute)}
                    </div>
                </div>
            </PopoverContent>
        </>
    );
}