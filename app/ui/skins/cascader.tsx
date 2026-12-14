import { Cascader as CascaderHeadless } from "../components/cascader";
import type { CascaderProps } from "../components/cascader";
import { cn, mergeSlots } from "../utils/cn";
import { fieldChromeClasses, fieldClassesByState, fieldFloatingLabelClasses } from "./field";
import { listBoxClasses, listBoxViewportClasses } from "./listbox";
import { popoverClasses } from "./popover";

/* 键帽配色与提示行本皮肤自答（提示串归消费方，用户定 2026-12-14） */
const hintFooterClasses = /* @__PURE__ */ cn(
  "flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
);
const hintRowClasses = "flex items-center gap-x-2 text-xs text-foreground";
const hintKeyClasses = "kbd bg-muted text-muted-foreground";

/* 字段框只由 Field 着装（用户定 2026-12-12「用了 field 的只能由 field 掌握聚焦样式」）：
   聚焦环走字段的键盘车道（与 Select 同律，鼠标点开不出环），展开态描边转 primary；
   框内所有触发钮一律 outline-none，自己不再画任何焦点环，杜绝双层环。 */
const rootBaseClasses = /* @__PURE__ */ cn(
  fieldClassesByState(undefined, "keyboard"),
  "cursor-pointer has-[[aria-expanded=true]]:border-primary",
);

const breadcrumbClasses = "w-full min-w-0 overflow-x-auto";

const triggerBaseClasses =
  "w-full min-w-0 min-h-control px-3 py-2 text-left truncate tracking-normal outline-none";
const triggerClasses = /* @__PURE__ */ cn(
  triggerBaseClasses,
  "aria-[current=step]:font-strong aria-[current=step]:text-foreground",
  "cursor-pointer text-foreground",
);

const triggerDisabledClasses = /* @__PURE__ */ cn(
  triggerBaseClasses,
  "pointer-events-none",
);

const chevronClasses = "size-3.5 shrink-0 text-foreground";

const menuClasses = /* @__PURE__ */ cn(popoverClasses.content, "p-[calc(var(--radius-md)/2)]");

const optionClasses = "flex items-center justify-between gap-x-2";

/* 面板列表（用户定 2026-12-12：车道收口）：整包吃 listBoxClasses——item 已是面板行串
   （行底版 + 高亮单源），键盘与指针写同一个 highlightIndex，键盘移动有实底可见；
   只覆写视口为滚动半 + 面板高度上限，框归浮层。 */
const listBoxClassesInPanel = {
  ...listBoxClasses,
  viewport: /* @__PURE__ */ cn(listBoxViewportClasses, "max-h-56"),
};

export function Cascader({ className, classNames, disabled, label, fieldClassNames, ...props }: CascaderProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  const labeled = label !== null && label !== undefined;
  const root = disabled
    ? cn(fieldClassesByState(true), "bg-disabled")
    : rootBaseClasses;
  return (
    <CascaderHeadless
      {...props}
      disabled={disabled}
      label={label}
      fieldClassNames={mergeSlots(
        labeled
          ? {
              ...fieldChromeClasses,
              label: /* @__PURE__ */ cn(
                "block select-none text-sm control-label",
                fieldFloatingLabelClasses,
                disabled && "text-disabled-foreground",
              ),
            }
          : fieldChromeClasses,
        fieldClassNames,
      )}
      classNames={{
        ...mergeSlots(
          {
            root: /* @__PURE__ */ cn(root, rootOverride, className),
            breadcrumb: breadcrumbClasses,
            trigger: disabled ? triggerDisabledClasses : triggerClasses,
            chevron: chevronClasses,
            menu: menuClasses,
            option: optionClasses,
          },
          slots,
        ),
        list: mergeSlots(listBoxClassesInPanel, classNames?.list),
        footer: hintFooterClasses,
        hint: hintRowClasses,
        hintKey: hintKeyClasses,
      }}
    />
  );
}
