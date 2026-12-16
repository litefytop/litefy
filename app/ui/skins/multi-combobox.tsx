import { MultiCombobox as MultiComboboxHeadless } from "../components/multi-combobox";
import type { MultiComboboxProps } from "../components/multi-combobox";
import { cn, mergeSlots } from "../utils/cn";
import { buttonTextFaceClasses, buttonTextIconFaceClasses, buttonTextFieldClasses } from "./button";
import { listBoxOptionActiveClasses } from "./listbox";

const hintFooterClasses = /* @__PURE__ */ cn(
  "flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
);
const hintRowClasses = "flex items-center gap-x-2 text-xs text-foreground";
const hintKeyClasses = "kbd bg-muted text-muted-fg";

export type { MultiComboboxProps } from "../components/multi-combobox";

export const multiComboboxClassNames = {
  root: "flex min-w-0 flex-col gap-2",
  selectedSection: "flex min-w-0 flex-col gap-1",
  selectedHeader: "flex items-center justify-between gap-2 text-xs typo-secondary",
  selectedTitle: "min-w-0 truncate",
  clearButton: /* @__PURE__ */ cn(buttonTextFieldClasses, buttonTextFaceClasses, "shrink-0"),
  selectedList: "flex min-w-0 items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
  selectedRow:
    "flex h-control max-w-40 shrink-0 items-center gap-1 rounded-sm border-hair border-border bg-background pe-1 ps-3 text-sm text-foreground",
  selectedText: "min-w-0 truncate",
  removeButton: /* @__PURE__ */ cn(buttonTextFieldClasses, buttonTextIconFaceClasses, "pure-icon shrink-0"),
  searchSection: "flex min-w-0",
  input:
    "h-control w-full min-w-0 rounded-none border-hair border-border bg-background px-3 text-sm text-foreground shadow-frame " +
    "motion-frame placeholder:text-inherit focus-visible:focus-ring disabled:cursor-not-allowed disabled:opacity-50",
  list: "flex h-48 flex-col overflow-y-auto",
  option:
    "motion-frame flex min-h-control shrink-0 cursor-pointer items-center px-3 py-1.5 text-sm text-foreground " +
    listBoxOptionActiveClasses,
  empty: "px-3 py-2 text-sm typo-secondary",
  footer: hintFooterClasses,
  hint: hintRowClasses,
  hintKey: hintKeyClasses,
  trigger: /* @__PURE__ */ cn(
    "group flex min-h-field w-full min-w-0 items-center gap-2 rounded-md border-frame border-border shadow-base px-control-x py-2 " +
      "text-left font-field text-sm text-foreground",
    "cursor-pointer focus-visible:focus-ring",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ),
  summary: "min-w-0 flex-1 truncate text-left data-[empty]:typo-secondary",
  chevron: "size-4 shrink-0 typo-secondary motion-frame group-data-[open]:rotate-180",
  popover:
    "w-80 max-w-[calc(100vw_-_1rem)] rounded-md border-frame border-border bg-popover text-popover-fg shadow-elevated p-2",
};

export function MultiCombobox({ className, classNames, ...props }: MultiComboboxProps) {
    return (
        <MultiComboboxHeadless
            {...props}
            className={className}
            classNames={mergeSlots(multiComboboxClassNames, classNames)}
        />
    );
}
