/* 字形文件：icon-calendar（lucide 面）——由 scripts/gen-icon-glyphs.mjs 依据
   scripts/icon-map.json 生成，请勿手改；改映射请改表后跑 pnpm icons:gen。
   lucide 面：内联 SVG（零 npm 依赖），数据与站点自用字形同源。 */
import type { ComponentProps } from "react";

export function CalendarIcon({ className, children, ...rest }: ComponentProps<"svg">) {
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
      <path d="M8 2v3" />
      <path d="M16 2v3" />
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M3 9h18" />
      {children}
    </svg>
  );
}
