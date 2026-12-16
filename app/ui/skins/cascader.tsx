import { Cascader as CascaderHeadless } from "../components/cascader";
import type { CascaderProps } from "../components/cascader";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldClassesByState, fieldLabelClasses } from "./field";
import { listBoxClasses, listBoxViewportClasses } from "./listbox";
import { popoverClasses } from "./popover";

const hintFooterClasses = /* @__PURE__ */ cn(
  "flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
);
const hintRowClasses = "flex items-center gap-x-2 text-xs text-foreground";
const hintKeyClasses = "kbd bg-muted text-muted-fg";

const rootBaseClasses = /* @__PURE__ */ cn(
  fieldClassesByState(undefined, "keyboard"),
  "cursor-pointer has-[[aria-expanded=true]]:border-primary",
);

const breadcrumbClasses = "w-full min-w-0 overflow-x-auto";

const triggerBaseClasses =
  "w-full min-w-0 min-h-control px-3 py-2 text-left truncate tracking-normal outline-none";
const triggerClasses = /* @__PURE__ */ cn(
  triggerBaseClasses,
  "aria-[current=step]:font-strong aria-[current=step]:text-foreground",
  "cursor-pointer text-foreground",
);

const triggerDisabledClasses = /* @__PURE__ */ cn(
  triggerBaseClasses,
  "pointer-events-none",
);

const chevronClasses = "size-3.5 shrink-0 text-foreground";

const menuClasses = /* @__PURE__ */ cn(popoverClasses.content, "p-[calc(var(--radius-md)/2)]");

const optionClasses = "flex items-center justify-between gap-x-2";

const listBoxClassesInPanel = {
  ...listBoxClasses,
  viewport: /* @__PURE__ */ cn(listBoxViewportClasses, "max-h-56"),
};

export function Cascader({ className, classNames, disabled, label, fieldClassNames, ...props }: CascaderProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  const root = disabled
    ? cn(fieldClassesByState(true), "bg-disabled")
    : rootBaseClasses;
  return (
    <CascaderHeadless
      {...props}
      disabled={disabled}
      label={label}
      fieldClassNames={mergeSlots(
        {
          ...fieldChromeClasses,
          label: fieldLabelClasses(disabled),
        },
        fieldClassNames,
      )}
      classNames={{
        ...mergeSlots(
          {
            root: /* @__PURE__ */ cn(root, rootOverride, className),
            breadcrumb: breadcrumbClasses,
            trigger: disabled ? triggerDisabledClasses : triggerClasses,
            chevron: chevronClasses,
            menu: menuClasses,
            option: optionClasses,
          },
          slots,
        ),
        list: mergeSlots(listBoxClassesInPanel, classNames?.list),
        footer: hintFooterClasses,
        hint: hintRowClasses,
        hintKey: hintKeyClasses,
      }}
    />
  );
}
