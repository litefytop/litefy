/* 字形文件：icon-triangle-alert（tabler 面）——由 scripts/gen-icon-glyphs.mjs 依据
   scripts/icon-map.json 生成，请勿手改；改映射请改表后跑 pnpm icons:gen。
   来源：@tabler/icons-react 的 IconAlertTriangle。默认 16px（三库同尺寸），调用方传 size 即覆盖。 */
import { IconAlertTriangle } from "@tabler/icons-react";
import type { ComponentProps } from "react";

export function TriangleAlertIcon({ children, ...rest }: ComponentProps<typeof IconAlertTriangle>) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <IconAlertTriangle
      size={16}
      aria-hidden={!children && !a11y ? "true" : undefined}
      {...rest}
    >
      {children}
    </IconAlertTriangle>
  );
}
