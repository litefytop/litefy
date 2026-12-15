"use client";
import * as React from "react";
import { ListFilterIcon } from "../icons/icon-list-filter";
import { PlusIcon } from "../icons/icon-plus";
import { XIcon } from "../icons/icon-x";
import { ButtonRoot } from "./button";
import { Popover } from "./popover";
import type { FilterOperator, FilterRule } from "../utils/filter-query";
import { parseISODate, toISODate } from "../utils/date-math";
import { Checkbox, type CheckboxClassNames } from "./checkbox";
import type { DateRange, DatePickerClassNames } from "./date-picker";
import type { TableFilterFetcher, TableColumn, TableTexts } from "./table";

/* 列头筛选面板（用户定 2026-12-11 从 data-table 拆出为独立条目；同日二次拆分定稿
   「子能力可注入」）：确认式草稿面板——列头漏斗打开，底部 Reset 只清草稿、Apply 才落
   规则。核心承载枚举列搜索 + 勾选与数字列「选择器 + 单值」条件行；日期区间与文字多值
   检索是可选子能力槽（date / text，渲染器见 data-table-filter-date / -text），未注入时
   该列型回退枚举勾选值区。核心对 DatePicker / MultiCombobox 静态零依赖——只用枚举与
   数字筛选的页面不付两个子能力的闭包体积。 */

export interface DateFilterSlotProps {
    range: DateRange;
    onRangeChange: (range: DateRange) => void;
    className?: string;
    classNames?: DatePickerClassNames;
}

export interface TextFilterSlotProps {
    value: string[];
    onValueChange: (next: string[]) => void;
    options: string[];
    fetcher?: TableFilterFetcher;
    classNames?: Record<string, string>;
    texts: { selectedLabel: string; clearText: string; removeLabel: string; searchText: string; emptyText: string };
}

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
    panelFooter?: string;
    checkbox?: Record<string, string>;
    [slot: string]: string | Record<string, string> | undefined;
}

export interface DataTableFilterProps<T> {
    column: TableColumn<T>;
    data: readonly T[];
    header: string;
    rules: FilterRule[];
    onChange: (next: FilterRule[]) => void;
    texts: TableTexts;
    classNames?: DataTableFilterClassNames;
    /* 可选子能力槽：日期列区间选择器 / 文字列多值组合框；由皮肤工厂绑定 */
    date?: React.ComponentType<DateFilterSlotProps>;
    text?: React.ComponentType<TextFilterSlotProps>;
}

const MAX_VALUE_OPTIONS = 500;
const COLLATOR = /* @__PURE__ */ new Intl.Collator(undefined, { numeric: true });
const EMPTY_RANGE: DateRange = { start: null, end: null };

/* 回退提示（开发期）：日期 / 文字列没有对应子能力槽时值区退化为枚举勾选（面板打开时提示一次） */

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

/* 数字条件行（用户定 2026-12-10，同日补 ≥ / ≤）：四操作符各至多一行，
   大于族 + 小于族齐备即区间，不再设 between——所有数字条件都是「选择器 + 单值」同款格式 */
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

/* 值行自带一份（不复用 table.tsx 的 ValueRow）：面板不该为了一个勾选行把整个表格引擎
   拉进按需闭包。整行是 Checkbox 的原生 label，点文案即切换。 */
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

export function DataTableFilter<T extends object>({ column, data, header, rules, onChange, texts, classNames, date, text }: DataTableFilterProps<T>) {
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
            /* 目标操作符已被其他行占用时对调两行的操作符，保证每操作符至多一行 */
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
        if (isDate)
            setRange(EMPTY_RANGE);
        else if (isNumber)
            setConditions(echoConditions());
        else
            setDraft([]);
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
    React.useEffect(() => {
        if (open && isDate && !date)
            console.warn("[DataTableFilter] date column without a `date` slot — value area falls back to enum checkboxes; bind DataTableFilterDateSlot via createDataTableFilter for a range picker.");
    }, [open, isDate, date]);
    React.useEffect(() => {
        if (open && isText && !text)
            console.warn("[DataTableFilter] text column without a `text` slot — value area falls back to enum checkboxes; bind DataTableFilterTextSlot via createDataTableFilter for multi-value search.");
    }, [open, isText, text]);
    const DateSlot = date;
    const TextSlot = text;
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
      {isDate && DateSlot ? (<div className={classNames?.conditionRow}>
          <DateSlot range={range} onRangeChange={setRange} />
        </div>) : isText && TextSlot ? (<TextSlot
          value={draft}
          onValueChange={setDraft}
          options={column.options ?? values}
          fetcher={column.filterFetcher}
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
                    aria-label={texts.removeConditionText}
                    className={classNames?.trigger}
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
