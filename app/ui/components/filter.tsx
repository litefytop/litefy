"use client";
import * as React from "react";
import { Check, ChevronDown, X } from "./icons";
import { DatePicker, type DatePickerPreset, type DateRange } from "./date-picker";
import { Drawer, type DrawerPlacement } from "./drawer";
import { type FilterOperator, type FilterRule, normalizeDateText, splitSegments } from "../utils/filter-query";
import { parseISODate, toISODate, currentDate, addDays, addMonths, dateFromParts, endOfMonth, startOfMonth } from "../utils/date-math";

export type FilterFieldType = "text" | "enum" | "number" | "date";

export interface FilterFieldConfig {
    name: string;
    label: string;
    type: FilterFieldType;
    icon?: React.ReactNode;
    options?: { label: string; value: string }[];
    /* 字段上限：只决定 number 草稿器单值输入框的可输入位数（缺省 5 位） */
    max?: number;
}

export interface FilterTexts {
    triggerText?: string;
    closeText?: string;
    rulesTitle?: string;
    removeRuleText?: string;
    addRuleText?: string;
    fieldLabelText?: string;
    operatorLabelText?: string;
    valueLabelText?: string;
    sectionLockedText?: string;
    operatorLabels?: Partial<Record<FilterOperator, string>>;
    advancedFilterText?: string;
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
    chipsTitle?: string;
    chips?: string;
    chip?: string;
    chipLabel?: string;
    chipValue?: string;
    chipRemove?: string;
    footer?: string;
    close?: string;
    section?: string;
    sectionTitle?: string;
    titleIcon?: string;
    sectionCount?: string;
    sectionBody?: string;
    sectionLocked?: string;
    option?: string;
    numberRow?: string;
    numberOperator?: string;
    numberValue?: string;
    advanced?: string;
    advancedTrigger?: string;
    advancedBody?: string;
    advancedRow?: string;
    advancedSelect?: string;
    advancedValue?: string;
    advancedAdd?: string;
    date?: FilterControlClassNames<React.ComponentProps<typeof DatePicker>>;
}

export interface FilterStyles {
    root?: React.CSSProperties;
    trigger?: React.CSSProperties;
    count?: React.CSSProperties;
    panel?: React.CSSProperties;
    chipsTitle?: React.CSSProperties;
    chips?: React.CSSProperties;
    chip?: React.CSSProperties;
    chipLabel?: React.CSSProperties;
    chipValue?: React.CSSProperties;
    chipRemove?: React.CSSProperties;
    footer?: React.CSSProperties;
    close?: React.CSSProperties;
    section?: React.CSSProperties;
    sectionTitle?: React.CSSProperties;
    titleIcon?: React.CSSProperties;
    sectionCount?: React.CSSProperties;
    sectionBody?: React.CSSProperties;
    sectionLocked?: React.CSSProperties;
    option?: React.CSSProperties;
    numberRow?: React.CSSProperties;
    numberOperator?: React.CSSProperties;
    numberValue?: React.CSSProperties;
    advanced?: React.CSSProperties;
    advancedTrigger?: React.CSSProperties;
    advancedBody?: React.CSSProperties;
    advancedRow?: React.CSSProperties;
    advancedSelect?: React.CSSProperties;
    advancedValue?: React.CSSProperties;
    advancedAdd?: React.CSSProperties;
}

export interface FilterProps {
    fields: FilterFieldConfig[];
    value?: FilterRule[];
    defaultValue?: FilterRule[];
    onChange?: (rules: FilterRule[]) => void;
    /* 手风琴折叠（用户定 2026-12-08）：受控字段名数组；折叠不写规则 */
    collapsedFields?: string[];
    defaultCollapsedFields?: string[];
    onCollapsedFieldsChange?: (fields: string[]) => void;
    placement?: DrawerPlacement;
    disabled?: boolean;
    texts?: FilterTexts;
    className?: string;
    style?: React.CSSProperties;
    classNames?: FilterClassNames;
    styles?: FilterStyles;
}

