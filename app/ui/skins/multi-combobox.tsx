import { MultiCombobox as MultiComboboxHeadless } from "../components/multi-combobox";
import type { MultiComboboxProps } from "../components/multi-combobox";
import { cn, mergeSlots } from "../utils/cn";
import { hintFooterClasses, hintKeyClasses, hintRowClasses } from "./hint";

export type { MultiComboboxProps } from "@/ui";

/* 只出紧凑档（同 FilterCombobox 的先例）：表格筛选面板专用，28px 无圆角，与 PanelInput 齐高。
   版式（用户定 2026-12-10 体验反馈）：输入常驻最上、候选居中、已选沉底；两段各自定高内滚，面板总高封顶 */
export const multiComboboxClassNames = {
  root: "flex min-w-0 flex-col gap-2",
  selectedSection: "flex min-w-0 flex-col gap-1",
  selectedHeader: "flex items-center justify-between gap-2 text-xs text-muted-foreground",
  selectedTitle: "min-w-0 truncate",
  clearButton:
    "motion-frame h-5 shrink-0 px-1 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:focus-ring",
  selectedList: "flex max-h-24 flex-col overflow-y-auto border-hair border-border bg-background",
  selectedRow: "flex h-7 shrink-0 items-center gap-1 pe-1 ps-2 text-sm text-foreground",
  selectedText: "min-w-0 flex-1 truncate",
  removeButton:
    "motion-frame inline-flex size-5 shrink-0 items-center justify-center text-muted-foreground opacity-60 hover:text-foreground hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3",
  searchSection: "flex min-w-0",
  input:
    "h-7 w-full min-w-0 rounded-none border-hair border-border bg-background px-2 text-sm text-foreground shadow-frame " +
    "motion-frame placeholder:text-muted-foreground focus-visible:focus-ring disabled:cursor-not-allowed disabled:opacity-50",
  list: "flex max-h-40 flex-col overflow-y-auto",
  option:
    "motion-frame flex h-7 shrink-0 cursor-pointer items-center px-2 text-sm text-foreground hover:bg-accent hover:text-accent-foreground " +
    "data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
  empty: "px-2 py-1.5 text-sm text-muted-foreground",
  footer: hintFooterClasses,
  hint: hintRowClasses,
  hintKey: hintKeyClasses,
};

export function MultiCombobox({ className, classNames, ...props }: MultiComboboxProps) {
    return (
        <MultiComboboxHeadless
            {...props}
            className={cn("w-full", className)}
            classNames={mergeSlots(multiComboboxClassNames, classNames)}
        />
    );
}
