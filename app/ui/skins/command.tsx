import { Command as CommandHeadless } from "../components/command";
import type { CommandProps } from "../components/command";
import { cn, mergeSlots, resolveSlotClassName, type SlotState } from "../utils/cn";
import { buttonSquareFieldClasses, buttonVariants } from "./button";
import { dialogPartClasses } from "./dialog";
import { listBoxClasses, listBoxOptionActiveClasses } from "./listbox";

const hintFooterClasses = /* @__PURE__ */ cn(
  "flex flex-nowrap items-center gap-x-3 border-t border-border pt-1",
  "pointer-coarse:hidden max-sm:hidden @max-[18rem]:hidden",
);
const hintRowClasses = "flex items-center gap-x-2 whitespace-nowrap text-xs text-foreground";
const hintKeyClasses = "kbd bg-muted text-muted-fg";


const rootClasses = "flex w-full min-w-0 flex-col";

const fieldSlots = {
  field: "flex w-full min-h-control min-w-0 items-center gap-x-2 px-3",
  root: "min-w-0 grow basis-0 self-stretch border-0 bg-transparent p-0 outline-none font-field text-inherit placeholder:text-foreground",
  leading: "inline-flex min-h-[var(--height-field)] -my-px shrink-0 items-center",
  trailing: "inline-flex min-h-[var(--height-field)] -my-px shrink-0 items-center overflow-hidden",
};

const triggerClasses = /* @__PURE__ */ cn(buttonSquareFieldClasses, "px-control-x");
const triggerDisabledClasses = /* @__PURE__ */ cn(buttonVariants.disabled, "rounded-md px-control-x");
const triggerClassesByState = (disabled: boolean) =>
  disabled ? triggerDisabledClasses : triggerClasses;

const panelClasses = /* @__PURE__ */ cn(
  dialogPartClasses.content,
  "@container w-full min-w-0",
);

const footerClasses = hintFooterClasses;

const hintClasses = hintRowClasses;

const viewportClasses = /* @__PURE__ */ cn(
  "w-full min-w-0 overflow-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&>div]:block",
  "flex h-72 flex-col p-1",
);
const rowsClasses = /* @__PURE__ */ cn(listBoxClasses.root, "flex flex-1 flex-col");
const itemLayoutClasses =
  "flex min-h-control select-none items-center gap-x-2 px-2 py-1.5 text-sm leading-5 font-field";

const itemClasses = /* @__PURE__ */ cn(
  itemLayoutClasses,
  "cursor-pointer text-foreground",
  listBoxOptionActiveClasses,
);

const itemDisabledClasses = /* @__PURE__ */ cn(
  itemLayoutClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg",
);

const itemClassesByState = ({ disabled }: SlotState) =>
  disabled ? itemDisabledClasses : itemClasses;
const itemIconClasses = "shrink-0 text-inherit";
const itemBodyClasses = "flex min-w-0 flex-1 flex-col justify-center text-left";
const searchIconClasses = "size-4";
const itemLabelClasses = "min-w-0 truncate font-field";
const itemDescriptionClasses = "min-w-0 truncate text-xs opacity-80";
const itemMetaClasses = "shrink-0 text-xs opacity-80";
const labelClasses = "px-2 py-1.5 text-xs font-label tracking-label case-label text-foreground";

const emptyClasses = "flex flex-1 items-center justify-center text-sm text-foreground";

export function Command({ classNames, ...props }: CommandProps) {
  return (
    <CommandHeadless
      {...props}
      dialogClassNames={{ root: dialogPartClasses.root, stage: dialogPartClasses.stage }}
      classNames={{
        ...classNames,
        trigger: /* @__PURE__ */ cn(triggerClassesByState(props.disabled ?? false), classNames?.trigger),
        content: /* @__PURE__ */ cn(panelClasses, classNames?.content),
        field: mergeSlots(fieldSlots, classNames?.field),
        searchIcon: /* @__PURE__ */ cn(searchIconClasses, classNames?.searchIcon),
        root: /* @__PURE__ */ cn(rootClasses, classNames?.root),
        list: /* @__PURE__ */ cn(viewportClasses, classNames?.list),
        rows: /* @__PURE__ */ cn(rowsClasses, classNames?.rows),
        item: (state) => /* @__PURE__ */ cn(itemClassesByState(state), resolveSlotClassName(classNames?.item, state)),
        label: /* @__PURE__ */ cn(labelClasses, classNames?.label),
        itemIcon: /* @__PURE__ */ cn(itemIconClasses, classNames?.itemIcon),
        itemBody: /* @__PURE__ */ cn(itemBodyClasses, classNames?.itemBody),
        itemLabel: /* @__PURE__ */ cn(itemLabelClasses, classNames?.itemLabel),
        itemDescription: /* @__PURE__ */ cn(itemDescriptionClasses, classNames?.itemDescription),
        itemMeta: /* @__PURE__ */ cn(itemMetaClasses, classNames?.itemMeta),
        shortcut: /* @__PURE__ */ cn("kbd bg-muted text-muted-fg", "pointer-coarse:hidden max-sm:hidden", classNames?.shortcut),
        empty: /* @__PURE__ */ cn(emptyClasses, classNames?.empty),
        footer: /* @__PURE__ */ cn(footerClasses, classNames?.footer),
        hint: /* @__PURE__ */ cn(hintClasses, classNames?.hint),
        hintKey: /* @__PURE__ */ cn(hintKeyClasses, classNames?.hintKey),
      }}
    />
  );
}
