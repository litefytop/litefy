import { FilterCombobox as FilterComboboxHeadless } from "../components/filter-combobox";
import {
  buttonCompactVariants,
  buttonTextFieldClasses,
  buttonTextIconFaceClasses,
} from "./button";
import { dialogPartClasses } from "./dialog";
import { listBoxOptionActiveClasses } from "./listbox";
import type { FilterComboboxProps, FilterOptionRenderArgs } from "../components/filter-combobox";
import { cn, mergeSlots } from "../utils/cn";

const filterIconButtonClasses = "size-7 shrink-0";
const filterTextButtonClasses = /* @__PURE__ */ cn(
  buttonTextFieldClasses,
  buttonTextIconFaceClasses,
  "pure-icon",
  filterIconButtonClasses,
);
const filterTextButtonDisabledClasses = /* @__PURE__ */ cn(
  buttonTextFieldClasses,
  "pure-icon",
  filterIconButtonClasses,
  "pointer-events-none",
);
// 前缀 / 后缀 addon 一律 11 基（44px 触控目标，schemes 第 12 条）：负边距出血盖住 bar 内距，
// 让 44px 盒恰好填满 min-h-field 的字段框高度而不撑高
const prefixClasses =
  "flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center -my-1 -ml-2";

// 清空钮 = input group 容器的后缀段：size-11 触控目标，负边距出血盖住 bar 内距，
// 透明融入面板——不自绘背景与端帽圆角，文字色继承面板
const clearLayoutClasses = "min-h-[var(--height-field)] min-w-[var(--height-field)] -my-1 -mr-2";
const clearClasses = /* @__PURE__ */ cn(
  buttonTextFieldClasses,
  buttonTextIconFaceClasses,
  "pure-icon text-inherit",
  clearLayoutClasses,
);
const clearDisabledClasses = /* @__PURE__ */ cn(
  buttonTextFieldClasses,
  "pure-icon",
  clearLayoutClasses,
  "pointer-events-none",
);

// trigger 与列选择器同款 compact outline 按钮（h-7）：直接复用成品常量（不再 cn 追加，
// 避免合并出超长类串），抗缩由 root 的 shrink-0 承担。
// 触控外距（3A 触控目标，schemes 第 12 条）：粗指针下伪元素向外出血——视觉仍是 h-7 与列选择器
// 齐高（出血不占布局、不破坏对齐），命中区纵向 28 + 16 = 44；细指针不渲染出血。
// root 不挂 @container：container-type: inline-size 让按内容宽的元素不再从内容取宽，
// root 塌缩到近零宽、trigger 被拉成空壳（2026-12-10 bug：触发钮只剩图标宽）。
const triggerBleedClasses =
  "relative pointer-coarse:after:content-[''] pointer-coarse:after:absolute pointer-coarse:after:-inset-y-2 pointer-coarse:after:-inset-x-1.5";
const triggerClasses = /* @__PURE__ */ cn(buttonCompactVariants.outline, triggerBleedClasses);
const triggerDisabledClasses = buttonCompactVariants.disabled;

// 文案不参与伸缩（shrink-0 + 不换行）：root 按内容宽、trigger 收缩到内容宽，
// flex-1 会把 span 的 flex 基数归零、truncate 再把文案裁成 0 宽，按钮只剩图标
const triggerLabelClasses = "shrink-0 whitespace-nowrap text-left";

// 面板 = Dialog content，宽度与外观完全沿用 Dialog 内容卡；高度固定（flex 列 + 固定高），
// 提示 / 列表出现与否不再推挤高度；列表区 flex-1 占满剩余空间、超出滚动
const panelClasses = /* @__PURE__ */ cn(
  dialogPartClasses.content,
  "flex h-[min(24rem,calc(100dvh_-_3rem))] flex-col space-y-1",
);

// 输入区与列表区与 cmd 同款：容器不带背景色（透明，融进面板），高亮用 hover
const barLayoutClasses =
  "flex min-h-field min-w-0 flex-wrap items-center gap-1 rounded-md px-2 py-1";
const barDisabledClasses = /* @__PURE__ */ cn(
  barLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground shadow-frame",
);

// 条件行 = list 里的普通 option 行（骨架渲染），无 chip 外观、无 hover 下划线；行尾移除钮复用 chipRemove 槽
const chipRemoveClasses = filterIconButtonClasses;

const draftLayoutClasses =
  "inline-flex h-7 max-w-full min-w-0 shrink-0 truncate items-center gap-x-0.5 whitespace-nowrap rounded-md border-hair border-dashed px-1 text-sm";
