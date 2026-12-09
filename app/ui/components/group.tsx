"use client";
import * as React from "react";

export interface GroupProps extends Omit<React.ComponentProps<"div">, "className"> {
  className?: string;
  [key: `data-${string}`]: string | number | null | undefined | true;
}

export function Group(props: GroupProps) {
  return <div role="group" {...props} />;
}
