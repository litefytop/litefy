import { ConversationItem as ConversationItemHeadless } from "../components/conversation-item";
import type { ConversationItemProps } from "../components/conversation-item";
import { cn, mergeSlots } from "../utils/cn";

const rootClasses = "grid min-w-0";

const triggerBaseClasses =
  "col-start-1 row-start-1 relative flex min-w-0 flex-col gap-y-0.5 rounded-md " +
  "py-snug ps-3 pe-10 text-left text-foreground " +
  "before:absolute before:inset-y-1 before:start-1 before:w-0.5 before:rounded-sm";

const triggerInteractionClasses = "cursor-pointer motion-frame focus-visible:focus-ring";

const triggerClasses = /* @__PURE__ */ cn(
  triggerBaseClasses,
  triggerInteractionClasses,
  "hover:bg-accent hover:text-accent-fg",
);

const triggerCurrentClasses = /* @__PURE__ */ cn(
  triggerBaseClasses,
  triggerInteractionClasses,
  "text-primary-independent before:bg-column",
);

const triggerDisabledClasses = /* @__PURE__ */ cn(
  triggerBaseClasses,
  "cursor-not-allowed bg-disabled text-disabled-fg",
);

const headerClasses = "flex min-w-0 items-baseline justify-between gap-x-2";
const titleClasses = "min-w-0 truncate text-sm leading-5 font-field";
const timeClasses = "shrink-0 whitespace-nowrap text-xs leading-4 typo-secondary tabular-nums";
const descriptionClasses = "min-w-0 truncate text-xs leading-4 typo-secondary";
const actionClasses =
  "col-start-1 row-start-1 inline-flex shrink-0 items-center justify-self-end self-center me-1";

const skinClassNames = {
  header: headerClasses,
  title: titleClasses,
  time: timeClasses,
  description: descriptionClasses,
  action: actionClasses,
};

export function ConversationItem({
  className,
  classNames,
  styles,
  current = false,
  disabled = false,
  ...props
}: ConversationItemProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  const trigger = disabled ? triggerDisabledClasses : current ? triggerCurrentClasses : triggerClasses;
  return (
    <ConversationItemHeadless
      {...props}
      current={current}
      disabled={disabled}
      className={/* @__PURE__ */ cn(rootClasses, rootOverride, className)}
      classNames={mergeSlots({ ...skinClassNames, trigger }, slots)}
      styles={styles}
    />
  );
}

export type { ConversationItemProps };