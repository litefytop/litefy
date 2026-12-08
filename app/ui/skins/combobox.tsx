import { Combobox as ComboboxHeadless } from "../components/combobox";
import type { ComboboxProps } from "../components/combobox";
import { cn, mergeSlots } from "../utils/cn";
import { pickerClasses } from "./picker";
import { fieldFrameClasses, fieldGroupClasses, fieldGroupDisabledClasses } from "./input";
import { listBoxClasses, listBoxViewportClasses } from "./listbox";

const rootLayoutClasses = "relative";

const inputLayoutClasses =
  "min-w-0 grow basis-0 self-stretch border-0 bg-transparent p-0 outline-none " +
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

const rootClasses = /* @__PURE__ */ cn(fieldGroupClasses, fieldFrameClasses, rootLayoutClasses);
const rootDisabledClasses = /* @__PURE__ */ cn(fieldGroupDisabledClasses, fieldFrameClasses, rootLayoutClasses);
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
        panel: /* @__PURE__ */ cn(pickerClasses.content, classNames?.panel),
        item: /* @__PURE__ */ cn(listBoxClasses.item, classNames?.item ?? classNames?.list?.item),
        list: mergeSlots({ ...listBoxClasses, viewport: viewportInPanel }, classNames?.list),
      }}
    />
  );
}
