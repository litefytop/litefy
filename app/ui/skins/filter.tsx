import { Filter as FilterHeadless } from "../components/filter";
import type { FilterProps } from "../components/filter";
import { buttonVariants } from "./button";
import { datePickerSkinProps } from "./date-picker";
import { drawerSurfaceClasses } from "./drawer";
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

/* number 草稿器单值输入、高级编辑器原生 select 与值输入共用的字段壳外观
   （用户定 2026-12-08 直接吃槽位类，不走 Input 字段壳双层结构） */
const fieldControlClasses =
  "h-control w-full min-w-0 rounded-md border border-border bg-background px-2 text-sm text-foreground " +
  "shadow-frame focus-visible:outline-hidden focus-visible:focus-ring " +
  "disabled:cursor-not-allowed disabled:border-border disabled:bg-disabled disabled:text-disabled-foreground";

export const filterClasses = {
  root: "inline-flex",
  trigger: /* @__PURE__ */ cn(buttonVariants.outline, triggerLayoutClasses),
  triggerDisabled: /* @__PURE__ */ cn(buttonVariants.disabled, triggerLayoutClasses),
  count: countIdleClasses,
  countDisabled: countDisabledClasses,
  panel: "flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4",
  /* chip 区（用户定 2026-12-08）：规则唯一权威展示与删除入口 */
  chipsTitle: "text-xs font-strong uppercase text-foreground",
  chips: "flex flex-wrap gap-1",
  chip: "inline-flex max-w-full items-center gap-x-1 rounded-full bg-muted px-2 py-0.5 text-xs",
  chipLabel: "font-strong",
  chipValue: "min-w-0 truncate text-muted-foreground",
  chipRemove:
    "flex size-4 flex-none items-center justify-center rounded-full text-muted-foreground hover:text-foreground [&_svg]:size-3",
  footer: "shrink-0 border-t-hair border-border px-4 py-3",
  close: /* @__PURE__ */ cn(buttonVariants.outline, "w-full"),
  section: "flex flex-col gap-1",
  /* 段标题 = 手风琴折叠按钮行（用户定 2026-12-08）：Polaris 式小号大写灰标题延续，
     折叠图标随 aria-expanded 旋转 */
  sectionTitle:
    "flex min-h-control w-full cursor-pointer items-center gap-x-2 text-left text-xs font-strong uppercase text-foreground " +
    "[&>svg]:size-3.5 data-[expanded=true]:[&>svg]:rotate-180",
  titleIcon: "flex size-4 items-center justify-center [&_svg]:size-4",
  /* 段标题规则数徽标：次级信息用 muted 档，与触发钮 count 的 primary 实心档区分 */
  sectionCount:
    "inline-flex min-w-4 items-center justify-center rounded-full bg-muted px-1.5 text-[10px] leading-none text-muted-foreground",
  sectionBody: "flex flex-col gap-1 pt-1",
  /* 段锁定提示（用户定 2026-12-08 护栏）：锁定段不渲染控件、只出这行说明 */
  sectionLocked: "text-xs text-muted-foreground",
  option: optionRowClasses,
  /* number 草稿器（用户定 2026-12-08）：操作符三选 + 单值输入 */
  numberRow: "flex items-center gap-x-1",
  numberOperator:
    "flex min-h-control cursor-pointer items-center rounded-md px-2 text-xs text-foreground " +
    "data-[selected=true]:bg-accent data-[selected=true]:font-strong disabled:cursor-not-allowed disabled:text-disabled-foreground",
  numberValue: fieldControlClasses,
  /* 高级筛选行编辑器（用户定 2026-12-08 弃内嵌 FilterCombobox） */
  advanced: "flex flex-col gap-1 pt-1",
  advancedTrigger:
    "flex w-fit cursor-pointer items-center text-sm text-foreground underline-offset-4 hover:underline disabled:cursor-not-allowed disabled:text-disabled-foreground",
  advancedBody: "flex flex-col gap-2 pt-1",
  advancedRow:
    "flex flex-col gap-0.5 [&>span]:text-xs [&>span]:uppercase [&>span]:text-muted-foreground",
  advancedSelect: fieldControlClasses,
  advancedValue: fieldControlClasses,
  advancedAdd: /* @__PURE__ */ cn(buttonVariants.outline, "w-full"),
};

export function Filter({
  className,
  classNames,
  disabled,
  placement = "left",
  ...props
}: FilterProps) {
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
        chipsTitle: /* @__PURE__ */ cn(filterClasses.chipsTitle, classNames?.chipsTitle),
        chips: /* @__PURE__ */ cn(filterClasses.chips, classNames?.chips),
        chip: /* @__PURE__ */ cn(filterClasses.chip, classNames?.chip),
        chipLabel: /* @__PURE__ */ cn(filterClasses.chipLabel, classNames?.chipLabel),
        chipValue: /* @__PURE__ */ cn(filterClasses.chipValue, classNames?.chipValue),
        chipRemove: /* @__PURE__ */ cn(filterClasses.chipRemove, classNames?.chipRemove),
        footer: /* @__PURE__ */ cn(filterClasses.footer, classNames?.footer),
        close: /* @__PURE__ */ cn(filterClasses.close, classNames?.close),
        section: /* @__PURE__ */ cn(filterClasses.section, classNames?.section),
        sectionTitle: /* @__PURE__ */ cn(filterClasses.sectionTitle, classNames?.sectionTitle),
        titleIcon: /* @__PURE__ */ cn(filterClasses.titleIcon, classNames?.titleIcon),
        sectionCount: /* @__PURE__ */ cn(filterClasses.sectionCount, classNames?.sectionCount),
        sectionBody: /* @__PURE__ */ cn(filterClasses.sectionBody, classNames?.sectionBody),
        sectionLocked: /* @__PURE__ */ cn(filterClasses.sectionLocked, classNames?.sectionLocked),
        option: /* @__PURE__ */ cn(filterClasses.option, classNames?.option),
        numberRow: /* @__PURE__ */ cn(filterClasses.numberRow, classNames?.numberRow),
        numberOperator: /* @__PURE__ */ cn(filterClasses.numberOperator, classNames?.numberOperator),
        numberValue: /* @__PURE__ */ cn(filterClasses.numberValue, classNames?.numberValue),
        advanced: /* @__PURE__ */ cn(filterClasses.advanced, classNames?.advanced),
        advancedTrigger: /* @__PURE__ */ cn(filterClasses.advancedTrigger, classNames?.advancedTrigger),
        advancedBody: /* @__PURE__ */ cn(filterClasses.advancedBody, classNames?.advancedBody),
        advancedRow: /* @__PURE__ */ cn(filterClasses.advancedRow, classNames?.advancedRow),
        advancedSelect: /* @__PURE__ */ cn(filterClasses.advancedSelect, classNames?.advancedSelect),
        advancedValue: /* @__PURE__ */ cn(filterClasses.advancedValue, classNames?.advancedValue),
        advancedAdd: /* @__PURE__ */ cn(filterClasses.advancedAdd, classNames?.advancedAdd),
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
      }}
    />
  );
}
