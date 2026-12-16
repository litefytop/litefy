"use client";
import * as React from "react";
import { XIcon } from "../icons/icon-x";
import { ChevronDownIcon } from "../icons/icon-chevron-down";
import { Button } from "./button";
import { ListBox, useListBoxNavigation } from "./listbox";
import { Popover, type PopoverAlignX } from "./popover";
import { useRemotePagination } from "../utils/use-remote-pagination";
import { type FloatingPlacement } from "../utils/floating-position";
import { cn } from "../utils/cn";


export interface MultiComboboxFetcherParams {
    keyword: string;
    page: number;
    size: number;
}

export type MultiComboboxFetcher = (params: MultiComboboxFetcherParams) => Promise<{
    list: string[];
    total: number;
}>;

export interface UseMultiComboboxOptions {
    value: string[];
    onValueChange: (values: string[]) => void;
    options?: string[];
    fetcher?: MultiComboboxFetcher;
    pageSize?: number;
    debounceMs?: number;
}

export interface UseMultiComboboxReturn {
    values: string[];
    keyword: string;
    setKeyword: (keyword: string) => void;
    highlightIndex: number | null;
    setHighlightIndex: React.Dispatch<React.SetStateAction<number | null>>;
    candidates: string[];
    add: (value: string) => void;
    remove: (value: string) => void;
    clear: () => void;
    handleKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    loadFirstPage: () => void;
    loading: boolean;
    hasMore: boolean;
    loadMore: () => void;
    listId: string;
}

const noopFetcher = (): Promise<{ list: string[]; total: number }> =>
    Promise.resolve({ list: [], total: 0 });

export interface MultiComboboxTexts {
    selectedLabel: string;
    clearText: string;
    removeLabel: string;
    searchText: string;
    emptyText: string;
    loadingText: string;
    triggerPlaceholder: string;
}

export interface MultiComboboxClassNames {
    root?: string;
    searchSection?: string;
    input?: string;
    list?: string;
    option?: string;
    empty?: string;
    footer?: string;
    hint?: string;
    hintKey?: string;
    selectedSection?: string;
    selectedHeader?: string;
    selectedTitle?: string;
    clearButton?: string;
    selectedList?: string;
    selectedRow?: string;
    selectedText?: string;
    removeButton?: string;
    trigger?: string;
    summary?: string;
    chevron?: string;
    popover?: string;
}

export interface MultiComboboxStyles {
    root?: React.CSSProperties;
    selectedList?: React.CSSProperties;
    list?: React.CSSProperties;
}

export interface MultiComboboxProps {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (values: string[]) => void;
    options?: string[];
    fetcher?: MultiComboboxFetcher;
    pageSize?: number;
    debounceMs?: number;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    alignX?: PopoverAlignX;
    placement?: FloatingPlacement;
    renderTrigger?: (values: string[]) => React.ReactNode;
    placeholder?: string;
    empty?: React.ReactNode;
    disabled?: boolean;
    texts?: Partial<MultiComboboxTexts>;
    className?: string;
    classNames?: MultiComboboxClassNames;
    styles?: MultiComboboxStyles;
}

const EMPTY_VALUES: string[] = [];

const DEFAULT_TEXTS: MultiComboboxTexts = {
    selectedLabel: "Selected",
    clearText: "Clear",
    removeLabel: "Remove",
    searchText: "Search values",
    emptyText: "No matches",
    loadingText: "Loading...",
    triggerPlaceholder: "Select values",
};

export function useMultiCombobox({ value, onValueChange, options, fetcher, pageSize = 20, debounceMs = 300 }: UseMultiComboboxOptions): UseMultiComboboxReturn {
    const listId = React.useId();
    const [keyword, setKeywordState] = React.useState("");
    const [highlightIndex, setHighlightIndex] = React.useState<number | null>(null);
    const remote = useRemotePagination({ fetcher: fetcher ?? noopFetcher, debounceMs, pageSize });
    const { search } = remote;

    const loadFirstPage = React.useCallback(() => {
        if (fetcher && keyword === "" && remote.data.length === 0)
            search("");
    }, [fetcher, keyword, remote.data.length, search]);

    const add = React.useCallback((raw: string) => {
        const text = raw.trim();
        if (text === "")
            return;
        if (!value.includes(text))
            onValueChange([...value, text]);
        setKeywordState("");
        setHighlightIndex(null);
        if (fetcher)
            search("");
    }, [value, onValueChange, fetcher, search]);

    const remove = React.useCallback((text: string) => {
        onValueChange(value.filter((item) => item !== text));
        setHighlightIndex(null);
    }, [value, onValueChange]);

    const clear = React.useCallback(() => {
        onValueChange([]);
    }, [onValueChange]);

    const setKeyword = React.useCallback((next: string) => {
        setKeywordState(next);
        setHighlightIndex(null);
        if (fetcher)
            search(next);
    }, [fetcher, search]);

    const candidates = React.useMemo(() => {
        const source = fetcher
            ? remote.data
            : (options ?? []).filter((item) => keyword.trim() === "" || item.toLowerCase().includes(keyword.trim().toLowerCase()));
        return source
            .filter((item) => !value.includes(item))
            .slice(0, fetcher ? source.length : pageSize);
    }, [fetcher, remote.data, options, keyword, value, pageSize]);

    const navigation = useListBoxNavigation<string>({
        items: candidates,
        highlightIndex,
        onHighlightChange: setHighlightIndex,
        onSelect: (item) => add(item),
    });

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Backspace" && keyword === "" && value.length > 0) {
            event.preventDefault();
            remove(value.at(-1) ?? "");
            return;
        }
        if (event.key === "Enter" && highlightIndex === null) {
            event.preventDefault();
            if (keyword.trim() !== "")
                add(keyword);
            return;
        }
        navigation.handleKeyDown(event);
    };

    return {
        values: value,
        keyword,
        setKeyword,
        highlightIndex,
        setHighlightIndex,
        candidates,
        add,
        remove,
        clear,
        handleKeyDown,
        loadFirstPage,
        loading: remote.loading,
        hasMore: remote.hasMore,
        loadMore: remote.loadMore,
        listId,
    };
}


