import { Collapse as CollapseHeadless } from "../components/collapse";
import type { CollapseProps } from "../components/collapse";
import { cn, mergeSlots } from "../utils/cn";

export type CollapseVariant = "bordered" | "borderless";
export type CollapseDirection = "up" | "down";

/* 根框：bordered 带面层卡片框（圆角 + 描边 + 背景色 + 阴影）；borderless 仅保留纵向栈与 group 标记（供 group-open 选择器） */
export const collapseFrameClasses =
  "group flex w-full min-w-0 flex-col overflow-hidden rounded-md border-frame border-border";

export const collapseRootClasses = /* @__PURE__ */ cn(
  collapseFrameClasses,
  "bg-background text-foreground shadow-surface",
);

export const collapseRootDisabledClasses = /* @__PURE__ */ cn(
  collapseFrameClasses,
  "bg-disabled text-disabled-foreground shadow-surface",
);

export const collapseBorderlessRootClasses = "group flex w-full min-w-0 flex-col";

/* 条目并入外根（面板组用）：条目不带框与阴影，条目间下分隔 */
export const collapseItemClasses =
  "rounded-none border-0 not-last:border-b-hair not-last:border-border";

export const collapseDisabledItemClasses = "bg-disabled";

/* 触发行：两端对齐、文案左对齐，不做居中 */
const triggerBaseClasses =
  "flex min-h-control items-center justify-between gap-x-2 px-3 py-3 text-left " +
  "text-sm font-label leading-label tracking-label case-label";

const iconMotionClasses =
  "size-4 flex-none transition-transform ease-frame duration-md " +
  "group-data-[duration=sm]:duration-sm group-data-[duration=lg]:duration-lg";

const panelMotionClasses =
  "transition-[grid-template-rows] ease-frame duration-md " +
  "group-data-[duration=sm]:duration-sm group-data-[duration=lg]:duration-lg";

const bodyBaseClasses = "p-4 text-sm leading-body font-medium";

const iconClasses = (direction: CollapseDirection) =>
  direction === "up"
    ? /* @__PURE__ */ cn(iconMotionClasses, "rotate-180 data-[open=true]:rotate-0")
    : /* @__PURE__ */ cn(iconMotionClasses, "data-[open=true]:-rotate-180");

const bodyClasses = (direction: CollapseDirection, borderless: boolean) =>
  borderless
    ? bodyBaseClasses
    : direction === "up"
      ? /* @__PURE__ */ cn(bodyBaseClasses, "border-b-hair border-border")
      : /* @__PURE__ */ cn(bodyBaseClasses, "border-t-hair border-border");

export function collapsePartClasses(
  direction: CollapseDirection = "down",
  borderless = false,
): { trigger: string; icon: string; panel?: string; body: string } {
  return {
    trigger: /* @__PURE__ */ cn(
      triggerBaseClasses,
      "cursor-pointer aria-[expanded=false]:hover:bg-accent aria-[expanded=false]:hover:text-accent-foreground focus-visible:focus-ring",
    ),
    icon: iconClasses(direction),
    panel: panelMotionClasses,
    body: bodyClasses(direction, borderless),
  };
}

export function collapseDisabledPartClasses(
  direction: CollapseDirection = "down",
  borderless = false,
): { trigger: string; icon: string; panel?: string; body: string } {
  return {
    trigger: /* @__PURE__ */ cn(triggerBaseClasses, "cursor-not-allowed text-disabled-foreground"),
    icon: iconClasses(direction),
    panel: panelMotionClasses,
    body: /* @__PURE__ */ cn(bodyClasses(direction, borderless), "text-disabled-foreground"),
  };
}

export function Collapse({
  variant = "bordered",
  direction,
  className,
  classNames,
  disabled,
  ...props
}: CollapseProps & { variant?: CollapseVariant }) {
  const borderless = variant === "borderless";
  const direction$ = direction ?? "down";
  return (
    <CollapseHeadless
      {...props}
      direction={direction$}
      disabled={disabled}
      className={/* @__PURE__ */ cn(
        borderless ? collapseBorderlessRootClasses : disabled ? collapseRootDisabledClasses : collapseRootClasses,
        className,
      )}
      classNames={mergeSlots(
        disabled ? collapseDisabledPartClasses(direction$, borderless) : collapsePartClasses(direction$, borderless),
        classNames,
      )}
    />
  );
}
