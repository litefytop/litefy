import { NativeSelect as NativeSelectHeadless } from "../components/native-select";
import type { NativeSelectProps } from "../components/native-select";
import { cn, mergeSlots } from "../utils/cn";
import {
  compactHeightClasses,
  fieldClassesByState,
  fieldFloatingLabelClasses,
  fieldSuffixOverlayClasses,
  fieldSuffixOverlayCompactClasses,
} from "./field";

export type { NativeSelectProps } from "../components/native-select";
export type NativeSelectSize = "regular" | "compact";

/* 键帽配色与 tooltip 浮泡串本皮肤自答（提示串归消费方，用户定 2026-12-14）；
   提示显形由骨架的 tooltip 接线，元素本身不挂 peer */
const hintKeyClasses = "kbd bg-muted text-muted-foreground";
const hintTooltipClasses = /* @__PURE__ */ cn(
  "pointer-events-none m-0 border-0 bg-transparent p-0",
  "items-center gap-x-2 text-xs text-foreground",
  "hidden pointer-fine:min-sm:[&:popover-open]:flex",
);

/* 原生 select 元素本体：appearance-none 去 UA 箭头（覆层 chevron 接管），pe 补偿同 Select 触发钮 */
const selectElementClasses =
  "h-control w-full min-w-0 appearance-none border-0 bg-transparent ps-3 pe-[var(--height-field)] text-left " +
  "font-field text-sm leading-5 outline-none cursor-pointer";
const selectElementCompactClasses = /* @__PURE__ */ cn(selectElementClasses, "ps-2 pe-7");

/* 壳体三槽就地组装（skins/field.md 第 2 条键盘环车道）：无 data-open，不接展开态描边 */
const chevronClasses =
  "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180 data-[open=true]:text-primary";
const shellFieldClasses = (disabled: boolean | undefined, compact: boolean) =>
  /* @__PURE__ */ cn(
    fieldClassesByState(disabled, "keyboard"),
    compact && /* @__PURE__ */ cn(compactHeightClasses, "rounded-none border-hair bg-background shadow-frame"),
    disabled ? undefined : "cursor-pointer",
  );

export function NativeSelect({ className, classNames, label, disabled, size, ...props }: NativeSelectProps & { size?: NativeSelectSize }) {
  const compact = size === "compact";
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
          field: shellFieldClasses(disabled, compact),
          label: /* @__PURE__ */ cn(
            "block select-none text-sm control-label",
            fieldFloatingLabelClasses,
            compact && "translate-y-1",
            disabled && "text-disabled-foreground",
          ),
          suffix: compact ? fieldSuffixOverlayCompactClasses : fieldSuffixOverlayClasses,
          chevron: chevronClasses,
          hint: hintTooltipClasses,
          hintKey: hintKeyClasses,
        },
        classNames,
      )}
    />
  );
}
