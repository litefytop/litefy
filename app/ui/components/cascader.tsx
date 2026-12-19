"use client";
import * as React from "react";
import { ChevronRightIcon } from "../icons/icon-chevron-right";
import { ListBox, stepListBoxIndex, type ListBoxClassNames } from "./listbox";
import { PopoverContent } from "./popover";
import { FieldShell, useFieldIds, type FieldClassNames, type FieldLabelPlacement } from "./field";
export interface CascaderClassNames {
    root?: string;
    breadcrumb?: string;
    trigger?: string;
    chevron?: string;
    menu?: string;
    option?: string;
    list?: ListBoxClassNames;
    footer?: string;
    hint?: string;
    hintKey?: string;
}
export type CascaderNode = {
    value: string;
    label: string;
    children?: CascaderNode[];
};
export interface CascaderTriggerProps extends Omit<React.ComponentProps<"button">, "className"> {
    className?: string;
}
export function CascaderTrigger({ ref, ...props }: CascaderTriggerProps) {
    return (<button {...props} ref={ref}/>);
}
export interface CascaderProps extends Omit<React.ComponentProps<"div">, "children" | "className"> {
    tree: CascaderNode[];
    disabled?: boolean;
    width?: string | number;
    className?: string;
    classNames?: CascaderClassNames;
    chevronNode?: React.ReactNode;
    label?: React.ReactNode;
    labelPlacement?: FieldLabelPlacement;
    description?: React.ReactNode;
    invalid?: boolean;
    error?: React.ReactNode;
    fieldClassNames?: FieldClassNames;
    name?: string;
    styles?: {
        root?: React.CSSProperties;
        trigger?: React.CSSProperties;
        menu?: React.CSSProperties;
    };
}
export function Cascader({ tree, disabled, width, className, classNames, chevronNode, label, labelPlacement, description, invalid, error, fieldClassNames, name, styles, style, ...props }: CascaderProps) {
    const uid = React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
    const hiddenRef = React.useRef<HTMLInputElement>(null);
    const mountedRef = React.useRef(false);
    const [openLevel, setOpenLevel] = React.useState<number | null>(null);
    const [path, setPath] = React.useState<CascaderNode[]>([]);
    const [selected, setSelected] = React.useState<CascaderNode | null>(null);
    React.useEffect(() => {
        if (!mountedRef.current) {
            mountedRef.current = true;
            return;
        }
        if (name)
            hiddenRef.current?.dispatchEvent(new CustomEvent("change", { bubbles: true, detail: selected?.value }));
    }, [selected, name]);
    const triggerRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const levels = React.useMemo(() => [{ items: tree, id: "root" }, ...path.map((node) => ({ items: node.children ?? [], id: node.value }))], [path, tree]);
    const [highlights, setHighlights] = React.useState<Record<number, number | null>>({});
    const highlightAt = (level: number, length: number) => {
        const value = highlights[level];
        return value === undefined || value === null || value >= length ? null : value;
    };
    const pendingFocus = React.useRef<number | null>(null);
    const requestFocus = (crumb: number) => {
        pendingFocus.current = Math.max(0, crumb);
    };
    React.useEffect(() => {
        if (pendingFocus.current === null)
            return;
        const frame = requestAnimationFrame(() => {
            const target = pendingFocus.current;
            if (target === null)
                return;
            pendingFocus.current = null;
            for (let crumb = target; crumb >= 0; crumb--) {
                const element = triggerRefs.current[crumb];
                if (element?.isConnected) {
                    element.focus();
                    return;
                }
            }
        });
        return () => cancelAnimationFrame(frame);
    });
    const handleTriggerClick = (index: number) => {
        if (disabled)
            return;
        setPath((prev) => prev.slice(0, index));
        setSelected(null);
        setOpenLevel((prev) => (prev === index ? null : index));
        requestFocus(index - 1);
    };
    const handleTriggerKeyDown = (index: number) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (disabled || e.defaultPrevented)
            return;
        const drive = openLevel === index + 1 ? index + 1 : index;
        const items = levels[drive]?.items ?? [];
        const open = openLevel === drive;
        const highlight = highlightAt(drive, items.length);
        const openAt = (level: number, seed: 1 | -1 | null) => {
            setPath((prev) => prev.slice(0, level));
            setSelected(null);
            setOpenLevel(level);
            requestFocus(level - 1);
            if (seed !== null)
                setHighlights((prev) => ({ ...prev, [level]: stepListBoxIndex(levels[level]?.items.length ?? 0, null, seed) }));
        };
        switch (e.key) {
            case "ArrowDown":
            case "ArrowUp": {
                e.preventDefault();
                const delta = e.key === "ArrowDown" ? 1 : -1;
                if (open)
                    setHighlights((prev) => ({ ...prev, [drive]: stepListBoxIndex(items.length, highlight, delta) }));
                else
                    openAt(index, delta);
                return;
            }
            case "Enter":
            case " ": {
                e.preventDefault();
                const node = highlight === null ? undefined : items[highlight];
                if (open && node)
                    handleSelect(node, drive);
                else if (open)
                    setOpenLevel(null);
                else
                    openAt(index, null);
                return;
            }
            case "ArrowRight": {
                const node = highlight === null ? undefined : items[highlight];
                if (open && node) {
                    e.preventDefault();
                    handleSelect(node, drive);
                }
                return;
            }
            case "ArrowLeft": {
                if (drive === 0)
                    return;
                e.preventDefault();
                setPath((prev) => prev.slice(0, drive - 1));
                setSelected(null);
                setOpenLevel(drive - 1);
                requestFocus(drive - 2);
                return;
            }
            case "Escape":
                if (!open)
                    return;
                e.preventDefault();
                setOpenLevel(null);
                return;
            case "Tab":
                setOpenLevel(null);
        }
    };
    const handleSelect = (node: CascaderNode, level: number) => {
        if (disabled)
            return;
        const branch = (node.children?.length ?? 0) > 0;
        setPath((prev) => (branch ? [...prev.slice(0, level), node] : prev.slice(0, level)));
        if (branch) {
            setOpenLevel(level + 1);
        }
        else {
            setSelected(node);
            setOpenLevel(null);
        }
        requestFocus(level);
    };
    const handlePanelKeyDown = (level: number) => (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (disabled || e.defaultPrevented)
            return;
        if (e.key === "Escape") {
            e.preventDefault();
            setOpenLevel(null);
            requestFocus(level - 1);
            return;
        }
        if (e.key === "ArrowLeft") {
            if (level > 0) {
                e.preventDefault();
                setPath((prev) => prev.slice(0, level - 1));
                setSelected(null);
                setOpenLevel(level - 1);
                requestFocus(level - 2);
            }
            return;
        }
        if (e.key === "ArrowRight") {
            const highlighted = e.currentTarget.querySelector<HTMLElement>("[data-highlighted='true']");
            if (!highlighted)
                return;
            const index = Number(highlighted.id.slice(highlighted.id.lastIndexOf("-") + 1));
            const node = levels[level].items[index];
            if (node) {
                e.preventDefault();
                handleSelect(node, level);
            }
        }
    };
    const cols = Math.max(1, path.length + (selected ? 1 : 0));
    const trigger = (<div className={classNames?.breadcrumb} style={{ display: "inline-grid", gridTemplateColumns: `repeat(${cols}, minmax(64px, 1fr))`, alignItems: "center" }}>
      {path.length === 0 ? (<CascaderTrigger disabled={disabled} ref={(el) => { if (el) triggerRefs.current[0] = el; }} aria-expanded={openLevel === 0} aria-label={typeof label === "string" ? label : undefined} onClick={() => handleTriggerClick(0)} onKeyDown={handleTriggerKeyDown(0)} style={styles?.trigger} className={classNames?.trigger}/>) : (<>
          {path.map((node, i) => (<span key={node.value} className="flex min-w-0 items-center overflow-hidden">
              {i > 0 && (chevronNode ?? <ChevronRightIcon className={classNames?.chevron} aria-hidden/>)}
              <CascaderTrigger disabled={disabled} ref={(el) => { if (el) triggerRefs.current[i] = el; }} aria-expanded={openLevel === i} onClick={() => handleTriggerClick(i)} onKeyDown={handleTriggerKeyDown(i)} style={styles?.trigger} className={classNames?.trigger}>
                {node.label}
              </CascaderTrigger>
            </span>))}
          {selected && (<span className="flex min-w-0 items-center overflow-hidden">
              {chevronNode ?? <ChevronRightIcon className={classNames?.chevron} aria-hidden/>}
              <CascaderTrigger disabled={disabled} ref={(el) => { if (el) triggerRefs.current[path.length] = el; }} aria-expanded={openLevel === path.length} aria-current="step" onClick={() => handleTriggerClick(path.length)} onKeyDown={handleTriggerKeyDown(path.length)} style={styles?.trigger} className={classNames?.trigger}>
                {selected.label}
              </CascaderTrigger>
            </span>)}
        </>)}
    </div>);
    const panels = levels.map(({ items, id }, level) => {
        const isOpen = !disabled && openLevel === level;
        return (<PopoverContent key={id} open={isOpen} autofocus={false} restoreFocus onOpenChange={(v) => {
                if (!v)
                    setOpenLevel(null);
            }} anchorName={`--cascader-${uid}-root`} placement={{ matchWidth: true }} onKeyDown={handlePanelKeyDown(level)} className={classNames?.menu} style={styles?.menu}>
        <ListBox items={items} highlightIndex={highlightAt(level, items.length)} onHighlightChange={(next) => setHighlights((prev) => ({ ...prev, [level]: next }))} classNames={classNames?.list} renderItem={(node) => (<span className={classNames?.option}>
              <span>{node.label}</span>
              {node.children?.length ? (chevronNode ?? <ChevronRightIcon className={classNames?.chevron} aria-hidden/>) : null}
            </span>)} getKey={(node) => node.value} onSelect={(node) => handleSelect(node, level)} />
        {items.length > 0 && (<div data-hint-footer="" aria-hidden className={classNames?.footer}>
            <span data-hint="" className={classNames?.hint}>
              <kbd data-hint-key="" className={classNames?.hintKey}>↑</kbd>
              <kbd data-hint-key="" className={classNames?.hintKey}>↓</kbd>
              <span>Move</span>
            </span>
            <span data-hint="" className={classNames?.hint}>
              <kbd data-hint-key="" className={classNames?.hintKey}>↵</kbd>
              <span>Select</span>
            </span>
            <span data-hint="" className={classNames?.hint}>
              <kbd data-hint-key="" className={classNames?.hintKey}>←</kbd>
              <span>Back</span>
            </span>
            <span data-hint="" className={classNames?.hint}>
              <kbd data-hint-key="" className={classNames?.hintKey}>esc</kbd>
              <span>Close</span>
            </span>
          </div>)}
      </PopoverContent>);
    });
    const ids = useFieldIds(props.id);
    const describedBy = error ? ids.alertId : description !== undefined ? ids.hintId : props["aria-describedby"];
    return (<>
      {name && <input type="hidden" ref={hiddenRef} name={name} value={selected?.value ?? ""}/>}
      <FieldShell
        {...props}
        id={ids.id}
        htmlFor={ids.id}
        labelId={ids.labelId}
        hintId={ids.hintId}
        alertId={ids.alertId}
        label={label}
        labelPlacement={labelPlacement}
        description={description}
        error={error}
        invalid={invalid}
        fieldClassNames={fieldClassNames}
        aria-describedby={describedBy}
        data-disabled={disabled || undefined}
        aria-disabled={disabled || undefined}
        data-anchor-name={`--cascader-${uid}-root`}
        disabled={disabled}
        focused={openLevel !== null || path.length > 0}
        filled={path.length > 0}
        className={[classNames?.root, className].filter(Boolean).join(" ") || undefined}
        style={{ ...(width === undefined ? {} : { maxWidth: `min(100%, ${typeof width === "number" ? `${width}px` : width})` }), ...styles?.root, ...style }}
      >
        {trigger}
      </FieldShell>
      {panels}
    </>);
}
