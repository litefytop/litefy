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
            borderless
              ? undefined
              : /* @__PURE__ */ cn(collapseFrameClasses, collapseItemClasses, itemDisabled ? collapseDisabledItemClasses : undefined),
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
