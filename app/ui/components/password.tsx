"use client";
import * as React from "react";
import { EyeIcon } from "../icons/icon-eye";
import { EyeOffIcon } from "../icons/icon-eye-off";
import { FieldShell, useFieldIds, type FieldClassNames, type FieldLabelPlacement, type FieldShellProps } from "./field";
import { TooltipContent, useTooltipWiring } from "./tooltip";
export type PasswordFieldProps = FieldShellProps;
export function PasswordField(props: PasswordFieldProps) {
    return <FieldShell {...props}/>;
}
export interface PasswordRootProps extends Omit<React.ComponentProps<"input">, "type" | "className"> {
    className?: string;
    visible?: boolean;
}
export function PasswordRoot({ className, visible, ...props }: PasswordRootProps) {
    const autoId = React.useId();
    const id = props.id ?? autoId;
    return (<input {...props} id={id} type={visible ? "text" : "password"} className={className}/>);
}
export interface PasswordToggleProps extends Omit<React.ComponentProps<"button">, "className"> {
    className?: string;
    visible?: boolean;
    classNames?: {
        icon?: string;
    };
}
export function PasswordToggle({ className, visible, children, classNames, ...props }: PasswordToggleProps) {
    return (<button data-field-trailing="" {...props} type="button" tabIndex={-1} aria-pressed={visible} aria-label={visible ? "Hide password" : "Show password"} className={className}>
      {children ?? (visible ? <EyeOffIcon className={classNames?.icon}/> : <EyeIcon className={classNames?.icon}/>)}
    </button>);
}
export interface PasswordProps extends Omit<PasswordRootProps, "className" | "visible"> {
    visible?: boolean;
    defaultVisible?: boolean;
    onVisibleChange?: (visible: boolean) => void;
    invalid?: boolean;
    label?: React.ReactNode;
    labelPlacement?: FieldLabelPlacement;
    description?: React.ReactNode;
    error?: React.ReactNode;
    fieldClassNames?: FieldClassNames;
    className?: string;
    classNames?: {
        root?: string;
        toggle?: string;
        toggleIcon?: string;
        hint?: string;
        hintKey?: string;
    };
    styles?: {
        root?: React.CSSProperties;
        toggle?: React.CSSProperties;
        hint?: React.CSSProperties;
        hintKey?: React.CSSProperties;
    };
}
export const Password = ({ className, style, visible: controlledVisible, defaultVisible = false, onVisibleChange, invalid, error, disabled, label, labelPlacement, description, fieldClassNames, classNames, styles, ...props }: PasswordProps) => {
    const [uncontrolledVisible, setVisible] = React.useState(defaultVisible);
    const isControlled = controlledVisible !== undefined;
    const visible = isControlled ? controlledVisible : uncontrolledVisible;
    const handleToggle = () => {
        const next = !visible;
        if (!isControlled)
            setVisible(next);
        onVisibleChange?.(next);
    };
    const controlOnlyRef = React.useRef(false);
    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        props.onKeyDown?.(e);
        if (e.defaultPrevented)
            return;
        if (e.key === "Control")
            controlOnlyRef.current = true;
        else
            controlOnlyRef.current = false;
    };
    const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
        props.onKeyUp?.(e);
        if (e.defaultPrevented)
            return;
        if (e.key === "Control" && controlOnlyRef.current) {
            controlOnlyRef.current = false;
            if (!disabled)
                handleToggle();
        }
    };
    const uid = React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
    const hintId = `hint-${uid}`;
    const hintAnchor = `--hint-${uid}`;
    const hintWiring = useTooltipWiring({ popoverId: hintId, anchorName: hintAnchor, delay: 0 });
    const ids = useFieldIds(props.id);
    const describedBy =
        [error ? ids.alertId : description !== undefined ? ids.hintId : undefined, hintId, props["aria-describedby"]]
            .filter(Boolean)
            .join(" ") || undefined;
    const [uncontrolledFilled, setUncontrolledFilled] = React.useState(
        () => String(props.defaultValue ?? "").length > 0,
    );
    const filled = props.value !== undefined ? String(props.value).length > 0 : uncontrolledFilled;
    const handleInput: React.InputEventHandler<HTMLInputElement> = (event) => {
        setUncontrolledFilled(event.currentTarget.value.length > 0);
        props.onInput?.(event);
    };
    return (<PasswordField
      htmlFor={ids.id}
      labelId={ids.labelId}
      hintId={ids.hintId}
      alertId={ids.alertId}
      label={label}
      labelPlacement={labelPlacement}
      description={description}
      error={error}
      invalid={invalid}
      required={props.required}
      fieldClassNames={fieldClassNames}
      disabled={disabled}
      filled={filled}
      suffix={<PasswordToggle visible={visible} disabled={disabled} onClick={handleToggle} className={classNames?.toggle} style={styles?.toggle} classNames={{ icon: classNames?.toggleIcon }}/>}
      className={className} style={style}
    >
      <PasswordRoot {...props} onInput={handleInput} disabled={disabled} visible={visible} id={ids.id} placeholder={label !== undefined && labelPlacement !== "top" ? undefined : props.placeholder} autoComplete={props.autoComplete ?? "current-password"} aria-invalid={invalid || undefined} aria-describedby={describedBy} onKeyDown={handleKeyDown} onKeyUp={handleKeyUp} onFocus={(event) => {
        props.onFocus?.(event);
        if (event.currentTarget.matches(":focus-visible"))
            hintWiring.focus();
    }} onBlur={(event) => {
        props.onBlur?.(event);
        hintWiring.blur();
    }} className={classNames?.root} style={styles?.root}/>
      <span aria-hidden data-anchor-name={hintAnchor} className="pointer-events-none absolute right-0 top-0 size-0"/>
      <TooltipContent id={hintId} anchorName={hintAnchor} delay={0} data-float-side="top" data-float-align="end" data-float-gap={8} className={classNames?.hint} style={styles?.hint}>
        <kbd className={classNames?.hintKey} style={styles?.hintKey}>
          Ctrl
        </kbd>
      </TooltipContent>
    </PasswordField>);
};