export function MultiComboboxSummary({ classNames, values, selectedLabel = "Selected", placeholder = "Select values" }: {
    classNames?: MultiComboboxClassNames;
    values: string[];
    selectedLabel?: string;
    placeholder?: string;
}) {
    return (<span data-empty={values.length === 0 || undefined} className={classNames?.summary}>
      {values.length > 0 ? `${selectedLabel} (${values.length})` : placeholder}
    </span>);
}

export function MultiComboboxChevron({ classNames }: {
    classNames?: MultiComboboxClassNames;
}) {
    return <ChevronDownIcon aria-hidden className={classNames?.chevron} />;
}


export function MultiComboboxRoot({ classNames, style, children }: {
    classNames?: MultiComboboxClassNames;
    style?: React.CSSProperties;
    children: React.ReactNode;
}) {
    return (<div className={classNames?.root} style={style}>
      {children}
    </div>);
}

export interface MultiComboboxSearchProps {
    classNames?: MultiComboboxClassNames;
    keyword: string;
    onKeywordChange: (keyword: string) => void;
    onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => void;
    onFocus?: () => void;
    listId: string;
    highlightIndex: number | null;
    placeholder?: string;
    ariaLabel?: string;
    disabled?: boolean;
    inputRef?: React.Ref<HTMLInputElement>;
}

export function MultiComboboxSearch({ classNames, keyword, onKeywordChange, onKeyDown, onFocus, listId, highlightIndex, placeholder, ariaLabel, disabled = false, inputRef }: MultiComboboxSearchProps) {
    return (<div className={classNames?.searchSection}>
      <input
        type="text"
        role="combobox"
        aria-expanded="true"
        aria-controls={listId}
        aria-activedescendant={highlightIndex === null ? undefined : `${listId}-${highlightIndex}`}
        aria-label={ariaLabel}
        placeholder={placeholder}
        value={keyword}
        disabled={disabled}
        ref={inputRef}
        onChange={(event) => onKeywordChange(event.target.value)}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        className={classNames?.input}
      />
    </div>);
}

export interface MultiComboboxListProps {
    classNames?: MultiComboboxClassNames;
    style?: React.CSSProperties;
    id: string;
    items: string[];
    highlightIndex: number | null;
    onHighlightChange: React.Dispatch<React.SetStateAction<number | null>>;
    onSelect: (item: string) => void;
    onScrollBottom?: () => void;
    empty?: React.ReactNode;
}

export function MultiComboboxList({ classNames, style, id, items, highlightIndex, onHighlightChange, onSelect, onScrollBottom, empty }: MultiComboboxListProps) {
    return (<ListBox
      id={id}
      items={items}
      getKey={(item) => item}
      renderItem={(item) => item}
      highlightIndex={highlightIndex}
      onHighlightChange={onHighlightChange}
      onSelect={onSelect}
      onScrollBottom={onScrollBottom}
      empty={empty}
      style={style}
      classNames={{ viewport: classNames?.list, item: classNames?.option, empty: classNames?.empty }}
    />);
}

export function MultiComboboxHints({ classNames }: {
    classNames?: MultiComboboxClassNames;
}) {
    return (<div data-hint-footer="" aria-hidden className={classNames?.footer}>
      <span data-hint="" className={classNames?.hint}>
        <kbd data-hint-key="" className={classNames?.hintKey}>↑</kbd>
        <kbd data-hint-key="" className={classNames?.hintKey}>↓</kbd>
        <span>Move</span>
      </span>
      <span data-hint="" className={classNames?.hint}>
        <kbd data-hint-key="" className={classNames?.hintKey}>↵</kbd>
        <span>Select</span>
      </span>
      <span data-hint="" className={classNames?.hint}>
        <kbd data-hint-key="" className={classNames?.hintKey}>⌫</kbd>
        <span>Delete</span>
      </span>
    </div>);
}

