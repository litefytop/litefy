"use client";
import * as React from "react";
export interface GroupProps extends Omit<React.ComponentProps<"div">, "className"> {
    className?: string;
}
export function Group(props: GroupProps) {
    return (<div role="group" {...props}/>);
}
