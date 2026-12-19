import { PromptBar as PromptBarHeadless } from "../components/promptbar";
import type { PromptBarProps } from "../components/promptbar";
import type { DropdownMenuProps } from "../components/dropdown-menu";
import { cn, mergeSlots } from "../utils/cn";
import { buttonInlineClasses, buttonLayoutClasses } from "./button";
import { popoverClasses } from "./popover";
import { menuClasses, menuItemButtonClasses } from "./menu";

const rootBaseClasses =
    "group/promptbar flex w-full min-w-0 flex-col rounded-xl border-frame border-border bg-background " +
    "text-foreground p-3 gap-y-2 shadow-frame focus-within:focus-ring";

const inputBaseClasses =
    "w-full min-w-0 flex-1 resize-none border-0 bg-transparent p-0 font-field leading-body " +
    "text-foreground field-sizing-content max-h-40 overflow-y-auto outline-hidden placeholder:text-inherit " +
    "disabled:text-disabled-fg";

const toolbarClasses = "flex min-w-0 items-center justify-between gap-x-2";

const slotClasses = "flex min-w-0 items-center gap-x-1";

const modelTriggerClasses = /* @__PURE__ */ cn(
    buttonInlineClasses,
    "h-control shrink-0 px-control-x text-nowrap text-sm text-foreground",
    "enabled:hover:bg-accent enabled:hover:text-accent-fg focus-visible:focus-ring",
);

const modelTextClasses = "max-w-[10rem] truncate text-foreground";

const recordingWaveClasses =
    "inline-flex shrink-0 items-center gap-x-0.5 [&_[data-wave-bar]]:w-0.5 [&_[data-wave-bar]]:h-3 " +
    "[&_[data-wave-bar]]:shrink-0 [&_[data-wave-bar]]:origin-center [&_[data-wave-bar]]:rounded-pill " +
    "[&_[data-wave-bar]]:bg-current [&_[data-wave-bar]]:transition-transform [&_[data-wave-bar]]:duration-sm " +
    "[&_[data-wave-bar]]:ease-frame";

const voiceHintClasses = /* @__PURE__ */ cn(
    "pointer-events-none m-0 border-0 bg-transparent p-0",
    "items-center gap-x-2 text-xs text-foreground",
    "hidden pointer-fine:min-sm:[&:popover-open]:flex",
);

const voiceHintKeyClasses = "kbd bg-muted text-muted-fg";

const menuClassNames = {
  root: menuClasses.root,
  header: menuClasses.header,
  separator: menuClasses.separator,
  item: menuClasses.item,
  label: menuClasses.label,
  icon: menuClasses.icon,
  itemText: menuClasses.itemText,
  shortcut: menuClasses.shortcut,
  itemButton: menuItemButtonClasses,
  sub: menuClasses.sub,
  chevron: menuClasses.chevron,
  content: /* @__PURE__ */ cn(popoverClasses.content, "w-80 p-[calc(var(--radius-md)/2)]"),
  menuRoot: menuClasses.root,
} satisfies NonNullable<DropdownMenuProps["classNames"]>;

const actionButtonClasses = /* @__PURE__ */ cn(
    buttonInlineClasses,
    "size-control shrink-0 cursor-pointer rounded-pill text-foreground pure-icon ",
    "enabled:hover:bg-accent enabled:hover:text-accent-fg focus-visible:focus-ring",
);

const submitButtonClasses = /* @__PURE__ */ cn(
    buttonLayoutClasses,
    "size-control shrink-0 cursor-pointer rounded-pill bg-primary text-primary-fg press-frame pure-icon ",
    "enabled:hover:bg-primary-hover focus-visible:focus-ring",
    "disabled:bg-disabled disabled:text-disabled-fg disabled:cursor-not-allowed",
);

const skinClassNames = {
    input: inputBaseClasses,
    toolbar: toolbarClasses,
    leading: slotClasses,
    trailing: slotClasses,
    model: modelTriggerClasses,
    modelText: modelTextClasses,
    recordingWave: recordingWaveClasses,
    attach: actionButtonClasses,
    voice: actionButtonClasses,
    voiceHint: voiceHintClasses,
    voiceHintKey: voiceHintKeyClasses,
    send: submitButtonClasses,
    stop: submitButtonClasses,
    icon: "size-4",
};

export function PromptBar({ className, classNames, styles, ...props }: PromptBarProps) {
    const { root: rootOverride, ...slots } = classNames ?? {};
    return (
        <PromptBarHeadless
            {...props}
            className={/* @__PURE__ */ cn(rootBaseClasses, rootOverride, className)}
            menuClassNames={menuClassNames}
            styles={styles}
            classNames={mergeSlots(skinClassNames, slots)}
        />
    );
}
