import { Select as SelectHeadless } from "../components/select";
import type { SelectClassNames, SelectProps } from "../components/select";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./field";
import {
  selectChevronClasses,
  selectShellSlots,
  type SelectSize,
} from "./select-shell";
import { listBoxOptionActiveClasses } from "./listbox";
import { hintFooterClasses, hintKeyClasses, hintRowClasses } from "./hint";

export type { SelectProps } from "../components/select";
export type { SelectSize } from "./select-shell";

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

/* 无圆角即免圆角补偿内边距，p-1 直接贴；去宽度锁改 matchMinWidth——不小于触发器、随内容自适应 */
const panelCompactClasses = /* @__PURE__ */ cn(panelClasses, "w-auto rounded-none p-1");
const optionCompactClasses = /* @__PURE__ */ cn(optionClasses, "h-7");
const labelCompactClasses = /* @__PURE__ */ cn(labelClasses, "h-7");
/* 紧凑档静置标签落在 28px 行的值线上，浮起豁口不变 */
const floatingLabelCompactClasses = "translate-y-1";

const defaultSlots = {
  trigger: triggerClasses,
  value: valueClasses,
  chevron: selectChevronClasses,
  panel: panelClasses,
  label: labelClasses,
  option: optionClasses,
  empty: emptyClasses,
  footer: hintFooterClasses,
  hint: hintRowClasses,
  hintKey: hintKeyClasses,
};

export const selectClasses = defaultSlots;

function selectSlots(disabled: boolean | undefined, compact: boolean, classNames?: SelectClassNames) {
  const shell = selectShellSlots({ disabled, size: compact ? "compact" : "regular" });
  return mergeSlots(
    {
      ...defaultSlots,
      value: valueClasses,
      field: shell.field,
      suffix: shell.suffix,
      panel: compact ? panelCompactClasses : panelClasses,
      option: compact ? optionCompactClasses : optionClasses,
      label: compact ? labelCompactClasses : labelClasses,
    },
    classNames,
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
      matchMinWidth={compact}
      label={label ?? undefined}
      className={/* @__PURE__ */ cn(
        compact ? triggerCompactClasses : triggerClasses,
        disabled && "cursor-not-allowed",
        className,
      )}
      classNames={mergeSlots(
        {
          ...selectSlots(disabled, compact),
          value: hasLabel ? floatValueClasses : valueClasses,
        },
        classNames,
      )}
    />
  );
}
