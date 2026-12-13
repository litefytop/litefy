import { Select as SelectHeadless } from "../components/select";
import type { SelectClassNames, SelectProps } from "../components/select";
import { buttonCompactVariants, buttonVariants } from "./button";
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

/* 按钮触发的外形（用户定 2026-12-13）：值常驻触发钮、面板随内容变宽，供顶栏 / 侧栏的切换器。
   骨架、面板宽度策略、选项行与键盘全复用 Select——只换触发件与面板对齐，不新开骨架 */
const bareFieldClasses = "relative inline-flex min-w-0 items-center";
const bareValueClasses = "max-w-[10rem] truncate";
/* 箭头仍走 Field 后缀覆层：穿透到触发钮，右侧 pe-7 让位（与字段形态同一套穿透机制） */
const bareSuffixClasses = "pointer-events-none absolute inset-y-0 end-2 inline-flex items-center";
const bareChevronClasses =
  "size-3.5 shrink-0 text-muted-foreground transition-transform duration-sm data-[open=true]:rotate-180";
const bareTriggerClasses = /* @__PURE__ */ cn(buttonVariants.text, "ps-2 pe-7 hover:no-underline");
const bareTriggerCompactClasses = /* @__PURE__ */ cn(buttonCompactVariants.text, "ps-2 pe-7 hover:no-underline");
const bareTriggerDisabledClasses = /* @__PURE__ */ cn(buttonVariants.disabledText, "ps-2 pe-7");
const bareTriggerDisabledCompactClasses = /* @__PURE__ */ cn(buttonCompactVariants.disabledText, "ps-2 pe-7");
const barePanelClasses = /* @__PURE__ */ cn(panelClasses, "w-auto");

export type DropdownSelectProps = Omit<
  SelectProps,
  "label" | "description" | "validate" | "validateTrigger" | "fieldClassNames"
> & { size?: SelectSize };

export function DropdownSelect({ className, classNames, disabled, size, align = "end", ...props }: DropdownSelectProps) {
  const compact = size === "compact";
  const face = disabled
    ? compact
      ? bareTriggerDisabledCompactClasses
      : bareTriggerDisabledClasses
    : compact
      ? bareTriggerCompactClasses
      : bareTriggerClasses;
  return (
    <SelectHeadless
      {...props}
      disabled={disabled}
      align={align}
      matchMinWidth
      className={/* @__PURE__ */ cn(face, className)}
      classNames={mergeSlots(
        {
          field: bareFieldClasses,
          value: bareValueClasses,
          suffix: bareSuffixClasses,
          chevron: bareChevronClasses,
          panel: compact ? panelCompactClasses : barePanelClasses,
          label: compact ? labelCompactClasses : labelClasses,
          option: compact ? optionCompactClasses : optionClasses,
          empty: emptyClasses,
          footer: hintFooterClasses,
          hint: hintRowClasses,
          hintKey: hintKeyClasses,
        },
        classNames,
      )}
    />
  );
}
