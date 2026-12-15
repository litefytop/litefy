import { Select as SelectHeadless } from "../components/select";
import type { SelectProps } from "../components/select";
import { buttonVariants } from "./button";
import { cn, mergeSlots } from "../utils/cn";
import { selectClasses } from "./select";

/* 按钮触发的外形（用户定 2026-12-13）：值常驻触发钮、面板随内容变宽，供顶栏 / 侧栏切换器。
   骨架、面板宽度策略、选项行与键盘全复用 Select，浮层槽从 ./select 单向取；独立成文件，
   不把 button 带进 Select 的按需闭包（蓝图 skins/dropdown-select.md 第 1 条） */
/* 提示锚点落在壳右上角零位（Select 键盘提示 tooltip，用户定 2026-12-14），锚点定位以本壳为参照 */
const fieldClasses = "relative inline-flex min-w-0 items-center";
const valueClasses = "min-w-0 truncate";
/* 不渲染后缀箭头：按钮本身就是可点信号（hover 下划线），右侧不做任何预留（用户定 2026-12-13） */
const triggerLayoutClasses = "min-w-0 flex-1 justify-start ps-2 pe-2";
const triggerClasses = /* @__PURE__ */ cn(buttonVariants.text, triggerLayoutClasses, "hover:no-underline");
const triggerDisabledClasses = /* @__PURE__ */ cn(buttonVariants.disabledText, triggerLayoutClasses);
/* 面板不锁触发器宽度（matchMinWidth 机制已撤）：去掉 w-full 换 w-auto，min-w-40 固定下限、随内容自适应 */
const panelClasses = /* @__PURE__ */ cn(selectClasses.panel, "w-auto min-w-40");

export type DropdownSelectProps = Omit<
  SelectProps,
  "label" | "description" | "validate" | "validateTrigger" | "fieldClassNames" | "chevronNode"
>;

export function DropdownSelect({ className, classNames, disabled, align = "end", ...props }: DropdownSelectProps) {
  const face = disabled ? triggerDisabledClasses : triggerClasses;
  return (
    <SelectHeadless
      {...props}
      disabled={disabled}
      align={align}
      chevronNode={false}
      className={face}
      classNames={mergeSlots(
        {
          field: /* @__PURE__ */ cn(fieldClasses, className),
          value: valueClasses,
          panel: panelClasses,
          label: selectClasses.label,
          option: selectClasses.option,
          empty: selectClasses.empty,
          hint: selectClasses.hint,
          hintKey: selectClasses.hintKey,
        },
        classNames,
      )}
    />
  );
}
