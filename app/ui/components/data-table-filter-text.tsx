"use client";
import { MultiCombobox } from "./multi-combobox";
import type { TextFilterSlotProps } from "./data-table-filter";

/* 文字列子能力槽骨架：把 MultiCombobox 绑进筛选面板的值区——pageSize 50、文案映射在此，
   区值草稿状态归核心持有；样式归皮肤层注入（skins/data-table-filter-text.tsx）。 */
export function DataTableFilterText({ value, onValueChange, options, fetcher, classNames, texts }: TextFilterSlotProps) {
    return (
        <MultiCombobox
            value={value}
            onValueChange={onValueChange}
            options={options}
            fetcher={fetcher}
            pageSize={50}
            classNames={classNames}
            texts={{
                selectedLabel: texts.selectedLabel,
                clearText: texts.clearText,
                removeLabel: texts.removeLabel,
                searchText: texts.searchText,
                emptyText: texts.emptyText,
            }}
        />
    );
}
