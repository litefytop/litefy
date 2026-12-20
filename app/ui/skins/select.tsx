import { Select as SelectHeadless } from "../components/select";
import type { SelectClassNames, SelectProps } from "../components/select";
import { cn, mergeSlots } from "../utils/cn";
import {
  fieldChromeClassesFrom,
  fieldClassesByState,
  fieldLabelClasses,
  fieldSuffixOverlayClasses,
  type FieldVariant,
} from "./field";
import { listBoxOptionActiveClasses } from "./listbox";

export type { SelectProps } from "../components/select";

const chevronClasses =
  "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180 data-[open=true]:text-primary-independent";
const shellFieldClasses = (disabled: boolean | undefined, variant: FieldVariant) =>
  /* @__PURE__ */ cn(
    fieldClassesByState(disabled, "keyboard", variant),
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

const labelClasses = "flex h-control items-center px-3 text-label leading-label font-label tracking-label case-label text-foreground";
const emptyClasses = "px-3 py-2 text-sm leading-5 text-foreground";
const optionClasses = /* @__PURE__ */ cn(
  "flex h-control cursor-pointer select-none items-center px-3 text-sm leading-5",
  listBoxOptionActiveClasses,
  "data-[selected]:font-strong",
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
};

export const selectClasses = defaultSlots;

function selectSlots(disabled: boolean | undefined, variant: FieldVariant, classNames?: SelectClassNames) {
  return mergeSlots(
    {
      ...defaultSlots,
      value: valueClasses,
      field: shellFieldClasses(disabled, variant),
      suffix: fieldSuffixOverlayClasses,
      panel: panelClasses,
      option: optionClasses,
      label: labelClasses,
    },
    classNames,
  );
}

export function selectSkinProps({
  disabled,
  className,
  classNames,
  variant = "default",
}: {
  disabled?: boolean;
  className?: string;
  classNames?: SelectClassNames;
  variant?: FieldVariant;
} = {}) {
  return {
    className: /* @__PURE__ */ cn(
      triggerClasses,
      disabled && "cursor-not-allowed",
      className,
    ),
    classNames: selectSlots(disabled, variant, classNames),
  };
}

export function Select({
  className,
  classNames,
  label,
  disabled,
  fieldClassNames,
  variant = "default",
  ...props
}: SelectProps & { variant?: FieldVariant }) {
  const hasLabel = label !== null && label !== undefined;
  const skin = selectSkinProps({ disabled, className, classNames, variant });
  return (
    <SelectHeadless
      {...props}
      fieldClassNames={mergeSlots(
        {
          ...fieldChromeClassesFrom(variant),
          label: fieldLabelClasses(disabled, undefined, variant),
        },
        fieldClassNames,
      )}
      disabled={disabled}
      label={label ?? undefined}
      className={skin.className}
      classNames={mergeSlots({
        ...skin.classNames,
        value: hasLabel ? floatValueClasses : valueClasses,
      })}
    />
  );
}
