import { NativeSelect as NativeSelectHeadless } from "../components/native-select";
import type { NativeSelectProps } from "../components/native-select";
import { cn, mergeSlots } from "../utils/cn";
import { fieldFloatingLabelClasses } from "./field";
import { selectSkinProps, type SelectSize } from "./select";

export type { NativeSelectProps } from "../components/native-select";
export type NativeSelectSize = SelectSize;

/* 原生 select 元素本体：appearance-none 去 UA 箭头（覆层 chevron 接管），pe 补偿同 Select 触发钮 */
const selectElementClasses =
  "h-control w-full min-w-0 appearance-none border-0 bg-transparent ps-3 pe-[var(--height-field)] text-left " +
  "font-field text-sm leading-5 outline-none cursor-pointer";
const selectElementCompactClasses = /* @__PURE__ */ cn(selectElementClasses, "h-7 ps-2 pe-7");

export function NativeSelect({ className, classNames, label, disabled, size, ...props }: NativeSelectProps & { size?: NativeSelectSize }) {
  const compact = size === "compact";
  const base = selectSkinProps({ disabled, size });
  return (
    <NativeSelectHeadless
      {...props}
      disabled={disabled}
      label={label ?? undefined}
      className={/* @__PURE__ */ cn(
        compact ? selectElementCompactClasses : selectElementClasses,
        disabled && "cursor-not-allowed",
        className,
      )}
      classNames={mergeSlots(
        {
          field: base.classNames.field,
          label: /* @__PURE__ */ cn(
            "block select-none text-sm control-label",
            fieldFloatingLabelClasses,
            compact && "translate-y-1",
            disabled && "text-disabled-foreground",
          ),
          suffix: base.classNames.suffix,
          chevron: base.classNames.chevron,
        },
        classNames,
      )}
    />
  );
}
