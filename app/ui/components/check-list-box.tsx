import * as React from "react";
import { ListBox } from "./listbox";
import type { ListBoxProps } from "./listbox";

export interface CheckListBoxOptionConfig {
    label: string;
    value: string;
    disabled?: boolean;
}
export interface CheckListBoxOptionGroup {
    group: string;
    options: CheckListBoxOptionConfig[];
}

export type CheckListBoxProps = Omit<ListBoxProps<CheckListBoxOptionConfig>, "items" | "getKey" | "onSelect" | "onScrollBottom" | "onItemMouseMove" | "isItemDisabled" | "highlightIndex" | "onHighlightChange" | "isSelected" | "onToggleCheck" | "getGroup" | "renderGroupHeader" | "renderItem" | "empty"> & {
    options: (CheckListBoxOptionConfig | CheckListBoxOptionGroup)[];
    value?: string[];
    defaultValue?: string[];
    onChange?: (values: string[]) => void;
    disabled?: boolean;
    renderItem?: (option: CheckListBoxOptionConfig) => React.ReactNode;
};

const EMPTY_VALUES: string[] = [];

export function CheckListBox({ options, value, defaultValue, onChange, disabled, renderItem, ...props }: CheckListBoxProps) {
    const [innerValue, setInnerValue] = React.useState<string[]>(defaultValue ?? EMPTY_VALUES);
    const isControlled = value !== undefined;
    const value$ = isControlled ? value : innerValue;
    const selectedSet = React.useMemo(() => new Set(value$), [value$]);
    const toggle = React.useCallback((val: string) => {
        const next = selectedSet.has(val) ? value$.filter((v) => v !== val) : [...value$, val];
        if (!isControlled)
            setInnerValue(next);
        onChange?.(next);
    }, [selectedSet, value$, isControlled, onChange]);
    const { items, groupOfOption } = React.useMemo(() => {
        const rows: CheckListBoxOptionConfig[] = [];
        const groups = new Map<CheckListBoxOptionConfig, string>();
        options.forEach((entry) => {
            if ("group" in entry)
                entry.options.forEach((option) => {
                    rows.push(option);
                    groups.set(option, entry.group);
                });
            else
                rows.push(entry);
        });
        return { items: rows, groupOfOption: groups };
    }, [options]);
    const hasGroup = groupOfOption.size > 0;
    return (<ListBox
      {...props}
      items={items}
      isItemDisabled={(option) => Boolean(disabled || option.disabled)}
      isSelected={(option) => selectedSet.has(option.value)}
      onToggleCheck={(option) => toggle(option.value)}
      {...(hasGroup
        ? {
            getGroup: (option: CheckListBoxOptionConfig) => groupOfOption.get(option) ?? "",
            renderGroupHeader: (group: string) => group,
        }
        : {})}
      renderItem={renderItem ?? ((option) => option.label)}
    />);
}
