import { Combobox as ComboboxHeadless, ComboboxField as ComboboxFieldHeadless } from "../components/combobox";
import type { ComboboxProps, ComboboxFieldProps } from "../components/combobox";
import { cn, mergeSlots } from "../utils/cn";
import { popoverPanelLayoutClasses } from "./popover";
import { fieldClasses, fieldDisabledClasses, fieldLabelClasses } from "./field";
import { listBoxClasses, listBoxPanelRowClasses, listBoxViewportClasses } from "./listbox";

const hintFooterClasses = /* @__PURE__ */ cn(
  "flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
);
const hintRowClasses = "flex items-center gap-x-2 text-xs text-foreground";
const hintKeyClasses = "kbd bg-muted text-muted-fg";

const rootLayoutClasses = "relative";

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

const labelClasses = /* @__PURE__ */ fieldLabelClasses();

const leadingClasses = "inline-flex w-control shrink-0 self-stretch items-center justify-center";

const trailingClasses =
  "pointer-events-none absolute inset-y-0 right-0 inline-flex w-control items-center justify-center";

const viewportInPanel = /* @__PURE__ */ cn(listBoxViewportClasses, "max-h-64 border-0");

const panelRowClasses = listBoxPanelRowClasses;

const rootClasses = /* @__PURE__ */ cn(fieldClasses, rootLayoutClasses);
const rootDisabledClasses = /* @__PURE__ */ cn(fieldDisabledClasses, rootLayoutClasses);
const rootClassesByState = (disabled: boolean | undefined) =>
  disabled ? rootDisabledClasses : rootClasses;
const inputClassesByState = (disabled: boolean | undefined) =>
  disabled ? inputDisabledClasses : inputClasses;

export function Combobox({ className, classNames, disabled, ...props }: ComboboxProps) {
  return (
    <ComboboxHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(rootClassesByState(disabled), className)}
      classNames={{
        leading: /* @__PURE__ */ cn(leadingClasses, classNames?.leading),
        input: /* @__PURE__ */ cn(inputClassesByState(disabled), classNames?.input),
        trailing: /* @__PURE__ */ cn(trailingClasses, classNames?.trailing),
        label: /* @__PURE__ */ cn(labelClasses, disabled && "text-disabled-fg", classNames?.label),
        panel: /* @__PURE__ */ cn(comboboxFieldClasses.content, classNames?.panel),
        item: /* @__PURE__ */ cn(panelRowClasses, classNames?.item ?? classNames?.list?.item),
        list: mergeSlots({ ...listBoxClasses, item: panelRowClasses, viewport: viewportInPanel }, classNames?.list),
        footer: hintFooterClasses,
        hint: hintRowClasses,
        hintKey: hintKeyClasses,
      }}
    />
  );
}


const comboboxFieldRootClasses = "group relative w-full min-w-0 max-w-[20rem] text-foreground";

const comboboxFieldInputBaseClasses = "w-full min-h-field px-control-x py-2 leading-5 font-field outline-none";
const comboboxFieldInputFaceClasses = "rounded-md border-frame border-border bg-background shadow-base";
const comboboxFieldInputTrailingClasses = "data-[trailing=true]:pr-9";

const comboboxFieldInputClasses = /* @__PURE__ */ cn(
  comboboxFieldInputBaseClasses,
  comboboxFieldInputFaceClasses,
  comboboxFieldInputTrailingClasses,
  "field-invalid cursor-pointer placeholder:text-foreground focus-visible:focus-ring aria-invalid:text-destructive-independent",
);

const comboboxFieldInputDisabledClasses = /* @__PURE__ */ cn(
  comboboxFieldInputBaseClasses,
  comboboxFieldInputFaceClasses,
  comboboxFieldInputTrailingClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg placeholder:text-disabled-fg",
);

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

export function ComboboxField({ className, classNames, disabled, ...props }: ComboboxFieldProps) {
  return (
    <ComboboxFieldHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(comboboxFieldRootClasses, className)}
      classNames={mergeSlots(
        {
          input: disabled ? comboboxFieldInputDisabledClasses : comboboxFieldInputClasses,
          trailing: comboboxFieldTrailingClasses,
          popover: comboboxFieldContentClasses,
          label: fieldLabelClasses(disabled),
        },
        classNames,
      )}
    />
  );
}
