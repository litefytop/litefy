import { FilterCombobox as FilterComboboxHeadless } from "../components/filter-combobox";
import {
  buttonVariants,
  buttonTextFieldClasses,
  buttonTextIconFaceClasses,
} from "./button";
import { dialogPartClasses } from "./dialog";
import { listBoxOptionActiveClasses } from "./listbox";
import type { FilterComboboxProps, FilterOptionRenderArgs } from "../components/filter-combobox";
import { cn, mergeSlots } from "../utils/cn";

const filterIconButtonClasses = "size-control shrink-0";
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
const prefixClasses =
  "flex min-h-[var(--height-field)] min-w-[var(--height-field)] shrink-0 items-center justify-center -ml-2";

const clearLayoutClasses = "min-h-[var(--height-field)] min-w-[var(--height-field)] -mr-2";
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

const triggerClasses = buttonVariants.outline;
const triggerDisabledClasses = buttonVariants.disabled;

const triggerLabelClasses = "shrink-0 whitespace-nowrap text-left";

const panelClasses = /* @__PURE__ */ cn(
  dialogPartClasses.content,
  "flex h-[min(24rem,calc(100dvh_-_3rem))] flex-col space-y-1",
);

const barLayoutClasses =
  "flex min-h-field min-w-0 flex-wrap items-center gap-1 rounded-md px-2";
const barDisabledClasses = /* @__PURE__ */ cn(
  barLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg shadow-frame",
);

const chipRemoveClasses = filterIconButtonClasses;

const draftLayoutClasses =
  "inline-flex h-[calc(var(--height-field)-0.5rem)] max-w-full min-w-0 shrink-0 truncate items-center gap-x-0.5 whitespace-nowrap rounded-md border-hair border-dashed px-2 text-sm";
const draftClasses = /* @__PURE__ */ cn(
  draftLayoutClasses,
  "border-border bg-background text-foreground",
);
const draftDisabledClasses = /* @__PURE__ */ cn(
  draftLayoutClasses,
  "border-border bg-disabled text-disabled-fg",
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

const footerClasses = /* @__PURE__ */ cn(
  "flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden",
  "min-w-0 flex-wrap justify-between gap-y-1",
);
const hintClasses = /* @__PURE__ */ cn(
  "flex items-center gap-x-2 text-xs text-foreground",
  "min-w-0 flex-wrap justify-end gap-y-1",
);
const hintKeyClasses = "kbd bg-muted text-muted-fg";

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
    "flex min-h-control cursor-pointer select-none items-center gap-x-2 px-3 py-1.5 text-sm text-foreground",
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
  status: "min-h-5 px-2 text-sm text-disabled-fg",
  error: "text-disabled-fg",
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
