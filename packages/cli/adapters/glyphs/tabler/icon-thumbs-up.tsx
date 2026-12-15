/* 字形文件：icon-thumbs-up（tabler 面）——由 scripts/gen-icon-glyphs.mjs 依据
   scripts/icon-map.json 生成，请勿手改；改映射请改表后跑 pnpm icons:gen。
   来源：@tabler/icons-react 的 IconThumbUp。默认 16px（三库同尺寸），调用方传 size 即覆盖。 */
import { IconThumbUp } from "@tabler/icons-react";
import type { ComponentProps } from "react";

export function ThumbsUpIcon({ children, ...rest }: ComponentProps<typeof IconThumbUp>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <IconThumbUp
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </IconThumbUp>
  );
}
