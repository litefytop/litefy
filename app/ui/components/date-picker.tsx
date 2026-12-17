"use client";
import * as React from "react";
import { CalendarIcon } from "../icons/icon-calendar";
import { CheckIcon } from "../icons/icon-check";
import { XIcon as CloseIcon } from "../icons/icon-x";
import { type CalendarClassNames, type CalendarRange, type CalendarView, Calendar } from "./calendar";
import { Field } from "./field";
import { PopoverContent } from "./popover";
import { Button } from "./button";
import { currentDate, isSameDate, startOfMonth, toISODate } from "../utils/date-math";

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

export interface DateRange {
    start: Date | null;
    end: Date | null;
}

export interface DatePickerPreset {
    label: string;
    value: Date | DateRange;
}

export interface DatePickerClassNames {
    root?: string;
    trigger?: string;
    icon?: string;
    text?: string;
    label?: string;
    trailing?: string;
    trailingClose?: string;
    suffix?: string;
    presets?: string;
    presetList?: string;
    preset?: string;
    popover?: string;
    panel?: string;
    invalid?: string;
    calendar?: CalendarClassNames;
}

export interface DatePickerStyles {
    root?: React.CSSProperties;
    trigger?: React.CSSProperties;
    icon?: React.CSSProperties;
    text?: React.CSSProperties;
    trailing?: React.CSSProperties;
    presets?: React.CSSProperties;
    presetList?: React.CSSProperties;
    preset?: React.CSSProperties;
    popover?: React.CSSProperties;
    panel?: React.CSSProperties;
    invalid?: React.CSSProperties;
}

export interface DatePickerProps {
    mode?: "single" | "range";
    value?: Date | null | DateRange;
    defaultValue?: Date | null | DateRange;
    onValueChange?: (value: Date | null | DateRange) => void;
    label?: React.ReactNode;
    separator?: string;
    clearText?: string;
    invalidText?: string;
    weekdayLabels?: string[];
    monthLabels?: string[];
    isDateDisabled?: (date: Date) => boolean;
    firstDayOfWeek?: 0 | 1;
    presets?: DatePickerPreset[];
    disabled?: boolean;
    invalid?: boolean;
    trailing?: React.ReactNode;
    onKeyDown?: React.KeyboardEventHandler<HTMLElement>;
    className?: string;
    classNames?: DatePickerClassNames;
    styles?: DatePickerStyles;
}

const EMPTY: DateRange = { start: null, end: null };

function toCalendarRange(value: Date | null | DateRange): CalendarRange {
    if (!value || value instanceof Date) return { start: value ?? null, end: null };
    return { start: value.start, end: value.end };
}

function rangeSignature(value: DateRange): string {
    return `${value.start ? toISODate(value.start) : ""}|${value.end ? toISODate(value.end) : ""}`;
}

function presetMatches(preset: DatePickerPreset, value: Date | null | DateRange): boolean {
    if (preset.value instanceof Date) {
        return value instanceof Date && value !== null && isSameDate(preset.value, value);
    }
    if (value === null || value instanceof Date) return false;
    const { start, end } = preset.value;
    return (
        (!!start === !!value.start) &&
        (!!end === !!value.end) &&
        (!start || !value.start || isSameDate(start, value.start)) &&
        (!end || !value.end || isSameDate(end, value.end))
    );
}

