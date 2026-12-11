import { NativeSelect as NativeSelectHeadless } from "../components/native-select";
import type { NativeSelectProps } from "../components/native-select";
import { cn, mergeSlots } from "../utils/cn";
import { fieldFloatingLabelClasses } from "./field";
import { selectShellSlots, type SelectSize } from "./select-shell";
import { hintFloatClasses, hintKeyClasses, hintRowClasses } from "./hint";

export type { NativeSelectProps } from "../components/native-select";
export type NativeSelectSize = SelectSize;

/* 原生 select 元素本体：appearance-none 去 UA 箭头（覆层 chevron 接管），pe 补偿同 Select 触发钮；
   peer 供浮动键盘提示的 peer-focus-visible 显形（skins/hint.md 浮动车道） */
const selectElementClasses =
  "h-control w-full min-w-0 appearance-none peer border-0 bg-transparent ps-3 pe-[var(--height-field)] text-left " +
  "font-field text-sm leading-5 outline-none cursor-pointer";
const selectElementCompactClasses = /* @__PURE__ */ cn(selectElementClasses, "h-7 ps-2 pe-7");

export function NativeSelect({ className, classNames, label, disabled, size, ...props }: NativeSelectProps & { size?: NativeSelectSize }) {
  const compact = size === "compact";
  /* 只取壳体三槽（field / suffix / chevron）——原生 select 没有面板与选项行，
     取 selectSkinProps 会整包拉入 Select 与浮层定位（蓝图 skins/native-select.md 第 1 条）。 */
  const shell = selectShellSlots({ disabled, size });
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
          field: shell.field,
          label: /* @__PURE__ */ cn(
            "block select-none text-sm control-label",
            fieldFloatingLabelClasses,
            compact && "translate-y-1",
            disabled && "text-disabled-foreground",
          ),
          suffix: shell.suffix,
          chevron: shell.chevron,
          hint: /* @__PURE__ */ cn(hintRowClasses, hintFloatClasses),
          hintKey: hintKeyClasses,
        },
        classNames,
      )}
    />
  );
}