const DEFAULT_TEXTS: Required<Omit<FilterTexts, "operatorLabels">> = {
    triggerText: "Filters",
    closeText: "Close",
    rulesTitle: "Applied rules",
    removeRuleText: "Remove filter",
    addRuleText: "Add",
    fieldLabelText: "Column",
    operatorLabelText: "Operator",
    valueLabelText: "Value",
    sectionLockedText: "Conflicting filters active — remove them above to edit here",
    advancedFilterText: "Advanced filter",
    clearText: "Clear",
    todayText: "Today",
    yesterdayText: "Yesterday",
    thisMonthText: "This month",
    lastMonthText: "Last month",
    thisYearText: "This year",
};

/* 操作符显示文案（用户定 2026-12-08）：chip 值段与高级编辑器操作符 select 共用 */
const DEFAULT_OPERATOR_LABELS: Record<FilterOperator, string> = {
    is: "is",
    isNot: "is not",
    contains: "contains",
    notContains: "does not contain",
    gt: "greater than",
    gte: "at least",
    lt: "less than",
    lte: "at most",
    between: "between",
    notBetween: "not between",
    before: "before",
    after: "after",
    isEmpty: "is empty",
    isNotEmpty: "is not empty",
};

const NUMBER_MAX_DEFAULT = 99999;

/* 段护栏（用户定 2026-12-08）：各段自管操作符之外的条件一律交高级筛选与 chip 区 */
const SECTION_OPERATORS: Record<"enum" | "number" | "date", FilterOperator[]> = {
    enum: ["is"],
    number: ["is", "gt", "lt"],
    date: ["between", "after", "before"],
};

/* text 不成段（用户定 2026-12-08），只出现在高级编辑器字段下拉 */
function sectionOperatorsOf(type: FilterFieldType): FilterOperator[] {
    return type === "text" ? [] : SECTION_OPERATORS[type];
}

/* 高级筛选行编辑器每类字段可用的运算符 */
const ADVANCED_OPERATORS: Record<FilterFieldType, FilterOperator[]> = {
    text: ["contains", "notContains", "isEmpty", "isNotEmpty"],
    enum: ["is", "isNot", "isEmpty", "isNotEmpty"],
    number: ["gt", "gte", "lt", "lte", "between", "isEmpty", "isNotEmpty"],
    date: ["is", "before", "after", "between", "isEmpty", "isNotEmpty"],
};

type NumberDraftOperator = (typeof SECTION_OPERATORS.number)[number];

type FieldRuleDraft = { operator: FilterOperator; value: string | string[] | null };

function fieldRulesOf(rules: FilterRule[], field: string): FilterRule[] {
    return rules.filter((rule) => rule.field === field);
}

/* 规则 id 一律 filter-${field}-${operator}（用户定 2026-12-08）：同字段同操作符替换、跨操作符追加 */
function upsertRule(rules: FilterRule[], field: string, operator: FilterOperator, value: string | string[] | null): FilterRule[] {
    const id = `filter-${field}-${operator}`;
    if (rules.some((rule) => rule.id === id)) {
        return rules.map((rule) => (rule.id === id ? { ...rule, value } : rule));
    }
    return [...rules, { id, field, operator, value }];
}

function dropRule(rules: FilterRule[], field: string, operator: FilterOperator): FilterRule[] {
    return rules.filter((rule) => !(rule.field === field && rule.operator === operator));
}

function operatorLabelOf(texts: FilterTexts | undefined, operator: FilterOperator): string {
    return texts?.operatorLabels?.[operator] ?? DEFAULT_OPERATOR_LABELS[operator];
}

/* chip 值摘要：string[] 以 `, ` 连接、string 原样、null（isEmpty / isNotEmpty）省略值段 */
function ruleValueText(rule: FilterRule): string {
    if (Array.isArray(rule.value)) return rule.value.join(", ");
    return typeof rule.value === "string" ? rule.value : "";
}

/* enum 规则派生：多选存 string[]，从单值字符串规则派生时视作单元素数组 */
function enumValues(rule: FilterRule | null): string[] {
    if (!rule || rule.operator !== "is") return [];
    if (Array.isArray(rule.value)) return rule.value;
    return typeof rule.value === "string" ? [rule.value] : [];
}

/* 区间类规则的当前值：between 取两端，gte / after 取起点，lte / before 取终点 */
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
    start: string | null,
    end: string | null,
    between: FilterOperator = "between",
    startOnly: FilterOperator = "gte",
    endOnly: FilterOperator = "lte",
): FieldRuleDraft | null {
    if (start && end) return { operator: between, value: [start, end] };
    if (start) return { operator: startOnly, value: start };
    if (end) return { operator: endOnly, value: end };
    return null;
}

