"use client";
import * as React from "react";
import { ListFilterIcon } from "../icons/icon-list-filter";
import { PlusIcon } from "../icons/icon-plus";
import { XIcon } from "../icons/icon-x";
import { ButtonRoot } from "./button";
import { Popover } from "./popover";
import type { FilterOperator, FilterRule } from "../utils/filter-query";
import {
    addDays,
    currentDate,
    endOfMonth,
    parseISODate,
    startOfMonth,
    toISODate,
} from "../utils/date-math";
import { Checkbox, type CheckboxClassNames } from "./checkbox";
import { DatePicker, type DatePickerClassNames, type DatePickerPreset, type DateRange } from "./date-picker";
import {
    MultiComboboxHints,
    MultiComboboxList,
    MultiComboboxRoot,
    MultiComboboxSearch,
    MultiComboboxSelected,
    type MultiComboboxClassNames,
} from "./multi-combobox";
import { useMultiCombobox, type MultiComboboxFetcher } from "../utils/use-multi-combobox";
import type { TableColumn, TableTexts } from "./table";


export interface DataTableFilterClassNames {
    trigger?: string;
    panel?: string;
    conditionRow?: string;
    valueSearch?: string;
    valueList?: string;
    valueRow?: string;
    panelInput?: string;
    numberList?: string;
    numberRow?: string;
    addCondition?: string;
    removeCondition?: string;
    panelFooter?: string;
    checkbox?: Record<string, string>;
    date?: DatePickerClassNames;
    text?: MultiComboboxClassNames;
}

export interface DataTableFilterProps<T> {
    column: TableColumn<T>;
    data: readonly T[];
    header: string;
    rules: FilterRule[];
    onChange: (next: FilterRule[]) => void;
    texts: TableTexts;
    classNames?: DataTableFilterClassNames;
}

const datePresets = (): DatePickerPreset[] => {
    const today = currentDate();
    return [
        { label: "Today", value: { start: today, end: today } },
        { label: "Next 7 days", value: { start: today, end: addDays(today, 7) } },
        { label: "This month", value: { start: startOfMonth(today), end: endOfMonth(today) } },
    ];
};

const MAX_VALUE_OPTIONS = 500;
const COLLATOR = /* @__PURE__ */ new Intl.Collator(undefined, { numeric: true });
const EMPTY_RANGE: DateRange = { start: null, end: null };


const textOf = <T extends object>(row: T, field: string): string =>
    String((row as Record<string, unknown>)[field] ?? "");

const ruleIdOf = (field: string, operator: FilterOperator): string => `filter-${field}-${operator}`;

const withColumnRules = (rules: FilterRule[], field: string, added: FilterRule[]): FilterRule[] => [
    ...rules.filter((item) => item.field !== field),
    ...added,
];

const valuesOf = <T extends object>(rows: readonly T[], column: TableColumn<T>): string[] => {
    if (column.options && column.options.length > 0)
        return column.options;
    const seen = new Set<string>();
    for (const row of rows) {
        const text = textOf(row, column.key);
        if (text !== "")
            seen.add(text);
        if (seen.size >= MAX_VALUE_OPTIONS)
            break;
    }
    return [...seen].toSorted(COLLATOR.compare);
};

const rangeOf = (rules: FilterRule[], field: string): DateRange => {
    const rule = rules.find((item) => item.field === field && ["between", "before", "after"].includes(item.operator));
    if (!rule)
        return EMPTY_RANGE;
    if (rule.operator === "between" && Array.isArray(rule.value))
        return { start: parseISODate(rule.value[0]), end: parseISODate(rule.value[1]) };
    if (rule.operator === "after" && typeof rule.value === "string")
        return { start: parseISODate(rule.value), end: null };
    if (rule.operator === "before" && typeof rule.value === "string")
        return { start: null, end: parseISODate(rule.value) };
    return EMPTY_RANGE;
};

const dateRuleOf = (field: string, range: DateRange): FilterRule | null => {
    const start = range.start ? toISODate(range.start) : null;
    const end = range.end ? toISODate(range.end) : null;
    if (start && end)
        return { id: ruleIdOf(field, "between"), field, operator: "between", value: [start, end] };
    if (start)
        return { id: ruleIdOf(field, "after"), field, operator: "after", value: start };
    if (end)
        return { id: ruleIdOf(field, "before"), field, operator: "before", value: end };
    return null;
};

type NumberCondition = { operator: "gt" | "gte" | "lt" | "lte"; value: string };

const NUMBER_OPERATORS = ["gt", "gte", "lt", "lte"] as const;

const numberLabelOf = (operator: NumberCondition["operator"], texts: TableTexts): string => {
    if (operator === "gt") return texts.greaterThanText;
    if (operator === "gte") return texts.greaterThanOrEqualText;
    if (operator === "lt") return texts.lessThanText;
    return texts.lessThanOrEqualText;
};