export function DatePicker({
    mode = "single",
    value: controlledValue,
    defaultValue,
    onValueChange,
    label,
    separator = "–",
    clearText = "Clear",
    invalidText = "Start must not exceed end",
    weekdayLabels,
    monthLabels,
    isDateDisabled,
    firstDayOfWeek = 0,
    presets,
    disabled,
    invalid,
    trailing,
    onKeyDown,
    className,
    classNames,
    styles,
}: DatePickerProps) {
    const range = mode === "range";
    const emptyValue: Date | null | DateRange = range ? EMPTY : null;

    const [internal, setInternal] = React.useState<Date | null | DateRange>(() => defaultValue ?? emptyValue);
    const value = controlledValue !== undefined ? controlledValue : internal;
    const singleValue = range ? null : ((value instanceof Date || value === null) ? value : null);
    const rangeValue: DateRange = range && !(value instanceof Date)
        ? { start: value?.start ?? null, end: value?.end ?? null }
        : EMPTY;

    const [open, setOpen] = React.useState(false);
    const hasMenu = !!presets && presets.length > 0;
    const [picking, setPicking] = React.useState<"start" | "end">("start");
    const [selected, setSelected] = React.useState<Date | null>(singleValue);
    const [selectedRange, setSelectedRange] = React.useState<CalendarRange>(() => toCalendarRange(rangeValue));
    const [hoveredDate, setHoveredDate] = React.useState<Date | null>(null);
    const [view, setView] = React.useState<CalendarView>("days");
    const [visibleMonth, setVisibleMonth] = React.useState<Date>(() =>
        startOfMonth(singleValue ?? rangeValue.start ?? currentDate()),
    );
    const panelRef = React.useRef<HTMLDivElement | null>(null);
    const handlePanelArrowKeys = usePanelFocus({ open, panelRef });
    const anchorName = `--date-picker-${React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "")}`;
    const panelId = `${anchorName}-panel`;

    const handleOpenChange = (next: boolean) => {
        if (disabled && next) return;
        setOpen(next);
        if (!next) setHoveredDate(null);
    };

    const signature = range ? rangeSignature(rangeValue) : singleValue ? toISODate(singleValue) : "";
    const [prevSignature, setPrevSignature] = React.useState(signature);
    if (signature !== prevSignature) {
        setPrevSignature(signature);
        if (range) {
            setSelectedRange(toCalendarRange(rangeValue));
            if (rangeValue.start) setVisibleMonth(startOfMonth(rangeValue.start));
        }
        else {
            setSelected(singleValue);
            if (singleValue) setVisibleMonth(startOfMonth(singleValue));
        }
    }

    const commitSingle = (date: Date) => {
        if (disabled) return;
        setSelected(date);
        setVisibleMonth(startOfMonth(date));
        setView("days");
        setInternal(date);
        setOpen(false);
        onValueChange?.(date);
    };

    const commitRange = (next: DateRange) => {
        if (disabled) return;
        setSelectedRange({ start: next.start, end: next.end });
        setInternal({ start: next.start, end: next.end });
        onValueChange?.({ start: next.start, end: next.end });
    };

    const clearValue = () => {
        if (disabled || (range ? !rangeValue.start && !rangeValue.end : !singleValue)) return;
        setHoveredDate(null);
        setPicking("start");
        setInternal(emptyValue);
        if (range) setSelectedRange({ start: null, end: null });
        else setSelected(null);
        onValueChange?.(emptyValue);
    };

    const openPicker = () => {
        if (disabled) return;
        if (range) setPicking(rangeValue.start && !rangeValue.end ? "end" : "start");
        setOpen(true);
    };

    const applyPreset = (preset: DatePickerPreset) => {
        if (disabled) return;
        if (range) {
            if (preset.value instanceof Date) return;
            commitRange({ start: preset.value.start, end: preset.value.end });
            setPicking("start");
            setOpen(false);
            return;
        }
        if (!(preset.value instanceof Date)) return;
        commitSingle(preset.value);
    };

    const handleSelect = (date: Date) => {
        if (disabled) return;
        if (!range) {
            commitSingle(date);
            return;
        }
        if (picking === "start" || selectedRange.end) {
            setSelectedRange({ start: date, end: null });
            setHoveredDate(null);
            setPicking("end");
            return;
        }
        if (selectedRange.start && date.getTime() < selectedRange.start.getTime()) {
            setSelectedRange({ start: date, end: null });
            setHoveredDate(null);
            setPicking("end");
            return;
        }
        const start = selectedRange.start ?? date;
        commitRange({ start, end: date });
        setPicking("start");
        setOpen(false);
    };

    const handleTriggerKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
        if (disabled) return;
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (e.key === "Backspace") {
            if (range ? rangeValue.start || rangeValue.end : singleValue) {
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

    const previewRange: CalendarRange = range && (selectedRange.end || !selectedRange.start)
        ? selectedRange
        : { start: selectedRange.start, end: hoveredDate };

    const rangeInvalid = !!(selectedRange.start && selectedRange.end && selectedRange.end < selectedRange.start);

    const renderPresetRows = () =>
        presets?.map((preset) => {
            const active = presetMatches(preset, range ? rangeValue : singleValue);
            return (
                <Button
                    key={preset.label}
                    type="button"
                    disabled={disabled}
                    aria-pressed={active}
                    data-selected={active || undefined}
                    onClick={() => applyPreset(preset)}
                    className={classNames?.preset}
                    style={styles?.preset}
                >
                    {preset.label}
                    {active ? <CheckIcon aria-hidden /> : null}
                </Button>
            );
        });

    let displayText: string | null;
    if (range) {
        displayText = rangeValue.start && rangeValue.end
            ? `${toISODate(rangeValue.start)} ${separator} ${toISODate(rangeValue.end)}`
            : rangeValue.start || rangeValue.end ? toISODate(rangeValue.start ?? rangeValue.end!) : null;
    }
    else {
        displayText = singleValue ? toISODate(singleValue) : null;
    }

    const emptyDescription = range ? "Select a date range" : "Select a date";
    const clearable = range && Boolean(rangeValue.start || rangeValue.end);

    return (
        <>
            <Field
                data-anchor-name={anchorName}
                style={styles?.root}
                className={[classNames?.root, className].filter(Boolean).join(" ") || undefined}
                data-open={open || undefined}
                data-invalid={invalid || undefined}
                data-incomplete={range && (!rangeValue.start || !rangeValue.end) ? "true" : undefined}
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
                    aria-label={typeof label === "string" ? label : emptyDescription}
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
                {hasMenu ? (
                    <div className={classNames?.presets} style={styles?.presets}>
                        <div className={classNames?.presetList} style={styles?.presetList}>
                            {renderPresetRows()}
                        </div>
                        <Calendar
                            disabled={disabled}
                            className={classNames?.panel}
                            style={styles?.panel}
                            value={range ? selectedRange.start : selected}
                            range={range ? previewRange : undefined}
                            weekdayLabels={weekdayLabels}
                            monthLabels={monthLabels}
                            visibleMonth={visibleMonth}
                            view={view}
                            onChange={handleSelect}
                            onVisibleMonthChange={setVisibleMonth}
                            onViewChange={setView}
                            onHoverDateChange={range ? setHoveredDate : undefined}
                            isDateDisabled={isDateDisabled}
                            firstDayOfWeek={firstDayOfWeek}
                            classNames={classNames?.calendar}
                        />
                    </div>
                ) : (
                    <Calendar
                        disabled={disabled}
                        className={classNames?.panel}
                        style={styles?.panel}
                        value={range ? selectedRange.start : selected}
                        range={range ? previewRange : undefined}
                        weekdayLabels={weekdayLabels}
                        monthLabels={monthLabels}
                        visibleMonth={visibleMonth}
                        view={view}
                        onChange={handleSelect}
                        onVisibleMonthChange={setVisibleMonth}
                        onViewChange={setView}
                        onHoverDateChange={range ? setHoveredDate : undefined}
                        isDateDisabled={isDateDisabled}
                        firstDayOfWeek={firstDayOfWeek}
                        classNames={classNames?.calendar}
                    />
                )}
                {range ? (
                    <div className={classNames?.invalid} style={styles?.invalid} role="alert">
                        {rangeInvalid ? invalidText : ""}
                    </div>
                ) : null}
            </PopoverContent>
        </>
    );
}
