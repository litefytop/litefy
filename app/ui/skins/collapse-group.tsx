import { CollapseGroup as CollapseGroupHeadless } from "../components/collapse-group";
import type { CollapseGroupProps } from "../components/collapse-group";
import { cn, mergeSlots } from "../utils/cn";
import {
  collapseBorderlessRootClasses,
  collapseDisabledItemClasses,
  collapseFrameClasses,
  collapseItemClasses,
  collapsePartClasses,
  collapseRootClasses,
} from "./collapse";
import type { CollapseVariant } from "./collapse";

/* 条目外框（bordered 档）：cn 不可嵌套，拍平成两个常量供条目分支直取 */
const itemFrameClasses = /* @__PURE__ */ cn(collapseFrameClasses, collapseItemClasses);
const itemFrameDisabledClasses = /* @__PURE__ */ cn(collapseFrameClasses, collapseItemClasses, collapseDisabledItemClasses);

export function CollapseGroup({
  variant = "bordered",
  direction,
  className,
  items,
  common,
  disabled,
  ...props
}: CollapseGroupProps & { variant?: CollapseVariant }) {
  const borderless = variant === "borderless";
  const direction$ = direction ?? "down";
  return (
    <CollapseGroupHeadless
      {...props}
      direction={direction$}
      disabled={disabled}
      className={/* @__PURE__ */ cn(borderless ? collapseBorderlessRootClasses : collapseRootClasses, className)}
      items={items.map((item) => {
        const itemDisabled = Boolean(disabled || item.disabled);
        const overrides = mergeSlots(common?.classNames ?? {}, item.classNames);
        return {
          ...item,
          disabled: itemDisabled,
          className: /* @__PURE__ */ cn(
            borderless ? undefined : itemDisabled ? itemFrameDisabledClasses : itemFrameClasses,
            common?.className,
            item.className,
          ),
          classNames: mergeSlots(collapsePartClasses(item.direction ?? direction$, borderless), overrides),
          styles: { ...common?.styles, ...item.styles },
          icon: item.icon ?? common?.icon,
        };
      })}
    />
  );
}