const numberConditionsOf = (rules: FilterRule[], field: string): NumberCondition[] => {
    const rows: NumberCondition[] = [];
    for (const operator of NUMBER_OPERATORS) {
        const rule = rules.find((item) => item.field === field && item.operator === operator);
        if (rule && typeof rule.value === "string")
            rows.push({ operator, value: rule.value });
    }
    return rows;
};

const numberRuleList = (field: string, conditions: NumberCondition[]): FilterRule[] =>
    conditions
        .filter((item) => item.value.trim() !== "" && Number.isFinite(Number(item.value)))
        .map((item) => ({ id: ruleIdOf(field, item.operator), field, operator: item.operator, value: item.value }));

function FilterValueRow({ text, checked, onToggle, rowClass, checkboxClassNames }: {
    text: string;
    checked: boolean;
    onToggle: () => void;
    rowClass?: string;
    checkboxClassNames?: CheckboxClassNames;
}) {
    return (<Checkbox classNames={checkboxClassNames} className={rowClass} checked={checked} onCheckedChange={onToggle}>
      <span className="min-w-0 flex-1 truncate">{text}</span>
    </Checkbox>);
}

function TextValueEditor({ values, onValuesChange, options, fetcher, classNames, texts }: {
    values: string[];
    onValuesChange: (values: string[]) => void;
    options?: string[];
    fetcher?: MultiComboboxFetcher;
    classNames?: MultiComboboxClassNames;
    texts: { selectedLabel: string; clearText: string; removeLabel: string; searchText: string; emptyText: string };
}) {
    const multi = useMultiCombobox({ value: values, onValueChange: onValuesChange, options, fetcher, pageSize: 50 });
    return (<MultiComboboxRoot classNames={classNames}>
      <MultiComboboxSearch
        classNames={classNames}
        keyword={multi.keyword}
        onKeywordChange={multi.setKeyword}
        onKeyDown={multi.handleKeyDown}
        onFocus={multi.loadFirstPage}
        listId={multi.listId}
        highlightIndex={multi.highlightIndex}
        ariaLabel={texts.searchText}
        placeholder={texts.searchText}
      />
      <MultiComboboxList
        classNames={classNames}
        id={multi.listId}
        items={multi.candidates}
        highlightIndex={multi.highlightIndex}
        onHighlightChange={multi.setHighlightIndex}
        onSelect={multi.add}
        onScrollBottom={fetcher && multi.hasMore && !multi.loading ? multi.loadMore : undefined}
        empty={multi.loading ? "Loading..." : texts.emptyText}
      />
      <MultiComboboxHints classNames={classNames} />
      <MultiComboboxSelected
        classNames={classNames}
        values={values}
        selectedLabel={texts.selectedLabel}
        clearText={texts.clearText}
        removeLabel={texts.removeLabel}
        onClear={multi.clear}
        onRemove={multi.remove}
      />
    </MultiComboboxRoot>);
}

