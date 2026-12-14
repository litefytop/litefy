import { Select as SelectHeadless } from "../components/select";
import type { SelectClassNames, SelectProps } from "../components/select";
import { cn, mergeSlots } from "../utils/cn";
import {
  compactHeightClasses,
  fieldChromeClasses,
  fieldClassesByState,
  fieldFloatingLabelClasses,
  fieldSuffixOverlayClasses,
  fieldSuffixOverlayCompactClasses,
} from "./field";
import { listBoxOptionActiveClasses } from "./listbox";

export type { SelectProps } from "../components/select";
export type SelectSize = "regular" | "compact";

/* 键帽配色与提示行本皮肤自答（壳槽归 field、提示串归消费方，用户定 2026-12-14） */
const hintFooterClasses = /* @__PURE__ */ cn(
  "flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
);
const hintRowClasses = "flex items-center gap-x-2 text-xs text-foreground";
const hintKeyClasses = "kbd bg-muted text-muted-foreground";

/* 壳体三槽就地组装：键盘环车道（skins/field.md 第 2 条）+ compact 着装 + 展开态描边转 primary */
const chevronClasses =
  "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180 data-[open=true]:text-primary";
const shellFieldClasses = (disabled: boolean | undefined, compact: boolean) =>
  /* @__PURE__ */ cn(
    fieldClassesByState(disabled, "keyboard"),
    compact && /* @__PURE__ */ cn(compactHeightClasses, "rounded-none border-hair bg-background shadow-frame"),
    disabled ? undefined : "cursor-pointer has-[[data-open]]:border-primary",
  );

/* 触发钮横贯整壳，右端 pe 补偿让值文字止步于箭头覆层盒（combobox 同款穿透机制） */
const triggerLayoutClasses =
  "flex h-control w-full min-w-0 items-center border-0 bg-transparent text-left " +
  "font-field text-sm leading-5 outline-none";
const triggerClasses = /* @__PURE__ */ cn(triggerLayoutClasses, "ps-3 pe-[var(--height-field)]");
const triggerCompactClasses = /* @__PURE__ */ cn(triggerLayoutClasses, "ps-2 pe-7");

const valueClasses = "min-w-0 flex-1 truncate";
const floatValueClasses = /* @__PURE__ */ cn(
  valueClasses,
  "data-empty:opacity-0",
);

/* 面板下限走固定档 min-w-40（10rem，matchMinWidth 运行时机制已撤）：消费方经 classNames.panel
   的 min-w-* 或 styles.panel 的 minWidth 整体接管；精确同宽（matchWidth）的常规档不受影响 */
const panelClasses =
  "w-full min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] max-h-64 overflow-y-auto rounded-md " +
  "border-frame border-border bg-popover text-popover-foreground shadow-elevated p-[calc(var(--radius-md)/2)]";

const labelClasses = "flex h-control items-center px-3 control-text text-foreground";
const emptyClasses = "px-3 py-2 text-sm leading-5 text-foreground";
const optionBaseClasses = "flex h-control cursor-pointer select-none items-center px-3 text-sm leading-5";
const optionClasses = /* @__PURE__ */ cn(
  optionBaseClasses,
  listBoxOptionActiveClasses,
  "data-[selected=true]:font-strong",
);

/* 无圆角即免圆角补偿内边距，p-1 直接贴；去宽度锁：min-w-40 固定下限、随内容自适应 */
const panelCompactClasses = /* @__PURE__ */ cn(panelClasses, "w-auto min-w-40 rounded-none p-1");
const optionCompactClasses = /* @__PURE__ */ cn(optionClasses, "h-7");
const labelCompactClasses = /* @__PURE__ */ cn(labelClasses, "h-7");
/* 紧凑档静置标签落在 28px 行的值线上，浮起豁口不变 */
const floatingLabelCompactClasses = "translate-y-1";

const defaultSlots = {
  trigger: triggerClasses,
  value: valueClasses,
  chevron: chevronClasses,
  panel: panelClasses,
  label: labelClasses,
  option: optionClasses,
  empty: emptyClasses,
  footer: hintFooterClasses,
  hint: hintRowClasses,
  hintKey: hintKeyClasses,
};

export const selectClasses = defaultSlots;

function selectSlots(disabled: boolean | undefined, compact: boolean, classNames?: SelectClassNames, className?: string) {
  return mergeSlots(
    {
      ...defaultSlots,
      value: valueClasses,
      field: shellFieldClasses(disabled, compact),
      suffix: compact ? fieldSuffixOverlayCompactClasses : fieldSuffixOverlayClasses,
      panel: compact ? panelCompactClasses : panelClasses,
      option: compact ? optionCompactClasses : optionClasses,
      label: compact ? labelCompactClasses : labelClasses,
    },
    // className 与 Input 语义对齐（用户定 2026-12-14）：落在壳体 field 槽，排在 classNames.field 之后
    { ...classNames, field: /* @__PURE__ */ cn(classNames?.field, className) },
  );
}

/* 控制槽整注入形态：className = 触发钮串、classNames = 全槽，宿主（如 data-table 数字条件行）直递给骨架 Select */
export function selectSkinProps({
  disabled,
  size,
  className,
  classNames,
}: {
  disabled?: boolean;
  size?: SelectSize;
  className?: string;
  classNames?: SelectClassNames;
} = {}) {
  const compact = size === "compact";
  return {
    className: /* @__PURE__ */ cn(
      compact ? triggerCompactClasses : triggerClasses,
      disabled && "cursor-not-allowed",
      className,
    ),
    classNames: selectSlots(disabled, compact, classNames),
  };
}

export function Select({ className, classNames, label, disabled, fieldClassNames, size, ...props }: SelectProps & { size?: SelectSize }) {
  const hasLabel = label !== null && label !== undefined;
  const compact = size === "compact";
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
                compact && floatingLabelCompactClasses,
                disabled && "text-disabled-foreground",
              ),
            }
          : fieldChromeClasses,
        fieldClassNames,
      )}
      disabled={disabled}
      label={label ?? undefined}
      className={/* @__PURE__ */ cn(
        compact ? triggerCompactClasses : triggerClasses,
        disabled && "cursor-not-allowed",
      )}
      classNames={mergeSlots(
        {
          ...selectSlots(disabled, compact, classNames, className),
          value: hasLabel ? floatValueClasses : valueClasses,
        },
      )}
    />
  );
}
