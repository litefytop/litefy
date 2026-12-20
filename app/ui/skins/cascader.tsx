import { Cascader as CascaderHeadless } from "../components/cascader";
import type { CascaderProps } from "../components/cascader";
import { cn, mergeSlots } from "../utils/cn";
import {
  fieldChromeClassesFrom,
  fieldClassesByState,
  fieldLabelClasses,
  type FieldVariant,
} from "./field";
import { listBoxClasses, listBoxViewportClasses } from "./listbox";
import { popoverClasses } from "./popover";

const hintFooterClasses = /* @__PURE__ */ cn(
  "flex flex-nowrap items-center gap-x-3 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden @max-[18rem]:hidden",
);
const hintRowClasses = "flex items-center gap-x-2 whitespace-nowrap text-xs text-foreground";
const hintKeyClasses = "kbd bg-muted text-muted-fg";

const rootShellClasses = (disabled: boolean | undefined, variant: FieldVariant) =>
  /* @__PURE__ */ cn(
    fieldClassesByState(disabled, "keyboard", variant),
    disabled ? undefined : "cursor-pointer has-[[aria-expanded=true]]:border-primary",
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

const menuClasses = /* @__PURE__ */ cn(popoverClasses.content, "@container p-[calc(var(--radius-md)/2)]");

const optionClasses = "flex items-center justify-between gap-x-2";

const listBoxClassesInPanel = {
  ...listBoxClasses,
  viewport: /* @__PURE__ */ cn(listBoxViewportClasses, "max-h-56"),
};

export function Cascader({
  className,
  classNames,
  disabled,
  label,
  fieldClassNames,
  variant = "default",
  ...props
}: CascaderProps & { variant?: FieldVariant }) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  const root = rootShellClasses(disabled, variant);
  return (
    <CascaderHeadless
      {...props}
      disabled={disabled}
      label={label}
      fieldClassNames={mergeSlots(
        {
          ...fieldChromeClassesFrom(variant),
          label: fieldLabelClasses(disabled, undefined, variant),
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
