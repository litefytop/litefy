"use client";
import * as React from "react";
import { ChevronRight } from "./icon-chevron-right";
import { ListBox, type ListBoxClassNames } from "./listbox";
import { PopoverContent } from "./popover";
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
    placeholder?: string;
    width?: string | number;
    className?: string;
    classNames?: CascaderClassNames;
    chevronNode?: React.ReactNode;
    styles?: {
        root?: React.CSSProperties;
        trigger?: React.CSSProperties;
        menu?: React.CSSProperties;
    };
}
export function Cascader({ tree, disabled, placeholder = "Select your location", width, className, classNames, chevronNode, styles, style, ...props }: CascaderProps) {
    const uid = React.useId().replaceAll(/[^a-zA-Z0-9_-]/gu, "");
    const [openLevel, setOpenLevel] = React.useState<number | null>(null);
    const [path, setPath] = React.useState<CascaderNode[]>([]);
    const [selected, setSelected] = React.useState<CascaderNode | null>(null);
    const triggerRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const levels = React.useMemo(() => [{ items: tree, id: "root" }, ...path.map((node) => ({ items: node.children ?? [], id: node.value }))], [path, tree]);
    const handleTriggerClick = (index: number) => {
        if (disabled)
            return;
        setPath((prev) => prev.slice(0, index));
        setSelected(null);
        setOpenLevel((prev) => (prev === index ? null : index));
    };
    /* 触发钮方向键开面板（用户定 2026-12-11）：与点击同路径截断语义，但不 toggle——
       已展开时 ArrowDown/ArrowUp 保持展开 */
    const handleTriggerKeyDown = (index: number) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
        if (disabled || e.defaultPrevented)
            return;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setPath((prev) => prev.slice(0, index));
            setSelected(null);
            setOpenLevel(index);
        }
    };
    const handleSelect = (node: CascaderNode) => {
        if (disabled) return;
        if (node.children) {
            setPath((prev) => [...prev.slice(0, path.length), node]);
            setOpenLevel(path.length + 1);
        }
        else {
            setSelected(node);
            setOpenLevel(null);
        }
    };
    /* 面板级键盘（用户定 2026-12-11）：↑↓ 移高亮与 Enter/Space 选中由内嵌 ListBox 自答；
       → 同 Enter（进下级或提交叶子）；← 回上一层级；Esc 关闭并归还焦点到触发钮 */
    const handlePanelKeyDown = (level: number) => (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (disabled || e.defaultPrevented)
            return;
        if (e.key === "Escape") {
            e.preventDefault();
            setOpenLevel(null);
            triggerRefs.current[level]?.focus();
            return;
        }
        if (e.key === "ArrowLeft") {
            if (level > 0) {
                e.preventDefault();
                setOpenLevel(level - 1);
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
                handleSelect(node);
            }
        }
    };
    const cols = Math.max(1, path.length + (selected ? 1 : 0));
    const trigger = (<div className={classNames?.breadcrumb} data-placeholder-shown={path.length === 0 || undefined} style={{ display: "inline-grid", gridTemplateColumns: `repeat(${cols}, minmax(64px, 1fr))`, alignItems: "center" }}>
      {path.length === 0 ? (<CascaderTrigger disabled={disabled} ref={(el) => { triggerRefs.current[0] = el; }} aria-expanded={openLevel === 0} onClick={() => handleTriggerClick(0)} onKeyDown={handleTriggerKeyDown(0)} style={styles?.trigger} className={classNames?.trigger}>
          {placeholder}
        </CascaderTrigger>) : (<>
          {path.map((node, i) => (<span key={node.value} className="flex min-w-0 items-center overflow-hidden">
              {i > 0 && (chevronNode ?? <ChevronRight className={classNames?.chevron} aria-hidden/>)}
              <CascaderTrigger disabled={disabled} ref={(el) => { triggerRefs.current[i] = el; }} aria-expanded={openLevel === i} onClick={() => handleTriggerClick(i)} onKeyDown={handleTriggerKeyDown(i)} style={styles?.trigger} className={classNames?.trigger}>
                {node.label}
              </CascaderTrigger>
            </span>))}
          {selected && (<span className="flex min-w-0 items-center overflow-hidden">
              {chevronNode ?? <ChevronRight className={classNames?.chevron} aria-hidden/>}
              <CascaderTrigger disabled={disabled} ref={(el) => { triggerRefs.current[path.length] = el; }} aria-expanded={openLevel === path.length} aria-current="step" onClick={() => handleTriggerClick(path.length)} onKeyDown={handleTriggerKeyDown(path.length)} style={styles?.trigger} className={classNames?.trigger}>
                {selected.label}
              </CascaderTrigger>
            </span>)}
        </>)}
    </div>);
    const panels = levels.map(({ items, id }, level) => {
        const isOpen = !disabled && openLevel === level;
        return (<PopoverContent key={id} open={isOpen} onOpenChange={(v) => {
                if (!v)
                    setOpenLevel(null);
            }} anchorName={`--cascader-${uid}-root`} placement={{ matchWidth: true }} onKeyDown={handlePanelKeyDown(level)} className={classNames?.menu} style={styles?.menu}>
        <ListBox items={items} classNames={classNames?.list} renderItem={(node) => (<span className={classNames?.option}>
              <span>{node.label}</span>
              {node.children && (chevronNode ?? <ChevronRight className={classNames?.chevron} aria-hidden/>)}
            </span>)} getKey={(node) => node.value} onSelect={handleSelect} />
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
    return (<>
      <div {...props} data-disabled={disabled || undefined} aria-disabled={disabled || undefined} data-anchor-name={`--cascader-${uid}-root`} style={{ ...(width === undefined ? {} : { maxWidth: `min(100%, ${typeof width === "number" ? `${width}px` : width})` }), ...styles?.root, ...style }} className={[classNames?.root, className].filter(Boolean).join(" ") || undefined}>
        {trigger}
      </div>
      {panels}
    </>);
}
