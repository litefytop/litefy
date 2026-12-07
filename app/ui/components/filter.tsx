"use client";
import * as React from "react";
import { Check, Search } from "./icons";
import { Input } from "./input";
import { NumberRangeInput } from "./number-range-input";
import { DatePicker, type DatePickerPreset, type DateRange } from "./date-picker";
import { Drawer, type DrawerPlacement } from "./drawer";
import {
    FilterCombobox,
    type FilterComboboxClassNames,
    type FilterComboboxDialogClassNames,
} from "./filter-combobox";
import { type FilterComboboxField } from "../utils/combobox-query";
import { type FilterOperator, type FilterRule, splitSegments } from "../utils/filter-query";
import { parseISODate, toISODate, currentDate, addDays, addMonths, dateFromParts, endOfMonth, startOfMonth } from "../utils/date-math";

export type FilterFieldType = "text" | "enum" | "number" | "date";

export interface FilterFieldConfig {
    name: string;
    label: string;
    type: FilterFieldType;
    icon?: React.ReactNode;
    options?: { label: string; value: string }[];
    min?: number;
    max?: number;
}

export interface FilterTexts {
    triggerText?: string;
    closeText?: string;
    searchPlaceholder?: string;
    searchLabel?: string;
    advancedFilterText?: string;
    minLabel?: string;
    maxLabel?: string;
    clearText?: string;
    todayText?: string;
    yesterdayText?: string;
    thisMonthText?: string;
    lastMonthText?: string;
    thisYearText?: string;
}

export interface FilterControlClassNames<P> {
    className?: string;
    classNames?: P extends { classNames?: infer C } ? NonNullable<C> : never;
    styles?: P extends { styles?: infer S } ? NonNullable<S> : never;
    fieldClassNames?: P extends { fieldClassNames?: infer F } ? NonNullable<F> : never;
}

export interface FilterDrawerSlot {
    className?: string;
    classNames?: React.ComponentProps<typeof Drawer>["classNames"];
    styles?: React.ComponentProps<typeof Drawer>["styles"];
}

export interface FilterClassNames {
    root?: string;
    trigger?: string;
    count?: string;
    drawer?: FilterDrawerSlot;
    panel?: string;
    footer?: string;
    close?: string;
    section?: string;
    sectionTitle?: string;
    titleIcon?: string;
    option?: string;
    advanced?: string;
    search?: FilterControlClassNames<React.ComponentProps<typeof Input>>;
    numberRange?: FilterControlClassNames<React.ComponentProps<typeof NumberRangeInput>>;
    date?: FilterControlClassNames<React.ComponentProps<typeof DatePicker>>;
    combobox?: FilterComboboxClassNames;
    comboboxDialog?: FilterComboboxDialogClassNames;
}

export interface FilterStyles {
    root?: React.CSSProperties;
    trigger?: React.CSSProperties;
    count?: React.CSSProperties;
    panel?: React.CSSProperties;
    footer?: React.CSSProperties;
    close?: React.CSSProperties;
    section?: React.CSSProperties;
    sectionTitle?: React.CSSProperties;
    titleIcon?: React.CSSProperties;
    option?: React.CSSProperties;
    advanced?: React.CSSProperties;
}

export interface FilterProps {
    fields: FilterFieldConfig[];
    value?: FilterRule[];
    defaultValue?: FilterRule[];
    onChange?: (rules: FilterRule[]) => void;
    searchField?: string;
    placement?: DrawerPlacement;
    disabled?: boolean;
    texts?: FilterTexts;
    className?: string;
    style?: React.CSSProperties;
    classNames?: FilterClassNames;
    styles?: FilterStyles;
}

const DEFAULT_TEXTS: Required<FilterTexts> = {
    triggerText: "Filters",
    closeText: "Close",
    searchPlaceholder: "Search",
    searchLabel: "Search",
    advancedFilterText: "Advanced filter",
    minLabel: "Min",
    maxLabel: "Max",
    clearText: "Clear",
    todayText: "Today",
    yesterdayText: "Yesterday",
    thisMonthText: "This month",
    lastMonthText: "Last month",
    thisYearText: "This year",
};

const SEARCH_FIELD_DEFAULT = "q";

const COMBO_OPERATORS: Record<FilterFieldType, FilterOperator[]> = {
    text: ["contains", "notContains", "isEmpty", "isNotEmpty"],
    enum: ["is", "isNot", "isEmpty", "isNotEmpty"],
    number: ["gte", "lte", "between", "isEmpty", "isNotEmpty"],
    date: ["is", "before", "after", "between", "isEmpty", "isNotEmpty"],
};

const NUMBER_MAX_DEFAULT = 99999;

function findRule(rules: FilterRule[], field: string): FilterRule | null {
    return rules.find((rule) => rule.field === field) ?? null;
}

