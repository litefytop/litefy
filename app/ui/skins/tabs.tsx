import { Tabs as TabsHeadless } from "../components/tabs";
import type { TabsOrientation, TabsProps } from "../components/tabs";
import { cn, mergeStateSlots, type SlotState } from "../utils/cn";

const rootHorizontalClasses = "flex w-full min-w-0 flex-col";
const rootVerticalClasses = "flex w-full min-w-0 flex-row";

const listLayoutHorizontalClasses = "group flex min-w-0 items-center";
const listLayoutVerticalClasses = "group flex min-w-0 flex-col items-stretch";

/* line 横向：条底发丝线走满条宽，触发件常驻 2px 标示线占位 */
const listLineHorizontalClasses = /* @__PURE__ */ cn(
  listLayoutHorizontalClasses,
  "gap-x-2 border-b border-border",
);
const listLineVerticalClasses = /* @__PURE__ */ cn(
  listLayoutVerticalClasses,
  "gap-y-2 border-e border-border",
);

/* button：条无描边无底色，块状页签 */
const listButtonHorizontalClasses = /* @__PURE__ */ cn(
  listLayoutHorizontalClasses,
  "gap-x-2",
);
const listButtonVerticalClasses = /* @__PURE__ */ cn(
  listLayoutVerticalClasses,
  "gap-y-2",
);

/* card：发丝线以条内 before 伪元素绘制（条 relative 锚定），先于定位触发件绘制——激活页自铺底色盖住相连段 */
const listCardHorizontalClasses = /* @__PURE__ */ cn(
  listLayoutHorizontalClasses,
  "relative gap-x-2 items-stretch",
  "before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-border before:content-['']",
);
const listCardVerticalClasses = /* @__PURE__ */ cn(
  listLayoutVerticalClasses,
  "relative gap-y-2",
  "before:absolute before:inset-y-0 before:end-0 before:w-px before:bg-border before:content-['']",
);

/* slash：斜线分隔，仅横向（Semi 口径） */
const listSlashClasses = /* @__PURE__ */ cn(
  listLayoutHorizontalClasses,
  "gap-x-6",
);

const scrollerClasses =
  "flex min-w-0 flex-1 items-center gap-x-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
/* card 横向滚动轨：条目撑满条高 + 1px 底部内距容纳 -mb-px 探出，避免被裁切 */
const scrollerCardHorizontalClasses =
  "flex min-w-0 flex-1 items-stretch gap-x-2 overflow-x-auto pb-px [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

const scrollLayoutClasses =
  "hidden min-h-control min-w-control shrink-0 items-center justify-center rounded-md " +
  "group-data-[overflow=true]:flex [&>svg]:shrink-0";
const scrollClasses = /* @__PURE__ */ cn(
  scrollLayoutClasses,
  "cursor-pointer text-foreground",
);
const scrollDisabledClasses = /* @__PURE__ */ cn(
  scrollLayoutClasses,
  "cursor-not-allowed text-disabled-foreground",
);
const scrollClassesByState = ({ disabled }: SlotState) =>
  disabled ? scrollDisabledClasses : scrollClasses;

/* line 触发件：文字态变体——未选中次要文字，hover 转主文字 + 灰线现形，激活主文字加粗 + primary 标示线 */
const triggerLineLayoutHorizontalClasses =
  "relative flex min-h-control items-center border-b-2 border-b-transparent px-4 py-2";
const triggerLineLayoutVerticalClasses =
  "relative flex min-h-control items-center border-s-2 border-s-transparent px-4 py-2";
const triggerLineHorizontalClasses = /* @__PURE__ */ cn(
  triggerLineLayoutHorizontalClasses,
  "cursor-pointer",
  "text-sm control-label text-nowrap text-muted-foreground",
  "data-[state=inactive]:hover:border-border data-[state=inactive]:hover:text-foreground",
  "data-[state=active]:border-b-primary data-[state=active]:text-foreground data-[state=active]:font-strong",
);
const triggerLineVerticalClasses = /* @__PURE__ */ cn(
  triggerLineLayoutVerticalClasses,
  "cursor-pointer",
  "text-sm control-label text-nowrap text-muted-foreground",
  "data-[state=inactive]:hover:border-border data-[state=inactive]:hover:bg-accent data-[state=inactive]:hover:text-accent-foreground",
  "data-[state=active]:border-s-primary data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:font-strong",
);

/* button 触发件：块状 pill——hover accent 对，激活 primary 对（solid） */
const triggerButtonLayoutClasses =
  "relative flex min-h-control items-center rounded-md px-4 py-2";
const triggerButtonClasses = /* @__PURE__ */ cn(
  triggerButtonLayoutClasses,
  "cursor-pointer",
  "text-sm control-label text-nowrap text-muted-foreground",
  "data-[state=inactive]:hover:bg-accent data-[state=inactive]:hover:text-accent-foreground",
  "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:font-strong",
);

/* card 触发件：页签卡——常驻 -mb-px/-me-px 探进滚动轨内距贴住条内发丝线，激活页铺底盖线与内容体相连 */
const triggerCardLayoutHorizontalClasses =
  "relative flex min-h-control items-center -mb-px rounded-t-md border-x border-t border-transparent px-4 py-2";
