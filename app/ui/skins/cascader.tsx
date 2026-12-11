import { Cascader as CascaderHeadless } from "../components/cascader";
import type { CascaderProps } from "../components/cascader";
import { cn, mergeSlots } from "../utils/cn";
import { listBoxClasses, listBoxViewportClasses } from "./listbox";
import { popoverClasses } from "./popover";
import { hintFooterClasses, hintKeyClasses, hintRowClasses } from "./hint";


const rootLayoutClasses =
  "w-full min-w-0 max-w-[20rem] rounded-md border-frame text-sm leading-5 shadow-base";

const rootClasses = /* @__PURE__ */ cn(
  rootLayoutClasses,
  "border-border bg-background text-foreground focus-within:focus-ring",
);

const rootDisabledClasses = /* @__PURE__ */ cn(
  rootLayoutClasses,
  "border-border bg-disabled text-disabled-foreground cursor-not-allowed",
);

const breadcrumbClasses = "w-full min-w-0 overflow-x-auto";

const triggerBaseClasses =
  "w-full min-w-0 min-h-control px-3 py-2 text-left truncate tracking-normal";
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

export function Cascader({ className, classNames, disabled, ...props }: CascaderProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  const root = disabled ? rootDisabledClasses : rootClasses;
  return (
    <CascaderHeadless
      {...props}
      disabled={disabled}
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
