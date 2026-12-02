import { Disclosure as DisclosureHeadless } from "@/ui";
import type { DisclosureProps } from "@/ui";
import { buttonVariants } from "./button";
import { collapseRootClasses } from "./collapse";
import { cn } from "../utils/cn";

/* —— default 变体：文本按钮触发（整行可点、文字居中）+ grid 动画内容区 —— */

const triggerLayoutClasses =
  "flex w-full min-h-control items-center justify-center gap-x-1 rounded-sm text-center text-sm";

const iconClasses =
  "size-4 flex-none transition-transform ease-frame duration-md data-[open=true]:rotate-180 " +
  /* end 变体（触发钮在下、内容向上展开）：收起时指向内容方向（上），展开后翻回向下 */
  "data-[placement=end]:rotate-180 data-[placement=end][data-open=true]:rotate-0";

const contentClasses =
  "flex flex-col gap-1 pt-1 data-[placement=end]:pb-1 data-[placement=end]:pt-0";

export const disclosureClasses = {
  trigger: cn(buttonVariants.text, triggerLayoutClasses),
  triggerDisabled: cn(buttonVariants.disabledText, triggerLayoutClasses),
  icon: iconClasses,
  content: contentClasses,
};

/* —— card 变体：原生 <details> + <summary>，卡片框 + 触发行 + 上分隔内容体 —— */

const nativeSummaryBaseClasses =
  "flex min-h-control list-none items-center justify-between gap-x-2 px-3 py-3 text-left";
const nativeSummaryTextClasses =
  "text-sm font-label leading-label tracking-label case-label [&::-webkit-details-marker]:hidden";
const nativeSummaryClasses = cn(
  nativeSummaryBaseClasses,
  nativeSummaryTextClasses,
  "cursor-pointer group-not-open:hover:bg-hover group-not-open:hover:text-hover-fg focus-visible:focus-ring",
);

const nativeIconClasses =
  "size-4 flex-none transition-transform ease-frame duration-md group-open:-rotate-180";

const nativeContentClasses =
  "border-t-hair border-border p-4 text-sm leading-body font-medium";

const nativePartClasses = {
  trigger: nativeSummaryClasses,
  icon: nativeIconClasses,
  content: nativeContentClasses,
};

const nativeDisabledPartClasses = {
  trigger: cn(
    nativeSummaryBaseClasses,
    nativeSummaryTextClasses,
    "cursor-not-allowed text-disabled-fg focus-visible:focus-ring",
  ),
  icon: nativeIconClasses,
  content: cn(nativeContentClasses, "text-disabled-fg"),
};

export function disclosureSkinProps({
  disabled,
  variant = "default",
}: {
  disabled?: boolean;
  variant?: DisclosureProps["variant"];
} = {}): { className: string; classNames: { trigger: string; icon: string; content: string } } {
  if (variant === "card") {
    return {
      className: collapseRootClasses,
      classNames: disabled
        ? { ...nativeDisabledPartClasses }
        : { ...nativePartClasses },
    };
  }
  return {
    className: "flex flex-col",
    classNames: {
      trigger: disabled ? disclosureClasses.triggerDisabled : disclosureClasses.trigger,
      icon: disclosureClasses.icon,
      content: disclosureClasses.content,
    },
  };
}

export function Disclosure({
  variant,
  className,
  classNames,
  disabled,
  ...props
}: DisclosureProps) {
  const skin = disclosureSkinProps({ disabled, variant });
  return (
    <DisclosureHeadless
      {...props}
      variant={variant}
      disabled={disabled}
      className={cn(skin.className, className)}
      classNames={{
        trigger: cn(skin.classNames.trigger, classNames?.trigger),
        icon: cn(skin.classNames.icon, classNames?.icon),
        content: cn(skin.classNames.content, classNames?.content),
      }}
    />
  );
}