export function MultiComboboxChip({ classNames, value, removeLabel = "Remove", onRemove }: {
    classNames?: MultiComboboxClassNames;
    value: string;
    removeLabel?: string;
    onRemove: (value: string) => void;
}) {
    return (<li className={classNames?.selectedRow}>
      <span className={classNames?.selectedText}>{value}</span>
      <Button
        type="button"
        data-variant="text"
        data-pure-icon
        aria-label={`${removeLabel} ${value}`}
        className={classNames?.removeButton}
        onClick={() => onRemove(value)}
      >
        <XIcon aria-hidden />
      </Button>
    </li>);
}

export function MultiComboboxSelected({ classNames, style, values, selectedLabel = "Selected", clearText = "Clear", removeLabel = "Remove", onClear, onRemove }: {
    classNames?: MultiComboboxClassNames;
    style?: React.CSSProperties;
    values: string[];
    selectedLabel?: string;
    clearText?: string;
    removeLabel?: string;
    onClear: () => void;
    onRemove: (value: string) => void;
}) {
    if (values.length === 0)
        return null;
    return (<div className={classNames?.selectedSection}>
      <div className={classNames?.selectedHeader}>
        <span className={classNames?.selectedTitle}>
          {selectedLabel} ({values.length})
        </span>
        <Button type="button" data-variant="text" className={classNames?.clearButton} onClick={onClear}>
          {clearText}
        </Button>
      </div>
      <ul className={classNames?.selectedList} style={style}>
        {values.map((item) => (<MultiComboboxChip key={item} classNames={classNames} value={item} removeLabel={removeLabel} onRemove={onRemove} />))}
      </ul>
    </div>);
}


export function MultiCombobox({
    value: controlledValue,
    defaultValue = EMPTY_VALUES,
    onValueChange,
    options,
    fetcher,
    pageSize,
    debounceMs,
    open: controlledOpen,
    defaultOpen = false,
    onOpenChange,
    alignX = "start",
    placement,
    renderTrigger,
    placeholder,
    empty,
    disabled = false,
    texts,
    className,
    classNames,
    styles,
}: MultiComboboxProps) {
    const labels = { ...DEFAULT_TEXTS, ...texts };
    const [innerValue, setInnerValue] = React.useState<string[]>(defaultValue);
    const values = controlledValue ?? innerValue;
    const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
    const open = disabled ? false : (controlledOpen ?? uncontrolledOpen);

    const handleValueChange = (next: string[]) => {
        if (controlledValue === undefined)
            setInnerValue(next);
        onValueChange?.(next);
    };

    const handleOpenChange = React.useCallback((next: boolean) => {
        if (disabled && next)
            return;
        if (controlledOpen === undefined)
            setUncontrolledOpen(next);
        onOpenChange?.(next);
    }, [disabled, controlledOpen, onOpenChange]);

    const multi = useMultiCombobox({
        value: values,
        onValueChange: handleValueChange,
        options,
        fetcher,
        pageSize,
        debounceMs,
    });

    const inputRef = React.useRef<HTMLInputElement>(null);
    React.useEffect(() => {
        if (open)
            inputRef.current?.focus();
    }, [open]);

    const trigger = renderTrigger
        ? renderTrigger(values)
        : (<>
            <MultiComboboxSummary classNames={classNames} values={values} selectedLabel={labels.selectedLabel} placeholder={labels.triggerPlaceholder} />
            <MultiComboboxChevron classNames={classNames} />
          </>);

    return (<Popover
      trigger={trigger}
      open={open}
      onOpenChange={handleOpenChange}
      alignX={alignX}
      placement={placement}
      disabled={disabled}
      aria-haspopup="dialog"
      data-empty={values.length === 0 || undefined}
      classNames={{ trigger: cn(classNames?.trigger, className), content: classNames?.popover }}
    >
      <MultiComboboxRoot classNames={classNames} style={styles?.root}>
        <MultiComboboxSearch
          classNames={classNames}
          keyword={multi.keyword}
          onKeywordChange={multi.setKeyword}
          onKeyDown={multi.handleKeyDown}
          onFocus={multi.loadFirstPage}
          listId={multi.listId}
          highlightIndex={multi.highlightIndex}
          placeholder={placeholder ?? labels.searchText}
          ariaLabel={labels.searchText}
          disabled={disabled}
          inputRef={inputRef}
        />
        <MultiComboboxList
          classNames={classNames}
          style={styles?.list}
          id={multi.listId}
          items={multi.candidates}
          highlightIndex={multi.highlightIndex}
          onHighlightChange={multi.setHighlightIndex}
          onSelect={multi.add}
          onScrollBottom={fetcher && multi.hasMore && !multi.loading ? multi.loadMore : undefined}
          empty={empty ?? (multi.loading ? labels.loadingText : labels.emptyText)}
        />
        <MultiComboboxHints classNames={classNames} />
        <MultiComboboxSelected
          classNames={classNames}
          style={styles?.selectedList}
          values={values}
          selectedLabel={labels.selectedLabel}
          clearText={labels.clearText}
          removeLabel={labels.removeLabel}
          onClear={multi.clear}
          onRemove={multi.remove}
        />
      </MultiComboboxRoot>
    </Popover>);
}
