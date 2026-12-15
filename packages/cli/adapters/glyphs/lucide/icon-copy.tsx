/* 字形文件：icon-copy（lucide 面）——由 scripts/gen-icon-glyphs.mjs 依据
   scripts/icon-map.json 生成，请勿手改；改映射请改表后跑 pnpm icons:gen。
   lucide 面：内联 SVG（零 npm 依赖），数据与站点自用字形同源。 */
import type { ComponentProps } from "react";

export function CopyIcon({ className, children, ...rest }: ComponentProps<"svg">) {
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
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      {children}
    </svg>
  );
}