const triggerCardLayoutVerticalClasses =
  "relative flex min-h-control items-center -me-px rounded-l-md border-y border-s border-transparent px-4 py-2";
const triggerCardHorizontalClasses = /* @__PURE__ */ cn(
  triggerCardLayoutHorizontalClasses,
  "cursor-pointer",
  "text-sm control-label text-nowrap text-muted-foreground",
  "data-[state=inactive]:hover:bg-accent data-[state=inactive]:hover:text-accent-foreground",
  "data-[state=active]:border-border data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:font-strong",
);
const triggerCardVerticalClasses = /* @__PURE__ */ cn(
  triggerCardLayoutVerticalClasses,
  "cursor-pointer",
  "text-sm control-label text-nowrap text-muted-foreground",
  "data-[state=inactive]:hover:bg-accent data-[state=inactive]:hover:text-accent-foreground",
  "data-[state=active]:border-border data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:font-strong",
);

/* slash 触发件：斜线分隔——after 落在条目间隙，末项隐藏 */
const triggerSlashLayoutClasses =
  "relative flex min-h-control items-center px-4 py-2 " +
  "after:absolute after:end-[-0.75rem] after:top-1/2 after:h-3.5 after:w-px after:-translate-y-1/2 after:rotate-[30deg] after:bg-border after:content-[''] " +
  "last:after:hidden";
const triggerSlashClasses = /* @__PURE__ */ cn(
  triggerSlashLayoutClasses,
  "cursor-pointer",
  "text-sm control-label text-nowrap text-muted-foreground",
  "data-[state=inactive]:hover:text-foreground",
  "data-[state=active]:text-foreground data-[state=active]:font-strong",
);

const triggerLineDisabledClasses = /* @__PURE__ */ cn(
  triggerLineLayoutHorizontalClasses,
  "cursor-not-allowed text-disabled-foreground",
);
const triggerLineVerticalDisabledClasses = /* @__PURE__ */ cn(
  triggerLineLayoutVerticalClasses,
  "cursor-not-allowed text-disabled-foreground",
);
const triggerBlockDisabledClasses = /* @__PURE__ */ cn(
  triggerButtonLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);
const triggerCardHorizontalDisabledClasses = /* @__PURE__ */ cn(
  triggerCardLayoutHorizontalClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);
const triggerCardVerticalDisabledClasses = /* @__PURE__ */ cn(
  triggerCardLayoutVerticalClasses,
  "cursor-not-allowed bg-disabled text-disabled-foreground",
);
const triggerSlashDisabledClasses = /* @__PURE__ */ cn(
  triggerSlashLayoutClasses,
  "cursor-not-allowed text-disabled-foreground",
);

const contentClasses = "w-full p-4 text-base leading-body";

type TabsVariant = "line" | "button" | "card" | "slash";

const tabsClassesByState = (
  variant: TabsVariant,
  orientation: TabsOrientation,
  { disabled }: SlotState,
) => {
  const vertical = orientation === "vertical";
  if (disabled) {
    if (variant === "line") return vertical ? triggerLineVerticalDisabledClasses : triggerLineDisabledClasses;
    if (variant === "card") return vertical ? triggerCardVerticalDisabledClasses : triggerCardHorizontalDisabledClasses;
    if (variant === "slash") return triggerSlashDisabledClasses;
    return triggerBlockDisabledClasses;
  }
  if (variant === "line") return vertical ? triggerLineVerticalClasses : triggerLineHorizontalClasses;
  if (variant === "card") return vertical ? triggerCardVerticalClasses : triggerCardHorizontalClasses;
  if (variant === "slash") return triggerSlashClasses;
  return triggerButtonClasses;
};

export interface TabsSkinProps extends TabsProps {
  variant?: TabsVariant;
}

const tabsSlots = (variant: TabsVariant, orientation: TabsOrientation) => {
  const vertical = orientation === "vertical";
  const listClasses = (() => {
    if (variant === "line") return vertical ? listLineVerticalClasses : listLineHorizontalClasses;
    if (variant === "button") return vertical ? listButtonVerticalClasses : listButtonHorizontalClasses;
    if (variant === "card") return vertical ? listCardVerticalClasses : listCardHorizontalClasses;
    return listSlashClasses;
  })();
  const scroller = (() => {
    if (variant === "card" && !vertical) return scrollerCardHorizontalClasses;
    return scrollerClasses;
  })();
  return {
    root: vertical ? rootVerticalClasses : rootHorizontalClasses,
    list: listClasses,
    scroller,
    scroll: scrollClassesByState,
    trigger: (state: SlotState) => tabsClassesByState(variant, orientation, state),
    content: contentClasses,
  };
};

export function Tabs({ variant = "line", orientation = "horizontal", className, classNames, ...props }: TabsSkinProps) {
  return (
    <TabsHeadless
      {...props}
      orientation={orientation}
      data-variant={variant}
      classNames={mergeStateSlots(tabsSlots(variant, orientation), { ...classNames, root: /* @__PURE__ */ cn(className, classNames?.root) })}
    />
  );
}
