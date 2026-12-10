import { Select as SelectHeadless } from "../components/select";
import type { SelectClassNames, SelectProps } from "../components/select";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldFloatingLabelClasses } from "./field";
import { fieldClassesByState } from "./field";
import { listBoxOptionHoverClasses } from "./listbox";

export type { SelectProps } from "../components/select";

export type SelectSize = "regular" | "compact";

/* 触发钮横贯整壳，右端 pe 补偿让值文字止步于箭头覆层盒（combobox 同款穿透机制） */
const triggerClasses =
  "flex h-control w-full min-w-0 items-center border-0 bg-transparent ps-3 pe-[var(--height-field)] text-left " +
  "font-field text-sm leading-5 outline-none";

const valueClasses = "min-w-0 flex-1 truncate";
const floatValueClasses = /* @__PURE__ */ cn(
  valueClasses,
  "data-empty:opacity-0",
);
const chevronClasses = "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180";

const panelClasses =
  "w-full min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] max-h-64 overflow-y-auto rounded-md " +
  "border-frame border-border bg-popover text-popover-foreground shadow-elevated p-[calc(var(--radius-md)/2)]";

/* 后缀盒：pointer-events-none 绝对覆层，点击穿透到触发钮（流内盒子是死区，图标点不开面板） */
const suffixClasses =
  "pointer-events-none absolute inset-y-0 end-0 inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] items-center justify-center overflow-hidden px-3";

const labelClasses = "flex h-control items-center px-3 control-text text-foreground";
const emptyClasses = "px-3 py-2 text-sm leading-5 text-foreground";
const optionBaseClasses = "flex h-control cursor-pointer select-none items-center px-3 text-sm leading-5";
const optionClasses = /* @__PURE__ */ cn(
  optionBaseClasses,
  listBoxOptionHoverClasses,
  "data-[selected=true]:font-strong",
);

const triggerCompactClasses = /* @__PURE__ */ cn(triggerClasses, "ps-2 pe-7");
/* 覆层盒不吃 --height-field 44 档，28px 壳由 inset-y-0 自撑 */
const suffixCompactClasses =
  "pointer-events-none absolute inset-y-0 end-0 inline-flex min-w-7 items-center justify-center overflow-hidden px-2";
/* 无圆角即免圆角补偿内边距，p-1 直接贴；去宽度锁改 matchMinWidth——不小于触发器、随内容自适应 */
const panelCompactClasses = /* @__PURE__ */ cn(panelClasses, "w-auto rounded-none p-1");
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
};

export const selectClasses = defaultSlots;

function selectSlots(disabled: boolean | undefined, compact: boolean, classNames?: SelectClassNames) {
  return mergeSlots(
    {
      ...defaultSlots,
      value: valueClasses,
      field: /* @__PURE__ */ cn(
        fieldClassesByState(disabled),
        // 紧凑档：28px 无圆角、border-hair + bg-background + shadow-frame（着装对齐 data-table panelInput，蓝图第 10 条）
        compact && "min-h-7 h-7 rounded-none border-hair bg-background shadow-frame",
        disabled ? undefined : "cursor-pointer",
      ),
      suffix: compact ? suffixCompactClasses : suffixClasses,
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
