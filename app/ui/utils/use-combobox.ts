"use client";
import * as React from "react";
import { useListBoxNavigation } from "../components/listbox";
export interface UseComboboxOptions<T> {
    open: boolean;
    items: T[];
    isItemDisabled?: (item: T) => boolean;
    onSelect?: (item: T, index: number) => void;
}
export interface UseComboboxReturn {
    highlightIndex: number | null;
    setHighlightIndex: React.Dispatch<React.SetStateAction<number | null>>;
    handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
    reset: () => void;
}
export function useCombobox<T>({ open, items, isItemDisabled, onSelect, }: UseComboboxOptions<T>): UseComboboxReturn {
    const navigation = useListBoxNavigation<T>({
        items,
        isItemDisabled: isItemDisabled === undefined ? undefined : (item) => isItemDisabled(item),
        onSelect: (item, index) => onSelect?.(item, index),
    });
    const { setHighlightIndex } = navigation;
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (!open || items.length === 0)
            return;
        if (e.key === " ")
            return;
        navigation.handleKeyDown(e);
    };
    const reset = React.useCallback(() => setHighlightIndex(null), [setHighlightIndex]);
    return { highlightIndex: navigation.highlightIndex, setHighlightIndex, handleKeyDown, reset };
}