function withRule(
    rules: FilterRule[],
    field: string,
    rule: { operator: FilterOperator; value: string | string[] | null } | null,
): FilterRule[] {
    const rest = rules.filter((item) => item.field !== field);
    return rule ? [...rest, { id: `filter-${field}`, field, operator: rule.operator, value: rule.value }] : rest;
}

function rulePair(rule: FilterRule | null): [string | null, string | null] {
    if (!rule) return [null, null];
    const value = rule.value;
    if (rule.operator === "between" || rule.operator === "notBetween") {
        const parts = Array.isArray(value) ? value : typeof value === "string" ? splitSegments(value) : [];
        return [parts[0] ?? null, parts[1] ?? null];
    }
    if (rule.operator === "gte" || rule.operator === "after") {
        return [typeof value === "string" ? value : null, null];
    }
    if (rule.operator === "lte" || rule.operator === "before") {
        return [null, typeof value === "string" ? value : null];
    }
    return [null, null];
}

function pairToRule(
    field: string,
    start: string | null,
    end: string | null,
    between: FilterOperator = "between",
    startOnly: FilterOperator = "gte",
    endOnly: FilterOperator = "lte",
): { operator: FilterOperator; value: string | string[] | null } | null {
    if (start && end) return { operator: between, value: [start, end] };
    if (start) return { operator: startOnly, value: start };
    if (end) return { operator: endOnly, value: end };
    return null;
}

function enumValues(rule: FilterRule | null): string[] {
    if (!rule || rule.operator !== "is") return [];
    if (Array.isArray(rule.value)) return rule.value;
    return typeof rule.value === "string" ? [rule.value] : [];
}

