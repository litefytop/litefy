"use client";
import * as React from "react";
import { X } from "./icon-x";
import { ButtonRoot } from "./button";
import { ListBox } from "./listbox";
import { useRemotePagination } from "../utils/use-remote-pagination";

/* 内嵌式多值组合框（用户定 2026-12-10）：输入检索候选、选中落到下方「已选」列表。
   不做内联 chip——姓名一类的值很长，横向滚动删尾不便、换行会撑高面板；也不管浮层与确认，
   宿主（DataTable 的筛选面板）用 Popover 包住它，并自行给 Reset / Apply。
   版式（用户定 2026-12-10 体验反馈）：输入常驻最上不随选择移动，候选紧接其后便于阅读，已选沉底；
   两者各自滚动、各自语义——候选是 listbox option（选中即加入），已选行是删除钮，不进同一个 listbox。
   候选列表复用 ListBox（role=listbox + 高亮 + 滚到底加载），输入框用 role=combobox 关联。 */

export interface MultiComboboxFetcherParams {
    keyword: string;
    page: number;
    size: number;
}

export type MultiComboboxFetcher = (params: MultiComboboxFetcherParams) => Promise<{
    list: string[];
    total: number;
}>;

export interface MultiComboboxTexts {
    selectedLabel: string;
    clearText: string;
    removeLabel: string;
    searchText: string;
    emptyText: string;
    loadingText: string;
}

export interface MultiComboboxClassNames {
    root?: string;
    selectedSection?: string;
    selectedHeader?: string;
    selectedTitle?: string;
    clearButton?: string;
    selectedList?: string;
    selectedRow?: string;
    selectedText?: string;
    removeButton?: string;
    searchSection?: string;
    input?: string;
    list?: string;
    option?: string;
    empty?: string;
    footer?: string;
    hint?: string;
    hintKey?: string;
}

export interface MultiComboboxProps {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (values: string[]) => void;
    options?: string[];
    fetcher?: MultiComboboxFetcher;
    pageSize?: number;
    debounceMs?: number;
    placeholder?: string;
    empty?: React.ReactNode;
    disabled?: boolean;
    texts?: Partial<MultiComboboxTexts>;
    className?: string;
    classNames?: MultiComboboxClassNames;
    styles?: {
        root?: React.CSSProperties;
        selectedList?: React.CSSProperties;
        list?: React.CSSProperties;
    };
}

const EMPTY_VALUES: string[] = [];

const DEFAULT_TEXTS: MultiComboboxTexts = {
    selectedLabel: "Selected",
    clearText: "Clear",
    removeLabel: "Remove",
    searchText: "Search values",
    emptyText: "No matches",
    loadingText: "Loading...",
};

const noopFetcher = (): Promise<{ list: string[]; total: number }> =>
    Promise.resolve({ list: [], total: 0 });