const draftClasses = /* @__PURE__ */ cn(
  draftLayoutClasses,
  "border-border bg-background text-foreground",
);
const draftDisabledClasses = /* @__PURE__ */ cn(
  draftLayoutClasses,
  "border-border bg-disabled text-disabled-foreground",
);

const inputLayoutClasses =
  "min-w-16 flex-[1_1_--spacing(32)] border-0 bg-transparent text-sm outline-none";
const inputClasses = /* @__PURE__ */ cn(
  inputLayoutClasses,
  "placeholder:text-inherit",
);
const inputDisabledClasses = /* @__PURE__ */ cn(
  inputLayoutClasses,
  "pointer-events-none placeholder:text-inherit",
);

// 底部提示行本皮肤自答（提示串归消费方，用户定 2026-12-14）：触屏与窄屏整行隐藏。
// 动态提示可能多条（条件态三组、日期区间两组）——footer 允许换行、右侧组 min-w-0 可收缩换行，横向不溢出；
// 面板固定高 + 列表 flex-1，footer 增高只会压缩列表区，不撑破面板
const footerClasses = /* @__PURE__ */ cn(
  "flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
  "min-w-0 flex-wrap justify-between gap-y-1",
);
const hintClasses = /* @__PURE__ */ cn(
  "flex items-center gap-x-2 text-xs text-foreground",
  "min-w-0 flex-wrap justify-end gap-y-1",
);
const hintKeyClasses = "kbd bg-muted text-muted-foreground";

// 唯一紧凑档（表格专用件）：root 按 trigger 内容宽收缩，供工具栏与列选择器并排
const rootClasses = "flex min-w-0 shrink-0 flex-col";

export const filterComboboxClasses = {
  root: rootClasses,
  trigger: triggerClasses,
  triggerLabel: triggerLabelClasses,
  panel: panelClasses,
  bar: barLayoutClasses,
  prefix: prefixClasses,
  chipRemove: chipRemoveClasses,
  draft: draftClasses,
  input: inputClasses,
  list: "min-h-0 flex-1 min-w-0 overflow-y-auto p-1",
  option: /* @__PURE__ */ cn(
    "flex min-h-control cursor-pointer select-none items-center gap-x-2 px-2 py-1.5 text-sm text-foreground",
    listBoxOptionActiveClasses,
  ),
  optionLabel: "min-w-0 flex-1 truncate",
  optionDetail: "shrink-0 text-xs text-inherit",
  submit: filterTextButtonClasses,
  cancel: filterTextButtonClasses,
  clear: clearClasses,
  hint: hintClasses,
  hintKeys: "inline-flex shrink-0 items-center gap-x-1",
  hintKey: hintKeyClasses,
  footer: footerClasses,
  status: "min-h-5 px-2 text-sm text-foreground",
  error: "text-destructive-independent",
};

// 候选行：与 cmd item 同款 hover/键盘高亮
const skinRenderOption = ({ item, active, id, onSelect, onHover, classNames, styles }: FilterOptionRenderArgs) => (
  <div
    id={id}
    role="option"
    aria-selected={active}
    data-highlighted={active ? "true" : undefined}
    className={classNames?.option}
    style={styles?.option}
    onMouseDown={(event) => event.preventDefault()}
    onMouseMove={onHover}
    onClick={onSelect}
  >
    <span className={classNames?.optionLabel} style={styles?.optionLabel}>{item.label}</span>
    <span className={classNames?.optionDetail} style={styles?.optionDetail}>{item.detail}</span>
  </div>
);

const filterComboboxDisabledClasses = {
  ...filterComboboxClasses,
  trigger: triggerDisabledClasses,
  bar: barDisabledClasses,
  draft: draftDisabledClasses,
  input: inputDisabledClasses,
  submit: filterTextButtonDisabledClasses,
  cancel: filterTextButtonDisabledClasses,
  clear: clearDisabledClasses,
  status: "min-h-5 px-2 text-sm text-disabled-foreground",
  error: "text-disabled-foreground",
};

export function FilterCombobox({ className, classNames, renderOption, disabled, ...props }: FilterComboboxProps) {
  const { root: rootOverride, panel: panelOverride, ...slots } = classNames ?? {};
  const baseSlots = disabled ? filterComboboxDisabledClasses : filterComboboxClasses;
  return (
    <FilterComboboxHeadless
      {...props}
      disabled={disabled}
      dialogClassNames={{ root: dialogPartClasses.root, stage: dialogPartClasses.stage }}
      renderOption={renderOption ?? skinRenderOption}
      classNames={mergeSlots(baseSlots, {
        ...slots,
        root: /* @__PURE__ */ cn(baseSlots.root, rootOverride, className),
        panel: /* @__PURE__ */ cn(panelClasses, panelOverride),
      })}
    />
  );
}