export function Filter({
    fields,
    value: controlledValue,
    defaultValue,
    onChange,
    searchField = SEARCH_FIELD_DEFAULT,
    placement = "left",
    disabled,
    texts,
    className,
    style,
    classNames,
    styles,
}: FilterProps) {
    const resolvedTexts = { ...DEFAULT_TEXTS, ...texts };
    const [internal, setInternal] = React.useState<FilterRule[]>(() => defaultValue ?? []);
    const [open, setOpen] = React.useState(false);
    const rules = controlledValue ?? internal;

    const commit = (next: FilterRule[]) => {
        if (disabled) return;
        if (controlledValue === undefined) setInternal(next);
        onChange?.(next);
    };

    const setFieldRule = (
        field: string,
        rule: { operator: FilterOperator; value: string | string[] | null } | null,
    ) => {
        commit(withRule(rules, field, rule));
    };

    const searchValue = findRule(rules, searchField);
    const searchText = searchValue && typeof searchValue.value === "string" ? searchValue.value : "";
    const hasSearch = fields.some((field) => field.type === "text");
    const conditionFields = fields.filter((field) => field.type !== "text");
    const comboboxFields: FilterComboboxField[] = fields.map((field) => ({
        name: field.name,
        label: field.label,
        type: field.type,
        operators: COMBO_OPERATORS[field.type],
        options: field.options,
    }));

    const renderSection = (field: FilterFieldConfig) => {
        const labelId = `filter-label-${field.name}`;
        const rule = findRule(rules, field.name);
        return (
            <div
                key={field.name}
                className={classNames?.section}
                style={styles?.section}
                data-field={field.name}
                data-type={field.type}
            >
                <div className={classNames?.sectionTitle} style={styles?.sectionTitle} id={labelId}>
                    {field.icon ? (
                        <span className={classNames?.titleIcon} style={styles?.titleIcon} aria-hidden>
                            {field.icon}
                        </span>
                    ) : null}
                    <span>{field.label}</span>
                </div>
                {field.type === "enum" ? (
                    <div role="group" aria-labelledby={labelId}>
                        {(field.options ?? []).map((option) => {
                            const selected = enumValues(rule).includes(option.value);
                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    aria-pressed={selected}
                                    data-selected={selected || undefined}
                                    onClick={() => {
                                        const values = enumValues(rule);
                                        const next = selected
                                            ? values.filter((item) => item !== option.value)
                                            : [...values, option.value];
                                        setFieldRule(
                                            field.name,
                                            next.length > 0 ? { operator: "is", value: next } : null,
                                        );
                                    }}
                                    disabled={disabled}
                                    className={classNames?.option}
                                    style={styles?.option}
                                >
                                    {option.label}
                                    {selected ? <Check aria-hidden /> : null}
                                </button>
                            );
                        })}
                    </div>
                ) : null}
                {field.type === "number" ? (
                    <NumberRangeInput
                        value={{ start: rulePair(rule)[0], end: rulePair(rule)[1] }}
                        onValueChange={(range) =>
                            setFieldRule(field.name, pairToRule(field.name, range.start, range.end))
                        }
                        startPlaceholder={resolvedTexts.minLabel}
                        endPlaceholder={resolvedTexts.maxLabel}
                        maxLength={String(field.max ?? NUMBER_MAX_DEFAULT).length}
                        disabled={disabled}
                        className={classNames?.numberRange?.className}
                        classNames={classNames?.numberRange?.classNames}
                        styles={classNames?.numberRange?.styles}
                    />
                ) : null}
                {field.type === "date" ? (
                    (() => {
                        const [start, end] = rulePair(rule);
                        /* 快捷区间的语义换算在 Filter 现算（date-math），规则值存绝对日期。 */
                        const today = currentDate();
                        const lastMonth = addMonths(today, -1);
                        const year = today.getFullYear();
                        const datePresets: DatePickerPreset[] = [
                            { label: resolvedTexts.todayText, value: { start: today, end: today } },
                            { label: resolvedTexts.yesterdayText, value: { start: addDays(today, -1), end: addDays(today, -1) } },
                            { label: resolvedTexts.thisMonthText, value: { start: startOfMonth(today), end: endOfMonth(today) } },
                            { label: resolvedTexts.lastMonthText, value: { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth) } },
                            {
                                label: resolvedTexts.thisYearText,
                                value: {
                                    start: startOfMonth(dateFromParts(year, 0, 1)),
                                    end: endOfMonth(dateFromParts(year, 11, 1)),
                                },
                            },
                        ];
                        return (
                            <DatePicker
                                mode="range"
                                value={{
                                    start: start ? parseISODate(start) : null,
                                    end: end ? parseISODate(end) : null,
                                }}
                                presets={datePresets}
                                onValueChange={(next) => {
                                    const picked = next as DateRange;
                                    setFieldRule(
                                        field.name,
                                        pairToRule(
                                            field.name,
                                            picked.start ? toISODate(picked.start) : null,
                                            picked.end ? toISODate(picked.end) : null,
                                            "between",
                                            "after",
                                            "before",
                                        ),
                                    );
                                }}
                                clearText={resolvedTexts.clearText}
                                disabled={disabled}
                                className={classNames?.date?.className}
                                classNames={classNames?.date?.classNames}
                                styles={classNames?.date?.styles}
                            />
                        );
                    })()
                ) : null}
            </div>
        );
    };

    const advanced = (
        <div className={classNames?.advanced} style={styles?.advanced}>
            <span className="sr-only">{resolvedTexts.advancedFilterText}</span>
            <FilterCombobox
                fields={comboboxFields}
                value={rules}
                onChange={commit}
                disabled={disabled}
                texts={{
                    triggerText: resolvedTexts.advancedFilterText,
                    placeholder: resolvedTexts.advancedFilterText,
                }}
                classNames={classNames?.combobox}
                dialogClassNames={classNames?.comboboxDialog}
            />
        </div>
    );

    return (
        <div
            className={[classNames?.root, className].filter(Boolean).join(" ") || undefined}
            style={{ ...styles?.root, ...style }}
            data-disabled={disabled || undefined}
            aria-disabled={disabled || undefined}
        >
            <button
                type="button"
                className={classNames?.trigger}
                style={styles?.trigger}
                onClick={() => setOpen(true)}
                disabled={disabled}
                aria-haspopup="dialog"
                aria-expanded={open}
            >
                <span>{resolvedTexts.triggerText}</span>
                {rules.length > 0 ? (
                    <span className={classNames?.count} style={styles?.count}>
                        {rules.length}
                    </span>
                ) : null}
            </button>
            <Drawer
                open={open}
                onOpenChange={setOpen}
                placement={placement}
                size="sm"
                className={classNames?.drawer?.className}
                classNames={classNames?.drawer?.classNames}
                styles={classNames?.drawer?.styles}
            >
                <div className={classNames?.panel} style={styles?.panel}>
                    {hasSearch ? (
                        <Input
                            value={searchText}
                            onChange={(event) =>
                                setFieldRule(
                                    searchField,
                                    event.target.value
                                        ? { operator: "contains", value: event.target.value }
                                        : null,
                                )
                            }
                            placeholder={resolvedTexts.searchPlaceholder}
                            aria-label={resolvedTexts.searchLabel}
                            disabled={disabled}
                            trailing={<Search aria-hidden />}
                            className={classNames?.search?.className}
                            classNames={classNames?.search?.classNames}
                            styles={classNames?.search?.styles}
                        />
                    ) : null}
                    {conditionFields.map((field) => renderSection(field))}
                    {advanced}
                </div>
                <div className={classNames?.footer} style={styles?.footer}>
                    <button
                        type="button"
                        className={classNames?.close}
                        style={styles?.close}
                        onClick={() => setOpen(false)}
                    >
                        {resolvedTexts.closeText}
                    </button>
                </div>
            </Drawer>
        </div>
    );
}
