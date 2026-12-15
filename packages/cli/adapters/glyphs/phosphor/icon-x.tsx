/* 字形文件：icon-x（phosphor 面）——由 scripts/gen-icon-glyphs.mjs 依据
   scripts/icon-map.json 生成，请勿手改；改映射请改表后跑 pnpm icons:gen。
   来源：@phosphor-icons/react 的 X。默认 16px（三库同尺寸），调用方传 size 即覆盖。 */
import { X } from "@phosphor-icons/react";
import type { ComponentProps } from "react";

export function XIcon({ children, ...rest }: ComponentProps<typeof X>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <X
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </X>
  );
}
