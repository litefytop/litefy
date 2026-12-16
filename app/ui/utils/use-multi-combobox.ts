"use client";
import * as React from "react";
import { useListBoxNavigation } from "../components/listbox";
import { useRemotePagination } from "./use-remote-pagination";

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