/* 快捷区间在 Filter 现算成绝对日期，规则里不落「今天」「本月」这类相对语义 */
function datePresetsOf(texts: Required<Omit<FilterTexts, "operatorLabels">>): DatePickerPreset[] {
    const today = currentDate();
    const yesterday = addDays(today, -1);
    const lastMonth = addMonths(today, -1);
    const year = today.getFullYear();
    return [
        { label: texts.todayText, value: { start: today, end: today } },
        { label: texts.yesterdayText, value: { start: yesterday, end: yesterday } },
        { label: texts.thisMonthText, value: { start: startOfMonth(today), end: endOfMonth(today) } },
        { label: texts.lastMonthText, value: { start: startOfMonth(lastMonth), end: endOfMonth(lastMonth) } },
        {
            label: texts.thisYearText,
            value: {
                start: startOfMonth(dateFromParts(year, 0, 1)),
                end: endOfMonth(dateFromParts(year, 11, 1)),
            },
        },
    ];
}

/* number 草稿器（用户定 2026-12-08）：操作符三选 + 单值输入——
   同字段同操作符替换其值，跨操作符追加；区间由两条规则自然成立。 */
function NumberDraft(props: {
    field: FilterFieldConfig;
    rules: FilterRule[];
    onCommit: (next: FilterRule[]) => void;
    disabled?: boolean;
    maxLength: number;
    operatorLabels: FilterTexts["operatorLabels"];
    classNames?: FilterClassNames;
    styles?: FilterStyles;
}) {
    const { field, rules, onCommit, disabled, maxLength, operatorLabels, classNames, styles } = props;
    const own = fieldRulesOf(rules, field.name);
    const [operator, setOperator] = React.useState<NumberDraftOperator>(() => {
        const existing = own.find((rule) => SECTION_OPERATORS.number.includes(rule.operator));
        return existing ? (existing.operator as NumberDraftOperator) : "gt";
    });
    const existing = own.find((rule) => rule.operator === operator);
    const [draft, setDraft] = React.useState<string>(() => (typeof existing?.value === "string" ? existing.value : ""));

    const pickOperator = (next: NumberDraftOperator) => {
        setOperator(next);
        const target = own.find((rule) => rule.operator === next);
        setDraft(typeof target?.value === "string" ? target.value : "");
    };

    const commitDraft = () => {
        const text = draft.trim();
        if (!text) {
            if (existing) onCommit(dropRule(rules, field.name, operator));
            return;
        }
        if (existing && existing.value === text) return;
        onCommit(upsertRule(rules, field.name, operator, text));
    };

    return (
        <div className={classNames?.numberRow} style={styles?.numberRow}>
            {SECTION_OPERATORS.number.map((op) => (
                <button
                    key={op}
                    type="button"
                    aria-pressed={operator === op}
                    data-selected={operator === op || undefined}
                    disabled={disabled}
                    onClick={() => pickOperator(op as NumberDraftOperator)}
                    className={classNames?.numberOperator}
                    style={styles?.numberOperator}
                >
                    {operatorLabelOf({ operatorLabels }, op)}
                </button>
            ))}
            <input
                type="text"
                inputMode="numeric"
                value={draft}
                maxLength={maxLength}
                disabled={disabled}
                aria-label={field.label}
                className={classNames?.numberValue}
                style={styles?.numberValue}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                    if (event.key === "Enter") {
                        event.preventDefault();
                        commitDraft();
                    }
                }}
                onBlur={commitDraft}
            />
        </div>
    );
}

