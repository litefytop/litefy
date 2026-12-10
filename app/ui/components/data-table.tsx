"use client";
import * as React from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, GripVertical, ListFilter, Plus, X } from "./icons";
import { ButtonRoot } from "./button";
import { DatePicker, type DatePickerPreset, type DateRange } from "./date-picker";
import { MultiCombobox } from "./multi-combobox";
import { Popover } from "./popover";
import { applyFilters, type FilterOperator, type FilterRule } from "../utils/filter-query";
import { addDays, currentDate, endOfMonth, parseISODate, startOfMonth, toISODate } from "../utils/date-math";
import {
    TableGrid,
    ValueRow,
    type SortDirection,
    type SortState,
    type TableClassNames,
    type TableColumn,
    type TableHeadCell,
    type TableProps,
    type TableTexts,
} from "./table";

/* 数据表格（用户定 2026-12-10 重建，筛选方案 A 定稿；同日数字筛选改条件行）：两行表头制——第一行列标题（单行截断），
   第二行固定「排序 + 筛选」两枚 icon 钮，按钮定宽、标题截断。筛选是确认式列面板（草稿态，
   底部 Reset / Apply，点 Apply 才落规则）；文字列用多值组合框（输入检索 + 已选列表，用户定
   2026-12-10：姓名一类的值一屏选不完），枚举列是搜索 + 勾选，数字列是「选择器 + 输入」
   条件行（大于 / 小于各一行，两条规则拼出区间，不再设 between），日期列换区间选择器。
   排序按列分形态：非枚举列（无 options）循环 升 → 降 → 无；枚举列开排序面板，
   正序 / 倒序快捷 + 拖动自定义顺序。列显隐与 toolbarExtra 挂在表上方工具栏。 */

export interface DataTableProps<T> extends TableProps<T> {
    sort?: SortState<T>;
    onSortChange?: (sort: SortState<T>) => void;
    filters?: FilterRule[];
    defaultFilters?: FilterRule[];
    onFiltersChange?: (rules: FilterRule[]) => void;
    remoteFilters?: boolean;
    visibleColumns?: string[];
    defaultVisibleColumns?: string[];
    onVisibleColumnsChange?: (keys: string[]) => void;
    toolbar?: boolean;
    toolbarExtra?: React.ReactNode;
    texts?: Partial<TableTexts>;
}

type SortValue = { key: string; direction: SortDirection; sequence?: string[] } | null;

const DEFAULT_ROW_HEIGHT = 45;
const MAX_VALUE_OPTIONS = 500;
const COLLATOR = /* @__PURE__ */ new Intl.Collator(undefined, { numeric: true });
const EMPTY_RANGE: DateRange = { start: null, end: null };

const DEFAULT_TEXTS: TableTexts = {
    filterColumnLabel: "Filter",
    clearColumnText: "Clear filter",
    columnsLabel: "View",
    sortTabText: "Sort",
    filterTabText: "Filter",
    sortAscendingText: "Sort ascending",
    sortDescendingText: "Sort descending",
    customOrderText: "Custom order",
    sequenceHandleText: "Drag to reorder",
    searchValuesText: "Search values",
    selectAllValuesText: "(Select All)",
    selectedValuesText: "Selected",
    clearSelectedText: "Clear",
    removeValueText: "Remove",
    greaterThanText: ">",
    greaterThanOrEqualText: "≥",
    lessThanText: "<",
    lessThanOrEqualText: "≤",
    addConditionText: "Add condition",
    removeConditionText: "Remove condition",
};

const textOf = <T extends object>(row: T, field: string): string =>
    String((row as Record<string, unknown>)[field] ?? "");

const ruleIdOf = (field: string, operator: FilterOperator): string => `filter-${field}-${operator}`;

const withColumnRules = (rules: FilterRule[], field: string, added: FilterRule[]): FilterRule[] => [
    ...rules.filter((item) => item.field !== field),
    ...added,
];

