import { Combobox as ComboboxHeadless } from "../components/combobox";
import type { ComboboxProps } from "../components/combobox";
import { cn, mergeSlots } from "../utils/cn";
import { pickerClasses } from "./picker";
import { fieldClasses, fieldDisabledClasses } from "./field";
import { listBoxClasses, listBoxOptionActiveClasses, listBoxRowClasses, listBoxViewportClasses } from "./listbox";
import { hintFooterClasses, hintKeyClasses, hintRowClasses } from "./hint";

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

/* 面板行（用户定 2026-12-11）：行底版 + 高亮单源车道——独立列表那条品牌字配方
   （listBoxClasses.item）会把 data-highlighted 的底清成透明，面板里键盘移动只剩字色变化，
   看着像"没有高亮"；指针由骨架写同一 highlightIndex，这里不再写 hover: 半边。 */
const panelRowClasses = /* @__PURE__ */ cn(listBoxRowClasses, listBoxOptionActiveClasses);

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
