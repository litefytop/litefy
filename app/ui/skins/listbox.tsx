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

/* 行底版：只放布局与行分隔，颜色高亮另挂车道——面板宿主直取 listBoxPanelRowClasses */
export const listBoxRowClasses =
  "px-3 py-snug border-b-hair border-border text-sm leading-5 font-field text-foreground " +
  "cursor-pointer last:border-b-0";

/* 高亮单源车道（用户定 2026-12-12：全库一条，不再按宿主分道）：唯一写法是 data-highlighted
   一条道，指针接管由 ListBox 骨架内建（hover 与键盘写同一个 highlightIndex），所以不写 hover: 半边。 */
export const listBoxOptionActiveClasses =
  "data-[highlighted=true]:bg-accent data-[highlighted=true]:text-accent-foreground";

/* 面板行串：行底版 + 高亮单源车道。面板宿主直接取它（listBoxClasses.item 即它），
   不许再自拼高亮串，也就不存在误吃「独立列表品牌字」配方的风险。 */
export const listBoxPanelRowClasses = /* @__PURE__ */ cn(listBoxRowClasses, listBoxOptionActiveClasses);

/* 独立列表阅读档（用户定 2026-12-05，仅 ListBox / OrderedListBox 自身使用）：选中行读品牌字、
   不铺包裹底；hover 自出 accent 填充（这部分列表不接指针接管，骨架传 pointerHighlight={false}）。 */
const hoverFillClasses = "hover:bg-accent hover:text-accent-foreground";

const listBoxItemSelectedClasses =
  "data-[highlighted=true]:bg-transparent data-[highlighted=true]:hover:bg-transparent " +
  "data-[highlighted=true]:text-primary data-[highlighted=true]:hover:text-primary";

const itemClasses = /* @__PURE__ */ cn(listBoxRowClasses, hoverFillClasses, listBoxItemSelectedClasses);

/* 密集行档：28px 行高、去行分隔线，hover / 键盘高亮与选中机制不变 */
const itemCompactBaseClasses =
  "px-2 py-1 text-sm leading-5 font-field text-foreground cursor-pointer";
const itemCompactClasses = /* @__PURE__ */ cn(itemCompactBaseClasses, hoverFillClasses, listBoxItemSelectedClasses);

const itemDisabledClasses = /* @__PURE__ */ cn(
  listBoxRowClasses,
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

/* 宿主装配包：item 已是面板行串（高亮单源），整包透传也不会丢高亮 */
export const listBoxClasses = {
  viewport: /* @__PURE__ */ cn(listBoxViewportClasses, listBoxFrameClasses, listBoxSizeClasses.lg),
  root: rootClasses,
  item: listBoxPanelRowClasses,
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
  pointerHighlight = false,
  ...props
}: Omit<ListBoxProps<T>, "size"> & { bare?: boolean; size?: ListBoxDensity; width?: ListBoxWidth }) {
  const { viewport: viewportOverride, ...slots } = classNames ?? {};
  const viewportBase = bare ? listBoxViewportClasses : listBoxClasses.viewport;
  return (
    <ListBoxHeadless
      {...props}
      size={width}
      pointerHighlight={pointerHighlight}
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
  pointerHighlight = false,
  ...props
}: Omit<OrderedListBoxProps<T>, "size"> & { bare?: boolean; size?: ListBoxDensity; width?: ListBoxWidth }) {
  const { viewport: viewportOverride, ...slots } = classNames ?? {};
  const viewportBase = bare ? listBoxViewportClasses : listBoxClasses.viewport;
  const { groups: _groups, ...slotsWithoutGroups } = listSlots(size === "compact");
  return (
    <OrderedListBoxHeadless
      {...props}
      size={width}
      pointerHighlight={pointerHighlight}
      className={/* @__PURE__ */ cn(viewportBase, listBoxSizeClasses[width], viewportOverride, className)}
      classNames={mergeStateSlots(slotsWithoutGroups, slots)}
    />
  );
}