export function DataTableFilter<T extends object>({ column, data, header, rules, onChange, texts, classNames }: DataTableFilterProps<T>) {
    const field = column.key;
    const isDate = column.filterType === "date";
    const isText = column.filterType === "text";
    const isNumber = column.filterType === "number";
    const values = React.useMemo(() => valuesOf(data, column), [data, column]);
    const ownValues = rules.find((item) => item.field === field && item.operator === "is");
    const selected = React.useMemo(
        () => (Array.isArray(ownValues?.value) ? ownValues.value : []),
        [ownValues],
    );
    const [open, setOpen] = React.useState(false);
    const [draft, setDraft] = React.useState<string[]>(selected);
    const [range, setRange] = React.useState<DateRange>(EMPTY_RANGE);
    const [conditions, setConditions] = React.useState<NumberCondition[]>([]);
    const [search, setSearch] = React.useState("");
    const keyword = search.trim().toLowerCase();
    const shown = keyword ? values.filter((value) => value.toLowerCase().includes(keyword)) : values;
    const echoConditions = React.useCallback(() => {
        const rows = numberConditionsOf(rules, field);
        return rows.length > 0 ? rows : [{ operator: "gt" as const, value: "" }];
    }, [rules, field]);
    const openPanel = (next: boolean) => {
        setOpen(next);
        if (next) {
            setDraft(selected);
            setRange(rangeOf(rules, field));
            setConditions(echoConditions());
            setSearch("");
        }
    };
    const toggle = (value: string) => {
        setDraft((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
    };
    const updateCondition = (index: number, next: NumberCondition) => {
        setConditions((prev) => {
            if (prev[index] === undefined)
                return prev;
            const clash = prev.findIndex((item, i) => i !== index && item.operator === next.operator);
            if (clash >= 0 && prev[index].operator !== next.operator)
                return prev.map((item, i) => (i === index ? next : i === clash ? { ...item, operator: prev[index].operator } : item));
            return prev.map((item, i) => (i === index ? next : item));
        });
    };
    const addCondition = () => {
        setConditions((prev) => {
            if (prev.length >= NUMBER_OPERATORS.length)
                return prev;
            const used = new Set(prev.map((item) => item.operator));
            const operator = NUMBER_OPERATORS.find((item) => !used.has(item));
            return operator ? [...prev, { operator, value: "" }] : prev;
        });
    };
    const removeCondition = (index: number) => {
        setConditions((prev) => prev.filter((_, i) => i !== index));
    };
    const reset = () => {
        onChange(withColumnRules(rules, field, []));
        setOpen(false);
    };
    const apply = () => {
        const next = isDate
            ? [dateRuleOf(field, range)].filter((item): item is FilterRule => item !== null)
            : isNumber
                ? numberRuleList(field, conditions)
                : draft.length > 0
                    ? [{ id: ruleIdOf(field, "is"), field, operator: "is" as const, value: [...draft].toSorted(COLLATOR.compare) }]
                    : [];
        onChange(withColumnRules(rules, field, next));
        setOpen(false);
    };
    const hasRule = rules.some((item) => item.field === field);
    return (<Popover
      open={open}
      onOpenChange={openPanel}
      alignX="end"
      data-variant="text"
      aria-label={`${texts.filterColumnLabel} ${header}`}
      data-filtered={hasRule || undefined}
      trigger={<ListFilterIcon aria-hidden />}
      classNames={{ trigger: classNames?.trigger, content: classNames?.panel }}
    >
      {isDate ? (<div className={classNames?.conditionRow}>
          <DatePicker
            mode="range"
            value={range}
            onValueChange={(next) => setRange(next as DateRange)}
            presets={datePresets()}
            classNames={classNames?.date}
          />
        </div>) : isText ? (<TextValueEditor
          values={draft}
          onValuesChange={setDraft}
          options={column.options ?? values}
          fetcher={column.filterFetcher}
          classNames={classNames?.text}
          texts={{
              selectedLabel: texts.selectedValuesText,
              clearText: texts.clearSelectedText,
              removeLabel: texts.removeValueText,
              searchText: texts.searchValuesText,
              emptyText: "No matches",
          }}
        />) : isNumber ? (<>
          <div className={classNames?.numberList}>
            {conditions.map((condition, index) => (<div key={condition.operator} className={classNames?.numberRow}>
                  <select
                    value={condition.operator}
                    aria-label={numberLabelOf(condition.operator, texts)}
                    className={classNames?.panelInput}
                    onChange={(event) => updateCondition(index, { ...condition, operator: event.target.value as NumberCondition["operator"] })}
                  >
                    {NUMBER_OPERATORS.map((operator) => (
                      <option key={operator} value={operator} disabled={operator !== condition.operator && conditions.some((item, i) => i !== index && item.operator === operator)}>
                        {numberLabelOf(operator, texts)}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    value={condition.value}
                    aria-label={`${numberLabelOf(condition.operator, texts)} ${header}`}
                    className={classNames?.panelInput}
                    onChange={(event) => updateCondition(index, { ...condition, value: event.target.value })}
                  />
                  <ButtonRoot
                    type="button"
                    data-variant="text"
                    data-pure-icon
                    aria-label={texts.removeConditionText}
                    className={classNames?.removeCondition ?? classNames?.trigger}
                    onClick={() => removeCondition(index)}
                  >
                    <XIcon aria-hidden />
                  </ButtonRoot>
                </div>))}
          </div>
          {conditions.length < NUMBER_OPERATORS.length && (<ButtonRoot
            type="button"
            data-variant="text"
            className={classNames?.addCondition}
            onClick={addCondition}
          >
            <PlusIcon aria-hidden />
            {texts.addConditionText}
          </ButtonRoot>)}
        </>) : (<>
          <div className={classNames?.valueSearch}>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={texts.searchValuesText}
              aria-label={texts.searchValuesText}
              className={classNames?.panelInput}
            />
          </div>
          <div className={classNames?.valueList} role="group" aria-label={texts.searchValuesText}>
            {shown.length === 0 ? (<span className={classNames?.valueRow}>No matches</span>) : shown.map((value) => (<FilterValueRow
              key={value}
              text={value}
              checked={draft.includes(value)}
              onToggle={() => toggle(value)}
              rowClass={classNames?.valueRow}
              checkboxClassNames={classNames?.checkbox as CheckboxClassNames | undefined}
            />))}
          </div>
        </>)}
      <div className={classNames?.panelFooter}>
        <ButtonRoot type="button" data-variant="text" onClick={reset}>Reset</ButtonRoot>
        <ButtonRoot type="button" onClick={apply}>Apply</ButtonRoot>
      </div>
    </Popover>);
}
