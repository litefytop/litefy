/* 字形文件：icon-list-filter（phosphor 面）——由 scripts/gen-icon-glyphs.mjs 依据
   scripts/icon-map.json 生成，请勿手改；改映射请改表后跑 pnpm icons:gen。
   phosphor 无对应字形，按契约回退内联 lucide 定义（与 lucide 面同源）。 */
import type { ComponentProps } from "react";

export function ListFilterIcon({ className, children, ...rest }: ComponentProps<"svg">) {
  const a11y = "aria-label" in rest || "aria-labelledby" in rest;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={!children && !a11y ? "true" : undefined}
      className={className}
      {...rest}
    >
      <path d="M3 6h18" />
      <path d="M7 12h10" />
      <path d="M10 18h4" />
      {children}
    </svg>
  );
}
