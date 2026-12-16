import { Select as SelectHeadless } from "../components/select";
import type { SelectClassNames, SelectProps } from "../components/select";
import { cn, mergeSlots } from "../utils/cn";
import {
  fieldChromeClasses,
  fieldClassesByState,
  fieldLabelClasses,
  fieldSuffixOverlayClasses,
} from "./field";
import { listBoxOptionActiveClasses } from "./listbox";

export type { SelectProps } from "../components/select";

const hintFooterClasses = /* @__PURE__ */ cn(
  "flex shrink-0 flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
);
const hintRowClasses = "flex items-center gap-x-2 text-xs text-foreground";
const hintKeyClasses = "kbd bg-muted text-muted-fg";

const chevronClasses =
  "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180 data-[open=true]:text-primary-independent";
const shellFieldClasses = (disabled: boolean | undefined) =>
  /* @__PURE__ */ cn(
    fieldClassesByState(disabled, "keyboard"),
    disabled ? undefined : "cursor-pointer has-[[data-open]]:border-primary",
  );

const triggerClasses =
  "flex h-control w-full min-w-0 items-center border-0 bg-transparent text-left " +
  "font-field text-sm leading-5 outline-none ps-3 pe-[var(--height-field)]";

const valueClasses = "min-w-0 flex-1 truncate";
const floatValueClasses = /* @__PURE__ */ cn(
  valueClasses,
  "data-empty:opacity-0",
);

const panelClasses =
  "max-h-64 w-full min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] overflow-hidden rounded-md " +
  "border-frame border-border bg-popover text-popover-fg shadow-elevated p-[calc(var(--radius-md)/2)] " +
  "flex-col [&:popover-open]:flex";
const listClasses = "min-h-0 flex-1 overflow-y-auto outline-none";

const labelClasses = "flex h-control items-center px-3 control-text text-foreground";
const emptyClasses = "px-3 py-2 text-sm leading-5 text-foreground";
const optionClasses = /* @__PURE__ */ cn(
  "flex h-control cursor-pointer select-none items-center px-3 text-sm leading-5",
  listBoxOptionActiveClasses,
  "data-[selected=true]:font-strong",
);

const defaultSlots = {
  trigger: triggerClasses,
  value: valueClasses,
  chevron: chevronClasses,
  panel: panelClasses,
  list: listClasses,
  label: labelClasses,
  option: optionClasses,
  empty: emptyClasses,
  footer: hintFooterClasses,
  hint: hintRowClasses,
  hintKey: hintKeyClasses,
};

export const selectClasses = defaultSlots;

function selectSlots(disabled: boolean | undefined, classNames?: SelectClassNames, className?: string) {
  return mergeSlots(
    {
      ...defaultSlots,
      value: valueClasses,
      field: shellFieldClasses(disabled),
      suffix: fieldSuffixOverlayClasses,
      panel: panelClasses,
      option: optionClasses,
      label: labelClasses,
    },
    { ...classNames, field: /* @__PURE__ */ cn(classNames?.field, className) },
  );
}

export function selectSkinProps({
  disabled,
  className,
  classNames,
}: {
  disabled?: boolean;
  className?: string;
  classNames?: SelectClassNames;
} = {}) {
  return {
    className: /* @__PURE__ */ cn(
      triggerClasses,
      disabled && "cursor-not-allowed",
      className,
    ),
    classNames: selectSlots(disabled, classNames),
  };
}

export function Select({ className, classNames, label, disabled, fieldClassNames, ...props }: SelectProps) {
  const hasLabel = label !== null && label !== undefined;
  return (
    <SelectHeadless
      {...props}
      fieldClassNames={mergeSlots(
        {
          ...fieldChromeClasses,
          label: fieldLabelClasses(disabled),
        },
        fieldClassNames,
      )}
      disabled={disabled}
      label={label ?? undefined}
      className={/* @__PURE__ */ cn(
        triggerClasses,
        disabled && "cursor-not-allowed",
      )}
      classNames={mergeSlots(
        {
          ...selectSlots(disabled, classNames, className),
          value: hasLabel ? floatValueClasses : valueClasses,
        },
      )}
    />
  );
}
