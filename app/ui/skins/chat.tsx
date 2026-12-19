import { Chat as ChatHeadless } from "../components/chat";
import type { ChatProps } from "../components/chat";
import { cn, mergeSlots } from "../utils/cn";
import { buttonInlineClasses, buttonVariants } from "./button";

const chatSizeClasses = {
  sm: "max-w-[20rem]",
  md: "max-w-[24rem]",
  lg: "max-w-[28rem]",
  xl: "max-w-[32rem]",
};

const rootClasses = "group/chat flex w-full min-w-0 flex-col gap-y-4";

const listClasses = "m-0 flex list-none flex-col gap-y-4 p-0";

const messageClasses =
  "flex w-full gap-x-3 group/message " +
  "group-data-[align=leftRight]/chat:data-[user=true]:flex-row-reverse";

const mainClasses =
  "flex min-w-0 max-w-full flex-col gap-y-1 items-start " +
  "group-data-[align=leftRight]/chat:data-[user=true]:items-end";

const avatarClasses =
  "mt-0.5 block size-8 shrink-0 overflow-hidden rounded-pill border-hair border-border bg-muted " +
  "object-cover text-center text-sm leading-8 text-muted-fg";

const headerClasses = "flex items-baseline gap-x-2";

const nameClasses = "text-xs leading-4 text-foreground";

const timeClasses = "text-xs leading-4 text-muted-fg";

const contentClasses =
  "flex max-w-full flex-col gap-y-2 text-left text-sm leading-5";

const contentBubbleUserClasses =
  "rounded-xl rounded-br-sm bg-muted text-muted-fg px-3 py-2";

const contentBubbleAssistantClasses =
  "rounded-xl rounded-bl-sm bg-muted text-muted-fg px-3 py-2";

const contentPlainClasses = "text-foreground";

const contentErrorClasses = "text-destructive-independent";

const contentItemClasses = /* @__PURE__ */ cn(
  "min-w-0",
  "[&>img]:max-w-64 [&>img]:rounded-lg [&>img]:border-hair [&>img]:border-border",
  "[&>span]:inline-flex [&>span]:items-center [&>span]:gap-x-1 [&>span]:rounded-md [&>span]:border-hair [&>span]:border-border " +
    "[&>span]:px-2 [&>span]:py-1 [&>p]:m-0",
);

const typingClasses = "flex items-center gap-x-1 py-1";

const typingDotClasses =
  "size-1.5 rounded-pill bg-current motion-safe:animate-pulse";

const actionsClasses =
  "flex items-center gap-x-1 opacity-0 transition-opacity duration-sm " +
  "group-hover/message:opacity-100 focus-within:opacity-100";

const actionClasses = /* @__PURE__ */ cn(
  buttonInlineClasses,
  "h-control cursor-pointer text-foreground p-0 focus-visible:focus-ring pure-icon w-control",
  "data-[active=true]:text-primary-independent data-[active=true]:opacity-100",
);

const hintsClasses = "m-0 flex list-none flex-wrap gap-x-2 gap-y-1 p-0";

const hintClasses =
  /* @__PURE__ */ cn(buttonVariants.outline, "text-sm");

const skinClassNames = {
  root: rootClasses,
  list: listClasses,
  message: messageClasses,
  main: mainClasses,
  avatar: avatarClasses,
  header: headerClasses,
  name: nameClasses,
  time: timeClasses,
  content: contentClasses,
  contentBubbleUser: contentBubbleUserClasses,
  contentBubbleAssistant: contentBubbleAssistantClasses,
  contentPlain: contentPlainClasses,
  contentError: contentErrorClasses,
  contentItem: contentItemClasses,
  typing: typingClasses,
  typingDot: typingDotClasses,
  actions: actionsClasses,
  action: actionClasses,
  hints: hintsClasses,
  hint: hintClasses,
};

export function Chat({ size = "xl", className, classNames, ...props }: ChatProps) {
  const { root: rootOverride, ...slots } = classNames ?? {};
  return (
    <ChatHeadless
      {...props}
      size={size}
      className={/* @__PURE__ */ cn(rootClasses, chatSizeClasses[size], rootOverride, className)}
      classNames={mergeSlots(skinClassNames, slots)}
    />
  );
}