const valuesOf = <T extends object>(rows: T[], column: TableColumn<T>): string[] => {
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

const datePresets = (): DatePickerPreset[] => {
    const today = currentDate();
    return [
        { label: "Today", value: { start: today, end: today } },
        { label: "Next 7 days", value: { start: today, end: addDays(today, 7) } },
        { label: "This month", value: { start: startOfMonth(today), end: endOfMonth(today) } },
    ];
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

function SortMenu({ field, header, options, sequence, onSort, texts, classNames }: {
    field: string;
    header: string;
    options: string[];
    sequence: string[] | undefined;
    onSort: (next: SortValue) => void;
    texts: TableTexts;
    classNames?: TableClassNames;
}) {
    const [open, setOpen] = React.useState(false);
    const natural = React.useMemo(() => options.toSorted(COLLATOR.compare), [options]);
    const [order, setOrder] = React.useState<string[]>(natural);
    const [dragFrom, setDragFrom] = React.useState<number | null>(null);
    const openPanel = (next: boolean) => {
        setOpen(next);
        if (next)
            setOrder(sequence && sequence.length > 0 ? [...sequence] : natural);
    };
    const moveTo = (from: number, to: number) => {
        setOrder((prev) => {
            if (from === to)
                return prev;
            const next = [...prev];
            const [item] = next.splice(from, 1);
            next.splice(to, 0, item);
            return next;
        });
    };
    return (<Popover
      open={open}
      onOpenChange={openPanel}
      alignX="start"
      data-variant="text"
      aria-label={`Sort ${header}`}
      trigger={<ArrowUpDown aria-hidden />}
      classNames={{ trigger: classNames?.filterButton, content: classNames?.filterPanel }}
    >
      <div className={classNames?.sortGroup}>
        <ButtonRoot type="button" data-variant="text" aria-label={texts.sortAscendingText} className={classNames?.filterButton} onClick={() => {
            onSort({ key: field, direction: "asc" });
            setOpen(false);
        }}>
          <ArrowUp aria-hidden />
        </ButtonRoot>
        <ButtonRoot type="button" data-variant="text" aria-label={texts.sortDescendingText} className={classNames?.filterButton} onClick={() => {
            onSort({ key: field, direction: "desc" });
            setOpen(false);
        }}>
          <ArrowDown aria-hidden />
        </ButtonRoot>
      </div>
      <div className={classNames?.sequenceList}>
        {order.map((value, index) => (<div
          key={value}
          draggable
          aria-label={`${value}, ${texts.sequenceHandleText}`}
          onDragStart={(event) => {
                setDragFrom(index);
                if (event.dataTransfer) {
                    event.dataTransfer.effectAllowed = "move";
                    event.dataTransfer.setData("text/plain", value);
                }
            }}
          onDragOver={(event) => {
                event.preventDefault();
                if (dragFrom === null || dragFrom === index)
                    return;
                moveTo(dragFrom, index);
                setDragFrom(index);
            }}
          onDragEnd={() => {
                setDragFrom(null);
                onSort({ key: field, direction: "asc", sequence: order });
            }}
          className={classNames?.sequenceRow}
        >
          <GripVertical aria-hidden />
          <span className="min-w-0 flex-1 truncate">{value}</span>
        </div>))}
      </div>
    </Popover>);
}

function FilterMenu<T extends object>({ column, header, values, rules, onChange, texts, classNames }: {
    column: TableColumn<T>;
    header: string;
    values: string[];
    rules: FilterRule[];
    onChange: (next: FilterRule[]) => void;
    texts: TableTexts;
    classNames?: TableClassNames;
}) {
    const field = column.key;
    const isDate = column.filterType === "date";
    const isText = column.filterType === "text";
    const isNumber = column.filterType === "number";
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
    return (<Popover
      open={open}
      onOpenChange={openPanel}
      alignX="end"
      data-variant="text"
      aria-label={`${texts.filterColumnLabel} ${header}`}
      data-filtered={hasRule || undefined}
      trigger={<ListFilter aria-hidden />}
      classNames={{ trigger: classNames?.filterButton, content: classNames?.filterPanel }}
    >
      {isDate ? (<div className={classNames?.conditionRow}>
          <DatePicker
            mode="range"
            value={range}
            onValueChange={(next) => setRange(next as DateRange)}
            presets={datePresets()}
            className={classNames?.date?.className}
            classNames={classNames?.date?.classNames}
          />
        </div>) : isText ? (<MultiCombobox
          value={draft}
          onValueChange={setDraft}
          options={column.options ?? values}
          fetcher={column.filterFetcher}
          pageSize={50}
          classNames={classNames?.multiCombobox}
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
                    className={classNames?.filterButton}
                    onClick={() => removeCondition(index)}
                  >
                    <X aria-hidden />
                  </ButtonRoot>
                </div>))}
          </div>
          {conditions.length < NUMBER_OPERATORS.length && (<ButtonRoot
            type="button"
            data-variant="text"
            className={classNames?.addCondition}
            onClick={addCondition}
          >
            <Plus aria-hidden />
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
            {shown.length === 0 ? (<span className={classNames?.valueRow}>No matches</span>) : shown.map((value) => (<ValueRow
              key={value}
              text={value}
              checked={draft.includes(value)}
              onToggle={() => toggle(value)}
              rowClass={classNames?.valueRow}
              checkboxClassNames={classNames?.checkbox}
            />))}
          </div>
        </>)}
      <div className={classNames?.panelFooter}>
        <ButtonRoot type="button" data-variant="text" onClick={reset}>Reset</ButtonRoot>
        <ButtonRoot type="button" onClick={apply}>Apply</ButtonRoot>
      </div>
    </Popover>);
}

function ColumnsMenu({ columns, visible, onChange, texts, classNames }: {
    columns: Array<{ key: string; header?: React.ReactNode }>;
    visible: string[];
    onChange: (next: string[]) => void;
    texts: TableTexts;
    classNames?: TableClassNames;
}) {
    const [open, setOpen] = React.useState(false);
    const toggle = (key: string) => {
        const next = visible.includes(key) ? visible.filter((item) => item !== key) : [...visible, key];
        if (next.length > 0)
            onChange(next);
    };
    return (<Popover
      open={open}
      onOpenChange={setOpen}
      alignX="start"
      data-variant="text"
      aria-label={texts.columnsLabel}
      trigger={<>
        <ListFilter aria-hidden />
        {texts.columnsLabel}
      </>}
      classNames={{ trigger: classNames?.columnsButton, content: classNames?.columnsPanel }}
    >
      <div role="group" aria-label="Visible columns">
        {columns.map((column) => (<ValueRow
          key={column.key}
          text={typeof column.header === "string" ? column.header : column.key}
          checked={visible.includes(column.key)}
          onToggle={() => toggle(column.key)}
          rowClass={classNames?.valueRow}
          checkboxClassNames={classNames?.checkbox}
        />))}
      </div>
    </Popover>);
}

export function DataTable<T extends object>({
    data,
    columns,
    caption,
    empty,
    headExtra,
    rowKey,
    loading = false,
    zebra = false,
    virtual = false,
    rowHeight = DEFAULT_ROW_HEIGHT,
    className,
    classNames,
    styles,
    sort: sortProp,
    onSortChange,
    filters: filtersProp,
    defaultFilters,
    onFiltersChange,
    remoteFilters = false,
    visibleColumns: visibleProp,
    defaultVisibleColumns,
    onVisibleColumnsChange,
    toolbar = true,
    toolbarExtra,
    texts: textsProp,
    ...props
}: DataTableProps<T>) {
    const texts = { ...DEFAULT_TEXTS, ...textsProp };
    const allKeys = columns.map((column) => column.key);

    const [internalSort, setInternalSort] = React.useState<SortValue>(null);
    const sort = (sortProp !== undefined ? sortProp : internalSort) as SortValue;
    const notifySort = (next: SortValue) => {
        if (sortProp === undefined)
            setInternalSort(next);
        onSortChange?.(next as SortState<T>);
    };

    const [internalFilters, setInternalFilters] = React.useState<FilterRule[]>(defaultFilters ?? []);
    const filters = filtersProp ?? internalFilters;
    const notifyFilters = (next: FilterRule[]) => {
        if (filtersProp === undefined)
            setInternalFilters(next);
        onFiltersChange?.(next);
    };

    const [internalVisible, setInternalVisible] = React.useState<string[] | null>(defaultVisibleColumns ?? null);
    const visible = visibleProp ?? internalVisible ?? allKeys;
    const notifyVisible = (next: string[]) => {
        if (visibleProp === undefined)
            setInternalVisible(next);
        onVisibleColumnsChange?.(next);
    };

    const shownColumns = columns.filter((column) => visible.includes(column.key));
    const visibleColumns$ = shownColumns.length > 0 ? shownColumns : columns;

    const filteredRows = React.useMemo(
        () => (remoteFilters ? data : applyFilters(data, filters)),
        [data, filters, remoteFilters],
    );

    const rows = React.useMemo(() => {
        if (!sort)
            return filteredRows;
        const column = columns.find((item) => item.key === sort.key);
        const sequence = sort.sequence;
        const ascending = filteredRows.toSorted((a, b) => {
            if (sequence && sequence.length > 0) {
                const rank = new Map(sequence.map((value, index) => [value, index]));
                const left = rank.get(textOf(a, sort.key));
                const right = rank.get(textOf(b, sort.key));
                if (left !== undefined && right !== undefined)
                    return left - right;
                if (left !== undefined)
                    return -1;
                if (right !== undefined)
                    return 1;
            }
            if (column?.compare)
                return column.compare(a, b);
            return COLLATOR.compare(textOf(a, sort.key), textOf(b, sort.key));
        });
        /* 倒序整表反转（与实验壳同口径）：并列项的相对次序也一并翻转 */
        return sort.direction === "desc" ? ascending.toReversed() : ascending;
    }, [filteredRows, sort, columns]);

    const toggleSort = (field: string) => {
        if (sort?.key !== field)
            return notifySort({ key: field, direction: "asc" });
        if (sort.direction === "asc")
            return notifySort({ key: field, direction: "desc" });
        return notifySort(null);
    };

    const keyOf = (row: T, index: number) => (rowKey ? rowKey(row) : String(index));

    const renderHeadCell = (column: TableColumn<T>): TableHeadCell => {
        const field = column.key;
        const header = column.header ?? column.key;
        const headerText = typeof column.header === "string" ? column.header : column.key;
        const enumerable = (column.options?.length ?? 0) > 0;
        const active = sort?.key === field;
        const filtered = filters.some((rule) => rule.field === field);
        const sortable = column.sortable === true;
        const filterable = column.filterable === true;
        return {
            content: (<>
              <span data-head-label="" className={classNames?.headLabel}>{header}</span>
              {(sortable || filterable) && (<div data-head-action="" className={classNames?.headActions}>
                  {sortable && (enumerable ? (<SortMenu
                    field={field}
                    header={headerText}
                    options={column.options ?? []}
                    sequence={active ? sort?.sequence : undefined}
                    onSort={notifySort}
                    texts={texts}
                    classNames={classNames}
                  />) : (<ButtonRoot
                    type="button"
                    data-variant="text"
                    aria-label={`Sort ${headerText}`}
                    className={classNames?.filterButton}
                    onClick={(event) => {
                        event.stopPropagation();
                        toggleSort(field);
                    }}
                  >
                    {active
                        ? sort?.direction === "desc" ? <ArrowDown aria-hidden /> : <ArrowUp aria-hidden />
                        : <ArrowUpDown aria-hidden />}
                  </ButtonRoot>))}
                  {filterable && (<FilterMenu
                    column={column}
                    header={headerText}
                    values={valuesOf(data, column)}
                    rules={filters}
                    onChange={notifyFilters}
                    texts={texts}
                    classNames={classNames}
                  />)}
                </div>)}
            </>),
            props: {
                "data-sortable": sortable && !enumerable ? true : undefined,
                "data-sorted": active || undefined,
                "data-filterable": filterable || undefined,
                "data-filtered": filtered || undefined,
                "aria-sort": active && !sort?.sequence ? (sort?.direction === "desc" ? "descending" : "ascending") : undefined,
                onClick: (event) => {
                    if (!sortable || enumerable)
                        return;
                    if ((event.target as HTMLElement).closest("[data-head-action]"))
                        return;
                    toggleSort(field);
                },
            },
        };
    };

    const toolbarRow = toolbar || toolbarExtra !== undefined
        ? (<div className={classNames?.toolbar}>
            {toolbar && (<ColumnsMenu
              columns={columns}
              visible={visibleColumns$.map((column) => column.key)}
              onChange={notifyVisible}
              texts={texts}
              classNames={classNames}
            />)}
            {toolbarExtra !== undefined && <div data-toolbar-extra="">{toolbarExtra}</div>}
          </div>)
        : undefined;

    return (<TableGrid
      rootProps={props}
      className={className}
      classNames={classNames}
      styles={styles}
      rows={rows}
      columns={visibleColumns$}
      caption={caption}
      empty={empty}
      loading={loading}
      zebra={zebra}
      virtual={virtual}
      rowHeight={rowHeight}
      headExtra={headExtra}
      selectable={false}
      selectedSet={EMPTY_SELECTION_SET}
      keyOf={keyOf}
      rowLabel=""
      collapsed={false}
      toolbar={toolbarRow}
      renderHeadCell={(column) => renderHeadCell(column)}
    />);
}

const EMPTY_SELECTION_SET: Set<string> = /* @__PURE__ */ new Set();
