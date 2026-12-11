import { ListBox as ListBoxHeadless, OrderedListBox as OrderedListBoxHeadless } from "../components/listbox";
import type { ListBoxProps, OrderedListBoxProps } from "../components/listbox";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";


const listBoxSizeClasses = {
  sm: "max-w-[20rem]",
  md: "max-w-[24rem]",
  lg: "max-w-[28rem]",
  xl: "max-w-[32rem]",
};

export const listBoxViewportClasses =
  "w-full min-w-0 overflow-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden " +
  "[&_ol]:m-0 [&_ol]:list-none [&_ol]:p-0 [&_ul]:m-0 [&_ul]:list-none [&_ul]:p-0 [&>div]:block";

/* 直角口径（用户定 2026-12-10）：列表与表格类容器一律不带圆角——紧凑行档上圆角太窄，
   需额外补偿内间距，不适合这种场景；独立框半只描边挂阴影。 */
export const listBoxFrameClasses = "border-frame border-border shadow-frame";

const rootClasses =
  "m-0 p-0 list-none data-[ordered]:list-decimal data-[ordered]:ps-6";

/* 行底版：只放布局与行分隔，颜色高亮另挂车道（第 3 条）——供面板宿主自己拼高亮配方 */
export const listBoxRowClasses =
  "px-3 py-snug border-b-hair border-border text-sm leading-5 font-field text-foreground " +
  "cursor-pointer last:border-b-0";

const itemBaseClasses = listBoxRowClasses;

export const listBoxOptionHoverClasses =
  "hover:bg-accent hover:text-accent-foreground data-[highlighted=true]:bg-accent data-[highlighted=true]:text-accent-foreground";

/* 高亮单源车道（用户定 2026-12-11）：指针移动即把同一个 highlightIndex 挪过去，颜色只由
   data-highlighted 一条道写——键盘与指针任何时刻只亮一行。供指针接管高亮的宿主（Select）；
   指针不接管高亮的宿主仍用上面那条 hover + highlighted 双写的串，二选一，不许同挂。 */
export const listBoxOptionActiveClasses =
  "data-[highlighted=true]:bg-accent data-[highlighted=true]:text-accent-foreground";

/* The standalone list reads its selection through data-highlighted, and that
   selection is the brand text reading (user-set 2026-12-05, same as toc/tree):
   no wrap — the row keeps the canvas and the text reads primary in both
   tiers. The transparent bg pins clear the shared highlight fill (cn's
   same-modifier merge drops bg-accent, and the hover pin rides the same
   variant so nothing re-claims the lane). Plain hover stays accent. */
const listBoxItemSelectedClasses =
  "data-[highlighted=true]:bg-transparent data-[highlighted=true]:hover:bg-transparent " +
  "data-[highlighted=true]:text-primary data-[highlighted=true]:hover:text-primary";

const itemClasses = /* @__PURE__ */ cn(itemBaseClasses, listBoxOptionHoverClasses, listBoxItemSelectedClasses);

/* 密集行档：28px 行高、去行分隔线，hover / 键盘高亮与选中机制不变 */
const itemCompactBaseClasses =
  "px-2 py-1 text-sm leading-5 font-field text-foreground cursor-pointer";
const itemCompactClasses = /* @__PURE__ */ cn(itemCompactBaseClasses, listBoxOptionHoverClasses, listBoxItemSelectedClasses);

const itemDisabledClasses = /* @__PURE__ */ cn(
  itemBaseClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);

const itemCompactDisabledClasses = /* @__PURE__ */ cn(
  itemCompactBaseClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);

export type ListBoxDensity = "regular" | "compact";

const listBoxItemClassesFor = (compact: boolean) => ({ disabled }: SlotState) =>
  compact
    ? (disabled ? itemCompactDisabledClasses : itemCompactClasses)
    : (disabled ? itemDisabledClasses : itemClasses);

export const listBoxItemClasses = /* @__PURE__ */ listBoxItemClassesFor(false);

const emptyClasses = "px-3 py-2 text-sm leading-5 text-foreground";
const emptyCompactClasses = "px-2 py-1 text-sm leading-5 text-foreground";

const groupsClasses = "outline-none";

const groupHeaderClasses =
  "px-3 py-snug border-b-hair border-border text-sm leading-5 control-label ";
const groupHeaderCompactClasses =
  "px-2 py-1 text-sm leading-5 control-label";

export const listBoxPartClasses = {
  item: (state: SlotState) => listBoxItemClasses(state),
  groupHeader: groupHeaderClasses,
};

export const listBoxClasses = {
  viewport: /* @__PURE__ */ cn(listBoxViewportClasses, listBoxFrameClasses, listBoxSizeClasses.lg),
  root: rootClasses,
  item: itemClasses,
  empty: emptyClasses,
  groups: groupsClasses,
  groupHeader: groupHeaderClasses,
};

function listSlots(compact: boolean) {
  return {
    root: rootClasses,
    item: listBoxItemClassesFor(compact),
    empty: compact ? emptyCompactClasses : emptyClasses,
    groups: groupsClasses,
    groupHeader: compact ? groupHeaderCompactClasses : groupHeaderClasses,
  };
}

type ListBoxWidth = "sm" | "md" | "lg" | "xl";

export function ListBox<T>({
  width = "lg",
  size = "regular",
  className,
  classNames,
  bare = false,
  ...props
}: Omit<ListBoxProps<T>, "size"> & { bare?: boolean; size?: ListBoxDensity; width?: ListBoxWidth }) {
  const { viewport: viewportOverride, ...slots } = classNames ?? {};
  const viewportBase = bare ? listBoxViewportClasses : listBoxClasses.viewport;
  return (
    <ListBoxHeadless
      {...props}
      size={width}
      className={/* @__PURE__ */ cn(viewportBase, listBoxSizeClasses[width], viewportOverride, className)}
      classNames={mergeStateSlots(listSlots(size === "compact"), slots)}
    />
  );
}

export function OrderedListBox<T>({
  width = "lg",
  size = "regular",
  className,
  classNames,
  bare = false,
  ...props
}: Omit<OrderedListBoxProps<T>, "size"> & { bare?: boolean; size?: ListBoxDensity; width?: ListBoxWidth }) {
  const { viewport: viewportOverride, ...slots } = classNames ?? {};
  const viewportBase = bare ? listBoxViewportClasses : listBoxClasses.viewport;
  const { groups: _groups, ...slotsWithoutGroups } = listSlots(size === "compact");
  return (
    <OrderedListBoxHeadless
      {...props}
      size={width}
      className={/* @__PURE__ */ cn(viewportBase, listBoxSizeClasses[width], viewportOverride, className)}
      classNames={mergeStateSlots(slotsWithoutGroups, slots)}
    />
  );
}
