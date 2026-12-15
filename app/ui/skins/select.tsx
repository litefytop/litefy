import { Select as SelectHeadless } from "../components/select";
import type { SelectClassNames, SelectProps } from "../components/select";
import { cn, mergeSlots } from "../utils/cn";
import {
  fieldChromeClasses,
  fieldClassesByState,
  fieldFloatingLabelClasses,
  fieldSuffixOverlayClasses,
} from "./field";
import { listBoxOptionActiveClasses } from "./listbox";

export type { SelectProps } from "../components/select";

/* 键帽配色与 tooltip 浮泡串本皮肤自答（提示串归消费方，用户定 2026-12-14；显形由骨架接线，元素不挂 peer） */
const hintKeyClasses = "kbd bg-muted text-muted-fg";
const hintTooltipClasses = /* @__PURE__ */ cn(
  "pointer-events-none m-0 border-0 bg-transparent p-0",
  "items-center gap-x-2 text-xs text-foreground",
  "hidden pointer-fine:min-sm:[&:popover-open]:flex",
);

/* 壳体三槽就地组装：键盘环车道（skins/field.md 第 2 条）+ 展开态描边转 primary */
const chevronClasses =
  "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180 data-[open=true]:text-primary-independent";
const shellFieldClasses = (disabled: boolean | undefined) =>
  /* @__PURE__ */ cn(
    fieldClassesByState(disabled, "keyboard"),
    disabled ? undefined : "cursor-pointer has-[[data-open]]:border-primary",
  );

/* 触发钮横贯整壳，右端 pe 补偿让值文字止步于箭头覆层盒（combobox 同款穿透机制） */
const triggerClasses =
  "flex h-control w-full min-w-0 items-center border-0 bg-transparent text-left " +
  "font-field text-sm leading-5 outline-none ps-3 pe-[var(--height-field)]";

const valueClasses = "min-w-0 flex-1 truncate";
const floatValueClasses = /* @__PURE__ */ cn(
  valueClasses,
  "data-empty:opacity-0",
);

/* 面板下限走固定档 min-w-40（10rem，matchMinWidth 运行时机制已撤）：消费方经 classNames.panel
   的 min-w-* 或 styles.panel 的 minWidth 整体接管；精确同宽（matchWidth）的常规档不受影响 */
const panelClasses =
  "w-full min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] max-h-64 overflow-y-auto rounded-md " +
  "border-frame border-border bg-popover text-popover-fg shadow-elevated p-[calc(var(--radius-md)/2)]";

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
  label: labelClasses,
  option: optionClasses,
  empty: emptyClasses,
  hint: hintTooltipClasses,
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
    // className 与 Input 语义对齐（用户定 2026-12-14）：落在壳体 field 槽，排在 classNames.field 之后
    { ...classNames, field: /* @__PURE__ */ cn(classNames?.field, className) },
  );
}

/* 控制槽整注入形态：className = 触发钮串、classNames = 全槽，宿主（如 data-table 数字条件行）直递给骨架 Select */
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
        hasLabel
          ? {
              ...fieldChromeClasses,
              label: /* @__PURE__ */ cn(
                "block select-none text-sm control-label",
                fieldFloatingLabelClasses,
                disabled && "text-disabled-fg",
              ),
            }
          : fieldChromeClasses,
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
