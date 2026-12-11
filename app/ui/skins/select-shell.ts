import { cn } from "../utils/cn";
import { fieldClassesByState } from "./field";

/* 壳体三槽：Select 与 NativeSelect 共用。原生 select 无面板，只为外框/箭头覆层/箭头
   走这里，避免为三个槽整包拉入 select.tsx 与浮层定位（蓝图 skins/select-shell.md）。 */

export type SelectSize = "regular" | "compact";

/* 覆层盒不吃 --height-field 44 档，28px 壳由 inset-y-0 自撑 */
export const selectSuffixClasses =
  "pointer-events-none absolute inset-y-0 end-0 inline-flex min-h-[var(--height-field)] min-w-[var(--height-field)] items-center justify-center overflow-hidden px-3";
export const selectSuffixCompactClasses =
  "pointer-events-none absolute inset-y-0 end-0 inline-flex min-w-7 items-center justify-center overflow-hidden px-2";

export const selectChevronClasses =
  "size-4 shrink-0 transition-transform duration-sm data-[open=true]:rotate-180 data-[open=true]:text-primary";

export function selectShellSlots({
  disabled,
  size,
}: {
  disabled?: boolean;
  size?: SelectSize;
} = {}) {
  const compact = size === "compact";
  return {
    field: /* @__PURE__ */ cn(
      // 键盘环车道：只认键盘聚焦，鼠标点开不出环（律见 skins/field.md 第 2 条）
      fieldClassesByState(disabled, "keyboard"),
      // 紧凑档：28px 无圆角、border-hair + bg-background + shadow-frame（着装对齐 data-table panelInput）
      compact && "min-h-7 h-7 rounded-none border-hair bg-background shadow-frame",
      // 展开态：触发钮自带 data-open，壳体描边转 primary（NativeSelect 无此属性，恒不命中）
      disabled ? undefined : "cursor-pointer has-[[data-open]]:border-primary",
    ),
    suffix: compact ? selectSuffixCompactClasses : selectSuffixClasses,
    chevron: selectChevronClasses,
  };
}
