import * as React from "react";
import { cn } from "../utils/cn";

type ContentSize = "sm" | "md" | "lg" | "xl";

const contentSizeClasses: Record<ContentSize, string> = {
  sm: "max-w-[20rem]",
  md: "max-w-[24rem]",
  lg: "max-w-[28rem]",
  xl: "max-w-[32rem]",
};

export interface CardProps extends Omit<React.ComponentProps<"div">, "className"> {
  size?: ContentSize;
  className?: string;
  classNames?: {
    inner?: string;
  };
}

export interface CardButtonProps extends Omit<React.ComponentProps<"button">, "className"> {
  size?: ContentSize;
  className?: string;
}

export const cardClasses =
  "block w-full min-w-0 rounded-lg bg-card text-card-foreground border-frame border-border shadow-block";

export const cardInnerClasses: Record<ContentSize, string> = {
  sm: "flex flex-col gap-3 p-3",
  md: "flex flex-col gap-4 p-6",
  lg: "flex flex-col gap-5 p-6",
  xl: "flex flex-col gap-6 p-8",
};

export const cardButtonClasses = /* @__PURE__ */ cn(
  "w-full cursor-pointer text-left [font:inherit] motion-frame",
  "hover:lift hover:shadow-block-hover focus-visible:focus-ring active:crush active:shadow-frame-active",
  "data-[variant=text]:bg-transparent data-[variant=text]:border-transparent data-[variant=text]:shadow-none",
  "hover:data-[variant=text]:border-border",
);

const cardButtonPadClasses: Record<ContentSize, string> = {
  sm: "p-3",
  md: "p-6",
  lg: "p-6",
  xl: "p-8",
};

export function Card({ size = "md", className, classNames, children, ...props }: CardProps) {
  return (
    <div {...props} className={/* @__PURE__ */ cn(cardClasses, contentSizeClasses[size], className)}>
      <div className={/* @__PURE__ */ cn(cardInnerClasses[size], classNames?.inner)}>{children}</div>
    </div>
  );
}

export function CardButton({ type = "button", size = "md", className, ...props }: CardButtonProps) {
  return <button {...props} type={type} className={/* @__PURE__ */ cn(cardClasses, contentSizeClasses[size], cardButtonPadClasses[size], cardButtonClasses, className)} />;
}