export function Filter({
    fields,
    value: controlledValue,
    defaultValue,
    onChange,
    collapsedFields,
    defaultCollapsedFields,
    onCollapsedFieldsChange,
    placement = "left",
    disabled,
    texts,
    className,
    style,
    classNames,
    styles,
}: FilterProps) {
    const resolvedTexts: Required<Omit<FilterTexts, "operatorLabels">> = { ...DEFAULT_TEXTS, ...texts };
    const [internal, setInternal] = React.useState<FilterRule[]>(() => defaultValue ?? []);
    const [open, setOpen] = React.useState(false);
    const rules = controlledValue ?? internal;

    const commit = (next: FilterRule[]) => {
        if (disabled) return;
        if (controlledValue === undefined) setInternal(next);
        onChange?.(next);
    };

    /* 手风琴：非受控默认全收起（用户定 2026-12-08），受控完全接管 */
    const conditionFields = fields.filter((field) => field.type !== "text");
    const [internalCollapsed, setInternalCollapsed] = React.useState<string[]>(() =>
        defaultCollapsedFields ?? conditionFields.map((field) => field.name),
    );
    const collapsed = collapsedFields ?? internalCollapsed;
    const toggleCollapsed = (name: string) => {
        const next = collapsed.includes(name) ? collapsed.filter((item) => item !== name) : [...collapsed, name];
        if (collapsedFields === undefined) setInternalCollapsed(next);
        onCollapsedFieldsChange?.(next);
    };

    const datePresets = datePresetsOf(resolvedTexts);

    /* chip 区：规则唯一权威展示与删除入口（用户定 2026-12-08） */
    const renderChip = (rule: FilterRule) => {
        const field = fields.find((item) => item.name === rule.field);
        const valueText = ruleValueText(rule);
        return (
            <li key={rule.id} data-rule-id={rule.id} className={classNames?.chip} style={styles?.chip}>
                <span className={classNames?.chipLabel} style={styles?.chipLabel}>
                    {field?.label ?? rule.field} {operatorLabelOf(texts, rule.operator)}
                </span>
                {valueText ? (
                    <span className={classNames?.chipValue} style={styles?.chipValue}>
                        {valueText}
                    </span>
                ) : null}
                <button
                    type="button"
                    className={classNames?.chipRemove}
                    style={styles?.chipRemove}
                    aria-label={resolvedTexts.removeRuleText}
                    disabled={disabled}
                    onClick={() => commit(rules.filter((item) => item.id !== rule.id))}
                >
                    <X aria-hidden />
                </button>
            </li>
        );
    };

    /* number 草稿器单值输入位数：按字段上限给，缺省 5 位 */
    const maxLengthOf = (field: FilterFieldConfig) => String(field.max ?? NUMBER_MAX_DEFAULT).length;

    const renderSection = (field: FilterFieldConfig) => {
        const labelId = `filter-label-${field.name}`;
        const bodyId = `filter-body-${field.name}`;
        const own = fieldRulesOf(rules, field.name);
        /* 段护栏（用户定 2026-12-08）：规则数越界或操作符越界即整段锁定，删除 chip 自动解除 */
        const locked = own.length > 1 || own.some((rule) => !sectionOperatorsOf(field.type).includes(rule.operator));
        const isCollapsed = collapsed.includes(field.name);
        return (
            <div
                key={field.name}
                className={classNames?.section}
                style={styles?.section}
                data-field={field.name}
                data-type={field.type}
                data-locked={locked || undefined}
            >
                <button
                    type="button"
                    id={labelId}
                    className={classNames?.sectionTitle}
                    style={styles?.sectionTitle}
                    aria-expanded={!isCollapsed}
                    aria-controls={bodyId}
                    data-expanded={!isCollapsed || undefined}
                    disabled={disabled}
                    onClick={() => toggleCollapsed(field.name)}
                >
                    <ChevronDown aria-hidden />
                    {field.icon ? (
                        <span className={classNames?.titleIcon} style={styles?.titleIcon} aria-hidden>
                            {field.icon}
                        </span>
                    ) : null}
                    <span>{field.label}</span>
                    {own.length > 0 ? (
                        <span className={classNames?.sectionCount} style={styles?.sectionCount}>
                            {own.length}
                        </span>
                    ) : null}
                </button>
                {!isCollapsed ? (
                    locked ? (
                        <div className={classNames?.sectionLocked} style={styles?.sectionLocked}>
                            {resolvedTexts.sectionLockedText}
                        </div>
                    ) : (
                        <div
                            id={bodyId}
                            role="group"
                            aria-labelledby={labelId}
                            className={classNames?.sectionBody}
                            style={styles?.sectionBody}
                        >
                            {field.type === "enum" ? (
                                (() => {
                                    const isRule = own.find((rule) => rule.operator === "is") ?? null;
                                    const selected = enumValues(isRule);
                                    return (field.options ?? []).map((option) => {
                                        const checked = selected.includes(option.value);
                                        return (
                                            <button
                                                key={option.value}
                                                type="button"
                                                aria-pressed={checked}
                                                data-selected={checked || undefined}
                                                onClick={() => {
                                                    const values = enumValues(isRule);
                                                    const next = checked
                                                        ? values.filter((item) => item !== option.value)
                                                        : [...values, option.value];
                                                    commit(
                                                        next.length > 0
                                                            ? upsertRule(rules, field.name, "is", next)
                                                            : dropRule(rules, field.name, "is"),
                                                    );
                                                }}
                                                disabled={disabled}
                                                className={classNames?.option}
                                                style={styles?.option}
                                            >
                                                {option.label}
                                                {checked ? <Check aria-hidden /> : null}
                                            </button>
                                        );
                                    });
                                })()
                            ) : null}
                            {field.type === "number" ? (
                                <NumberDraft
                                    field={field}
                                    rules={rules}
                                    onCommit={commit}
                                    disabled={disabled}
                                    maxLength={maxLengthOf(field)}
                                    operatorLabels={texts?.operatorLabels}
                                    classNames={classNames}
                                    styles={styles}
                                />
                            ) : null}
                            {field.type === "date" ? (
                                (() => {
                                    const rangeRule =
                                        own.find((rule) => SECTION_OPERATORS.date.includes(rule.operator)) ?? null;
                                    const [start, end] = rulePair(rangeRule);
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
                                                const draft = pairToRule(
                                                    picked.start ? toISODate(picked.start) : null,
                                                    picked.end ? toISODate(picked.end) : null,
                                                    "between",
                                                    "after",
                                                    "before",
                                                );
                                                /* 日期段一控件一规则：摘掉段内旧区间规则再写入新规则 */
                                                let rest = rules.filter(
                                                    (rule) =>
                                                        !(
                                                            rule.field === field.name &&
                                                            sectionOperatorsOf(field.type).includes(rule.operator)
                                                        ),
                                                );
                                                if (draft) {
                                                    rest = upsertRule(rest, field.name, draft.operator, draft.value);
                                                }
                                                commit(rest);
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
                    )
                ) : null}
            </div>
        );
    };

    /* 高级筛选行编辑器（用户定 2026-12-08）：底部文字钮就地展开的草稿态编辑器 */
    const [advancedOpen, setAdvancedOpen] = React.useState(false);
    const [draftFieldName, setDraftFieldName] = React.useState(() => fields[0]?.name ?? "");
    const draftField = fields.find((field) => field.name === draftFieldName) ?? fields[0];
    const [draftOperator, setDraftOperator] = React.useState<FilterOperator>(
        () => ADVANCED_OPERATORS[draftField?.type ?? "text"][0],
    );
    const [draftValue, setDraftValue] = React.useState(() => {
        const first = fields[0];
        return first?.type === "enum" ? (first.options?.[0]?.value ?? "") : "";
    });

    const pickDraftField = (name: string) => {
        setDraftFieldName(name);
        const next = fields.find((field) => field.name === name);
        if (!next) return;
        setDraftOperator(ADVANCED_OPERATORS[next.type][0]);
        setDraftValue(next.type === "enum" ? (next.options?.[0]?.value ?? "") : "");
    };

    const addDraftRule = () => {
        if (!draftField) return;
        const operator = draftOperator;
        let value: string | string[] | null = null;
        if (operator !== "isEmpty" && operator !== "isNotEmpty") {
            const text = draftValue.trim();
            if (!text) return;
            if (draftField.type === "enum") value = operator === "is" ? [text] : text;
            else if (draftField.type === "date") value = normalizeDateText(text) ?? text;
            else value = text;
        }
        commit(upsertRule(rules, draftField.name, operator, value));
        setDraftValue("");
    };

    const draftNeedsValue = draftOperator !== "isEmpty" && draftOperator !== "isNotEmpty";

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
                onOpenChange={(next) => {
                    setOpen(next);
                    /* 抽屉关闭即重置高级编辑器草稿态 */
                    if (!next) {
                        setAdvancedOpen(false);
                        setDraftValue("");
                    }
                }}
                placement={placement}
                size="sm"
                className={classNames?.drawer?.className}
                classNames={classNames?.drawer?.classNames}
                styles={classNames?.drawer?.styles}
            >
                <div className={classNames?.panel} style={styles?.panel}>
                    {rules.length > 0 ? (
                        <>
                            <div className={classNames?.chipsTitle} style={styles?.chipsTitle}>
                                {resolvedTexts.rulesTitle}
                            </div>
                            <ul className={classNames?.chips} style={styles?.chips}>
                                {rules.map((rule) => renderChip(rule))}
                            </ul>
                        </>
                    ) : null}
                    {conditionFields.map((field) => renderSection(field))}
                    <div className={classNames?.advanced} style={styles?.advanced}>
                        <button
                            type="button"
                            className={classNames?.advancedTrigger}
                            style={styles?.advancedTrigger}
                            aria-expanded={advancedOpen}
                            data-open={advancedOpen || undefined}
                            disabled={disabled}
                            onClick={() => setAdvancedOpen((current) => !current)}
                        >
                            {resolvedTexts.advancedFilterText}
                        </button>
                        {advancedOpen && draftField ? (
                            <div className={classNames?.advancedBody} style={styles?.advancedBody}>
                                <div className={classNames?.advancedRow} style={styles?.advancedRow}>
                                    <span>{resolvedTexts.fieldLabelText}</span>
                                    <select
                                        aria-label={resolvedTexts.fieldLabelText}
                                        value={draftField.name}
                                        disabled={disabled}
                                        className={classNames?.advancedSelect}
                                        style={styles?.advancedSelect}
                                        onChange={(event) => pickDraftField(event.target.value)}
                                    >
                                        {fields.map((field) => (
                                            <option key={field.name} value={field.name}>
                                                {field.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className={classNames?.advancedRow} style={styles?.advancedRow}>
                                    <span>{resolvedTexts.operatorLabelText}</span>
                                    <select
                                        aria-label={resolvedTexts.operatorLabelText}
                                        value={draftOperator}
                                        disabled={disabled}
                                        className={classNames?.advancedSelect}
                                        style={styles?.advancedSelect}
                                        onChange={(event) => setDraftOperator(event.target.value as FilterOperator)}
                                    >
                                        {ADVANCED_OPERATORS[draftField.type].map((op) => (
                                            <option key={op} value={op}>
                                                {operatorLabelOf(texts, op)}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                {draftNeedsValue ? (
                                    <div className={classNames?.advancedRow} style={styles?.advancedRow}>
                                        <span>{resolvedTexts.valueLabelText}</span>
                                        {draftField.type === "enum" ? (
                                            <select
                                                aria-label={resolvedTexts.valueLabelText}
                                                value={draftValue}
                                                disabled={disabled}
                                                className={classNames?.advancedSelect}
                                                style={styles?.advancedSelect}
                                                onChange={(event) => setDraftValue(event.target.value)}
                                            >
                                                {(draftField.options ?? []).map((option) => (
                                                    <option key={option.value} value={option.value}>
                                                        {option.label}
                                                    </option>
                                                ))}
                                            </select>
                                        ) : (
                                            <input
                                                type="text"
                                                aria-label={resolvedTexts.valueLabelText}
                                                value={draftValue}
                                                disabled={disabled}
                                                maxLength={draftField.type === "number" ? maxLengthOf(draftField) : undefined}
                                                className={classNames?.advancedValue}
                                                style={styles?.advancedValue}
                                                onChange={(event) => setDraftValue(event.target.value)}
                                                onKeyDown={(event) => {
                                                    if (event.key === "Enter") {
                                                        event.preventDefault();
                                                        addDraftRule();
                                                    }
                                                }}
                                            />
                                        )}
                                    </div>
                                ) : null}
                                <button
                                    type="button"
                                    className={classNames?.advancedAdd}
                                    style={styles?.advancedAdd}
                                    disabled={disabled}
                                    onClick={addDraftRule}
                                >
                                    {resolvedTexts.addRuleText}
                                </button>
                            </div>
                        ) : null}
                    </div>
                </div>
                <div className={classNames?.footer} style={styles?.footer}>
                    <button type="button" className={classNames?.close} style={styles?.close} onClick={() => setOpen(false)}>
                        {resolvedTexts.closeText}
                    </button>
                </div>
            </Drawer>
        </div>
    );
}
