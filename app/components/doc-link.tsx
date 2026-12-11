import type { ComponentProps } from "react";
import { Link } from "react-router";
import { cn } from "@/ui/utils/cn";

/* 文档导航链接统一装配件（blueprint: site/widgets/doc-link.md）：薄封装
   react-router Link，观感单挂 typo-link——主色、静置无下划线、hover 下划线、
   行尾导航箭头与不内折行全由 utility 承担，本件不写观感类串、不内置图标；
   className 经 cn 并入，供消费方补字号档。 */

export function DocLink({ className, ...rest }: ComponentProps<typeof Link>) {
  return <Link className={cn("typo-link", className)} {...rest} />;
}
