/* 字形文件：icon-rotate-ccw（phosphor 面）——由 scripts/gen-icon-glyphs.mjs 依据
   scripts/icon-map.json 生成，请勿手改；改映射请改表后跑 pnpm icons:gen。
   来源：@phosphor-icons/react 的 ArrowCounterClockwise。默认 16px（三库同尺寸），调用方传 size 即覆盖。 */
import { ArrowCounterClockwise } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function RotateCcwIcon({ children, ...rest }: ComponentProps<typeof ArrowCounterClockwise>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <ArrowCounterClockwise
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </ArrowCounterClockwise>
  );
}
