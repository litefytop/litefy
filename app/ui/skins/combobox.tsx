import { Combobox as ComboboxHeadless, ComboboxField as ComboboxFieldHeadless } from "../components/combobox";
import type { ComboboxProps, ComboboxFieldProps } from "../components/combobox";
import { cn, mergeSlots } from "../utils/cn";
import { popoverPanelLayoutClasses } from "./popover";
import { fieldClassesByState, fieldLabelClasses, type FieldVariant } from "./field";
import { listBoxClasses, listBoxOptionActiveClasses, listBoxPanelRowClasses, listBoxViewportClasses, listBoxVirtualRowClasses } from "./listbox";

const inputLayoutClasses =
  "min-w-0 grow basis-0 self-stretch border-0 bg-transparent px-3 py-0 outline-none " +
  "font-field text-sm data-[trailing=true]:pr-9";

const inputClasses = /* @__PURE__ */ cn(
  inputLayoutClasses,
  "placeholder:text-inherit",
);

const inputDisabledClasses = /* @__PURE__ */ cn(
  inputLayoutClasses,
  "pointer-events-none placeholder:text-inherit",
);

const leadingClasses = "inline-flex w-control shrink-0 self-stretch items-center justify-center";

const trailingClasses =
  "pointer-events-none absolute inset-y-0 right-0 inline-flex w-control items-center justify-center";

const viewportInPanel = /* @__PURE__ */ cn(listBoxViewportClasses, "max-h-64 border-0");

const panelRowClasses = listBoxPanelRowClasses;

const rootClassesByState = (disabled: boolean | undefined, variant: FieldVariant = "default") =>
  /* @__PURE__ */ cn(fieldClassesByState(disabled, "focus-within", variant), "relative");
const inputClassesByState = (disabled: boolean | undefined) =>
  disabled ? inputDisabledClasses : inputClasses;

export function Combobox({
  className,
  classNames,
  disabled,
  variant = "default",
  virtual,
  rowHeight,
  ...props
}: ComboboxProps & { variant?: FieldVariant }) {
  // 虚拟模式行高用固定值类（豁免密度），非虚拟走 py-snug 内容驱动
  const itemClasses = virtual
    ? /* @__PURE__ */ cn(listBoxVirtualRowClasses, listBoxOptionActiveClasses)
    : panelRowClasses;
  return (
    <ComboboxHeadless
      {...props}
      virtual={virtual}
      rowHeight={rowHeight}
      disabled={disabled}
      className={/* @__PURE__ */ cn(rootClassesByState(disabled, variant), className)}
      classNames={{
        leading: /* @__PURE__ */ cn(leadingClasses, classNames?.leading),
        input: /* @__PURE__ */ cn(inputClassesByState(disabled), classNames?.input),
        trailing: /* @__PURE__ */ cn(trailingClasses, classNames?.trailing),
        label: /* @__PURE__ */ cn(fieldLabelClasses(disabled, undefined, variant), disabled && "text-disabled-fg", classNames?.label),
        panel: /* @__PURE__ */ cn(comboboxFieldClasses.content, classNames?.panel),
        item: /* @__PURE__ */ cn(itemClasses, classNames?.item ?? classNames?.list?.item),
        list: mergeSlots({ ...listBoxClasses, item: panelRowClasses, viewport: viewportInPanel }, classNames?.list),
      }}
    />
  );
}


const comboboxFieldRootClasses = "group relative w-full min-w-0 max-w-[20rem] text-foreground";

const comboboxFieldInputClassesByState = (
  disabled: boolean | undefined,
  variant: FieldVariant = "default",
) =>
  /* @__PURE__ */ cn(
    "w-full min-h-field px-control-x py-2 leading-5 font-field outline-none",
    "rounded-md border-frame border-border bg-background shadow-base",
    "data-[trailing=true]:pr-9",
    disabled
      ? "cursor-not-allowed bg-disabled text-disabled-fg placeholder:text-disabled-fg"
      : "field-invalid cursor-pointer placeholder:text-foreground focus-visible:focus-ring aria-invalid:text-destructive-independent",
    variant === "flat" && "rounded-none border-0 bg-transparent shadow-none",
  );

const comboboxFieldInputClasses = /* @__PURE__ */ comboboxFieldInputClassesByState(false);

const comboboxFieldTrailingClasses = "pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 ";

const comboboxFieldContentClasses = /* @__PURE__ */ cn(
  "w-fit min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))]",
  popoverPanelLayoutClasses,
);

export const comboboxFieldClasses = {
  root: comboboxFieldRootClasses,
  input: comboboxFieldInputClasses,
  trailing: comboboxFieldTrailingClasses,
  label: /* @__PURE__ */ fieldLabelClasses(),
  content: comboboxFieldContentClasses,
};

export function ComboboxField({
  className,
  classNames,
  disabled,
  variant = "default",
  ...props
}: ComboboxFieldProps & { variant?: FieldVariant }) {
  return (
    <ComboboxFieldHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(comboboxFieldRootClasses, className)}
      classNames={mergeSlots(
        {
          input: comboboxFieldInputClassesByState(disabled, variant),
          trailing: comboboxFieldTrailingClasses,
          popover: comboboxFieldContentClasses,
          label: fieldLabelClasses(disabled, undefined, variant),
        },
        classNames,
      )}
    />
  );
}
