import { Combobox as ComboboxHeadless, Picker as PickerHeadless } from "../components/combobox";
import type { ComboboxProps, PickerProps } from "../components/combobox";
import { cn, mergeSlots } from "../utils/cn";
import { popoverPanelLayoutClasses } from "./popover";
import { fieldClasses, fieldDisabledClasses, fieldFloatingLabelClasses } from "./field";
import { listBoxClasses, listBoxPanelRowClasses, listBoxViewportClasses } from "./listbox";

/* 键帽配色与提示行本皮肤自答（提示串归消费方，用户定 2026-12-14） */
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

const labelClasses = /* @__PURE__ */ cn("block select-none text-sm control-label", fieldFloatingLabelClasses);

const leadingClasses = "inline-flex w-control shrink-0 self-stretch items-center justify-center";

const trailingClasses =
  "pointer-events-none absolute inset-y-0 right-0 inline-flex w-control items-center justify-center";

const viewportInPanel = /* @__PURE__ */ cn(listBoxViewportClasses, "max-h-64 border-0");

/* 面板行（用户定 2026-12-12：车道收口）：直接取共享的面板行串（行底版 + 高亮单源），
   不再自拼，也不再有误吃独立列表品牌字配方、键盘高亮只剩字色变化的问题；
   指针由 ListBox 骨架接管同一 highlightIndex，这里不写 hover: 半边。 */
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
        panel: /* @__PURE__ */ cn(pickerClasses.content, classNames?.panel),
        item: /* @__PURE__ */ cn(panelRowClasses, classNames?.item ?? classNames?.list?.item),
        list: mergeSlots({ ...listBoxClasses, item: panelRowClasses, viewport: viewportInPanel }, classNames?.list),
        footer: hintFooterClasses,
        hint: hintRowClasses,
        hintKey: hintKeyClasses,
      }}
    />
  );
}

/* Picker 皮肤（用户定 2026-12-15：并入 combobox，picker 没有独立文档页） */

const pickerRootClasses = "group relative w-full min-w-0 max-w-[20rem] text-foreground";

const pickerInputBaseClasses = "w-full min-h-field px-control-x py-2 leading-5 font-field outline-none";
const pickerInputFaceClasses = "rounded-md border-frame border-border shadow-base";
const pickerInputTrailingClasses = "data-[trailing=true]:pr-9";

const pickerInputClasses = /* @__PURE__ */ cn(
  pickerInputBaseClasses,
  pickerInputFaceClasses,
  pickerInputTrailingClasses,
  "field-invalid cursor-pointer placeholder:text-foreground focus-visible:focus-ring aria-invalid:text-destructive-independent",
);

const pickerInputDisabledClasses = /* @__PURE__ */ cn(
  pickerInputBaseClasses,
  pickerInputFaceClasses,
  pickerInputTrailingClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg placeholder:text-disabled-fg",
);

const pickerTrailingClasses = "pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 ";

const pickerContentClasses = /* @__PURE__ */ cn(
  "w-fit min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))]",
  popoverPanelLayoutClasses,
);

export const pickerClasses = {
  root: pickerRootClasses,
  input: pickerInputClasses,
  trailing: pickerTrailingClasses,
  label: /* @__PURE__ */ cn("block select-none text-sm control-label", fieldFloatingLabelClasses),
  content: pickerContentClasses,
};

export function Picker({ className, classNames, disabled, ...props }: PickerProps) {
  return (
    <PickerHeadless
      {...props}
      disabled={disabled}
      className={/* @__PURE__ */ cn(pickerRootClasses, className)}
      classNames={mergeSlots(
        {
          input: disabled ? pickerInputDisabledClasses : pickerInputClasses,
          trailing: pickerTrailingClasses,
          popover: pickerContentClasses,
        },
        classNames,
      )}
    />
  );
}
