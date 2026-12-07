import { Filter as FilterHeadless } from "../components/filter";
import type { FilterProps } from "../components/filter";
import {
  fieldAddonClasses,
  fieldGroupClasses,
  fieldGroupDisabledClasses,
  fieldInputClasses,
  fieldInputDisabledClasses,
} from "./input";
import { buttonVariants } from "./button";
import { dialogPartClasses } from "./dialog";
import { filterComboboxClasses } from "./filter-combobox";
import { datePickerSkinProps } from "./date-picker";
import { drawerSurfaceClasses } from "./drawer";
import { numberRangeInputSkinProps } from "./number-range-input";
import { cn } from "../utils/cn";

const triggerLayoutClasses = "gap-x-2 text-sm";

const countBaseClasses =
  "inline-flex min-w-6 items-center justify-center rounded-full px-2 text-xs leading-none";

const countIdleClasses = /* @__PURE__ */ cn(countBaseClasses, "bg-primary text-primary-foreground");

const countDisabledClasses = /* @__PURE__ */ cn(countBaseClasses, "bg-disabled text-disabled-foreground");

/* 枚举行 = Polaris 旧版筛选面板的纯文本全宽选项行（用户定 2026-12-02 弃用 Checkbox 行） */
const optionRowClasses =
  "flex min-h-control w-full cursor-pointer items-center gap-x-2 text-left text-sm text-foreground " +
  "hover:underline underline-offset-4 [&_svg]:size-4 data-[selected=true]:font-strong";

export const filterClasses = {
  root: "inline-flex",
  trigger: /* @__PURE__ */ cn(buttonVariants.outline, triggerLayoutClasses),
  triggerDisabled: /* @__PURE__ */ cn(buttonVariants.disabled, triggerLayoutClasses),
  count: countIdleClasses,
  countDisabled: countDisabledClasses,
  panel: "flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4",
  footer: "shrink-0 border-t-hair border-border px-4 py-3",
  close: /* @__PURE__ */ cn(buttonVariants.outline, "w-full"),
  section: "flex flex-col gap-1",
  sectionTitle: "flex items-center gap-x-2 text-xs font-strong uppercase text-foreground",
  titleIcon: "flex size-4 items-center justify-center [&_svg]:size-4",
  option: optionRowClasses,
  advanced: "flex flex-col gap-1 pt-1",
};

const searchDisabledClasses = {
  className: fieldGroupDisabledClasses,
  classNames: { root: fieldInputDisabledClasses, trailing: fieldAddonClasses },
};

export function Filter({
  className,
  classNames,
  disabled,
  placement = "left",
  ...props
}: FilterProps) {
  const numberRangeSkin = numberRangeInputSkinProps({ disabled });
  const surface = drawerSurfaceClasses(placement, "sm");
  return (
    <FilterHeadless
      {...props}
      disabled={disabled}
      placement={placement}
      className={className}
      classNames={{
        root: /* @__PURE__ */ cn(filterClasses.root, classNames?.root),
        trigger: /* @__PURE__ */ cn(
          disabled ? filterClasses.triggerDisabled : filterClasses.trigger,
          classNames?.trigger,
        ),
        count: /* @__PURE__ */ cn(
          disabled ? filterClasses.countDisabled : filterClasses.count,
          classNames?.count,
        ),
        drawer: {
          className: /* @__PURE__ */ cn(surface.root, classNames?.drawer?.className),
          classNames: {
            stage: surface.stage,
            wrapper: surface.wrapper,
            drag: surface.drag,
            content: /* @__PURE__ */ cn(surface.content, "overflow-hidden"),
            ...classNames?.drawer?.classNames,
          },
          styles: classNames?.drawer?.styles,
        },
        panel: /* @__PURE__ */ cn(filterClasses.panel, classNames?.panel),
        footer: /* @__PURE__ */ cn(filterClasses.footer, classNames?.footer),
        close: /* @__PURE__ */ cn(filterClasses.close, classNames?.close),
        section: /* @__PURE__ */ cn(filterClasses.section, classNames?.section),
        sectionTitle: /* @__PURE__ */ cn(filterClasses.sectionTitle, classNames?.sectionTitle),
        titleIcon: /* @__PURE__ */ cn(filterClasses.titleIcon, classNames?.titleIcon),
        option: /* @__PURE__ */ cn(filterClasses.option, classNames?.option),
        advanced: /* @__PURE__ */ cn(filterClasses.advanced, classNames?.advanced),
        search: {
          ...(disabled
            ? searchDisabledClasses
            : {
                className: fieldGroupClasses,
                classNames: { root: fieldInputClasses, trailing: fieldAddonClasses },
              }),
          ...classNames?.search,
        },
        numberRange: { ...numberRangeSkin, ...classNames?.numberRange },
        /* date 槽注入完整 DatePicker 皮肤（字段壳 + calendar 子皮肤）——
           Filter 内嵌的是 headless DatePicker，日历层全靠这里注入。 */
        date: {
          className: classNames?.date?.className,
          classNames: datePickerSkinProps({
            disabled,
            classNames: classNames?.date?.classNames,
          }),
          styles: classNames?.date?.styles,
        },
        /* 高级筛选触发钮（用户定 2026-12-02）：换 primary 变体帧（禁用换 disabled），
           覆盖 combobox 独立皮肤的 accent 字段壳档；其余槽类照常透传 */
        combobox: {
          ...filterComboboxClasses,
          trigger: disabled ? buttonVariants.disabled : buttonVariants.primary,
          ...classNames?.combobox,
        },
        comboboxDialog: { ...dialogPartClasses, ...classNames?.comboboxDialog },
      }}
    />
  );
}