export function MultiCombobox({
    value: controlledValue,
    defaultValue = EMPTY_VALUES,
    onValueChange,
    options,
    fetcher,
    pageSize = 20,
    debounceMs = 300,
    placeholder,
    empty,
    disabled = false,
    texts,
    className,
    classNames,
    styles,
}: MultiComboboxProps) {
    const labels = { ...DEFAULT_TEXTS, ...texts };
    const listId = React.useId();
    const [innerValue, setInnerValue] = React.useState<string[]>(defaultValue);
    const values = controlledValue ?? innerValue;
    const [keyword, setKeyword] = React.useState("");
    const [highlight, setHighlight] = React.useState<number | null>(null);
    const remote = useRemotePagination({ fetcher: fetcher ?? noopFetcher, debounceMs, pageSize });
    const { search } = remote;

    /* 远程候选按需取首页：DataTable 会为每个文字列预先渲染一个面板，挂载即拉全量首页太浪费 */
    const loadFirstPage = () => {
        if (fetcher && keyword === "" && remote.data.length === 0)
            search("");
    };

    const commit = React.useCallback((next: string[]) => {
        if (controlledValue === undefined)
            setInnerValue(next);
        onValueChange?.(next);
    }, [controlledValue, onValueChange]);

    const add = React.useCallback((raw: string) => {
        const text = raw.trim();
        if (text === "")
            return;
        if (!values.includes(text))
            commit([...values, text]);
        setKeyword("");
        setHighlight(null);
        if (fetcher)
            search("");
    }, [values, commit, fetcher, search]);

    const remove = React.useCallback((text: string) => {
        commit(values.filter((item) => item !== text));
        setHighlight(null);
    }, [values, commit]);

    const candidates = React.useMemo(() => {
        const source = fetcher
            ? remote.data
            : (options ?? []).filter((item) => keyword.trim() === "" || item.toLowerCase().includes(keyword.trim().toLowerCase()));
        return source
            .filter((item) => !values.includes(item))
            .slice(0, fetcher ? source.length : pageSize);
    }, [fetcher, remote.data, options, keyword, values, pageSize]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Backspace" && keyword === "" && values.length > 0) {
            event.preventDefault();
            remove(values.at(-1) ?? "");
            return;
        }
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            if (candidates.length === 0)
                return;
            event.preventDefault();
            setHighlight((prev) => {
                if (prev === null)
                    return event.key === "ArrowDown" ? 0 : candidates.length - 1;
                const next = event.key === "ArrowDown" ? prev + 1 : prev - 1;
                return Math.min(Math.max(next, 0), candidates.length - 1);
            });
            return;
        }
        if (event.key === "Enter") {
            event.preventDefault();
            const highlighted = highlight === null ? undefined : candidates[highlight];
            if (highlighted !== undefined)
                add(highlighted);
            else if (keyword.trim() !== "")
                add(keyword);
        }
    };

    return (<div className={className ? `${classNames?.root ?? ""} ${className}` : classNames?.root} style={styles?.root}>
      <div className={classNames?.searchSection}>
        <input
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={highlight === null ? undefined : `${listId}-${highlight}`}
          aria-label={labels.searchText}
          placeholder={placeholder ?? labels.searchText}
          value={keyword}
          disabled={disabled}
          onChange={(event) => {
                setKeyword(event.target.value);
                setHighlight(null);
                if (fetcher)
                    search(event.target.value);
            }}
          onKeyDown={handleKeyDown}
          onFocus={loadFirstPage}
          className={classNames?.input}
        />
      </div>
      <ListBox
        id={listId}
        items={candidates}
        getKey={(item) => item}
        renderItem={(item) => item}
        highlightIndex={highlight}
        onHighlightChange={setHighlight}
        onSelect={(item) => add(item)}
        onScrollBottom={fetcher && remote.hasMore && !remote.loading ? remote.loadMore : undefined}
        empty={empty ?? (remote.loading ? labels.loadingText : labels.emptyText)}
        style={styles?.list}
        classNames={{ viewport: classNames?.list, item: classNames?.option, empty: classNames?.empty }}
      />
      <div data-hint-footer="" aria-hidden className={classNames?.footer}>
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
      </div>
      {values.length > 0 && (<div className={classNames?.selectedSection}>
          <div className={classNames?.selectedHeader}>
            <span className={classNames?.selectedTitle}>
              {labels.selectedLabel} ({values.length})
            </span>
            <ButtonRoot type="button" data-variant="text" className={classNames?.clearButton} onClick={() => commit([])}>
              {labels.clearText}
            </ButtonRoot>
          </div>
          <ul className={classNames?.selectedList} style={styles?.selectedList}>
            {values.map((item) => (<li key={item} className={classNames?.selectedRow}>
                <span className={classNames?.selectedText}>{item}</span>
                <ButtonRoot
                  type="button"
                  data-variant="text"
                  aria-label={`${labels.removeLabel} ${item}`}
                  className={classNames?.removeButton}
                  onClick={() => remove(item)}
                >
                  <X aria-hidden />
                </ButtonRoot>
              </li>))}
          </ul>
        </div>)}
    </div>);
}
