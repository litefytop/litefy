import { MultiCombobox as MultiComboboxHeadless } from "../components/multi-combobox";
import type { MultiComboboxProps } from "../components/multi-combobox";
import { cn, mergeSlots } from "../utils/cn";
import { listBoxOptionActiveClasses } from "./listbox";

/* 键帽配色与提示行本皮肤自答（提示串归消费方，用户定 2026-12-14） */
const hintFooterClasses = /* @__PURE__ */ cn(
  "flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
);
const hintRowClasses = "flex items-center gap-x-2 text-xs text-foreground";
const hintKeyClasses = "kbd bg-muted text-muted-foreground";

export type { MultiComboboxProps } from "../components/multi-combobox";

/* 只出紧凑档（同 FilterCombobox 的先例）：表格筛选面板专用，28px 无圆角，与 PanelInput 齐高。
   版式（用户定 2026-12-10 体验反馈）：输入常驻最上、候选居中、已选沉底；两段各自定高内滚，面板总高封顶 */
export const multiComboboxClassNames = {
  root: "flex min-w-0 flex-col gap-2",
  selectedSection: "flex min-w-0 flex-col gap-1",
  selectedHeader: "flex items-center justify-between gap-2 text-xs typo-secondary",
  selectedTitle: "min-w-0 truncate",
  clearButton:
    "motion-frame h-5 shrink-0 px-1 text-xs typo-secondary underline-offset-4 hover:underline focus-visible:focus-ring",
  selectedList: "flex max-h-24 flex-col overflow-y-auto border-hair border-border bg-background",
  selectedRow: "flex h-7 shrink-0 items-center gap-1 pe-1 ps-2 text-sm text-foreground",
  selectedText: "min-w-0 flex-1 truncate",
  removeButton:
    "motion-frame inline-flex size-5 shrink-0 items-center justify-center typo-secondary opacity-60 hover:opacity-100 focus-visible:focus-ring [&_svg]:size-3",
  searchSection: "flex min-w-0",
  input:
    "h-7 w-full min-w-0 rounded-none border-hair border-border bg-background px-2 text-sm text-foreground shadow-frame " +
    "motion-frame placeholder:text-inherit focus-visible:focus-ring disabled:cursor-not-allowed disabled:opacity-50",
  list: "flex max-h-40 flex-col overflow-y-auto",
  /* 高亮吃共享单源车道（用户定 2026-12-12：全库一条），指针由 ListBox 骨架接管，不写 hover: 半边 */
  option:
    "motion-frame flex h-7 shrink-0 cursor-pointer items-center px-2 text-sm text-foreground " +
    listBoxOptionActiveClasses,
  empty: "px-2 py-1.5 text-sm typo-secondary",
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
