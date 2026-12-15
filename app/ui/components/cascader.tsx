"use client";
import * as React from "react";
import { ChevronRightIcon } from "../icons/icon-chevron-right";
import { ListBox, stepListBoxIndex, type ListBoxClassNames } from "./listbox";
import { PopoverContent } from "./popover";
import { Field } from "./field";
import { FormField, type FieldClassNames, type FieldValidateResult } from "./form-field";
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
    description?: React.ReactNode;
    validate?: (value: string) => FieldValidateResult | Promise<FieldValidateResult>;
    validateTrigger?: "submit" | "change" | "blur";
    fieldClassNames?: FieldClassNames;
    name?: string;
    styles?: {
        root?: React.CSSProperties;
        trigger?: React.CSSProperties;
        menu?: React.CSSProperties;
    };
}
export function Cascader({ tree, disabled, width, className, classNames, chevronNode, label, description, validate, validateTrigger, fieldClassNames, name, styles, style, ...props }: CascaderProps) {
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
        /* 隐藏域变化要自己派 change，字段机制靠它重验（与 Select 同款） */
        if (name)
            hiddenRef.current?.dispatchEvent(new CustomEvent("change", { bubbles: true, detail: selected?.value }));
    }, [selected, name]);
    const triggerRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
    const levels = React.useMemo(() => [{ items: tree, id: "root" }, ...path.map((node) => ({ items: node.children ?? [], id: node.value }))], [path, tree]);
    /* 每层高亮由触发钮驱动（用户定 2026-12-12：触发钮是焦点主，面板不再抢焦点）：
       层级作键，指针接管与键盘走同一个索引；项目换树后旧索引越界的，读数时按 null 兜底 */
    const [highlights, setHighlights] = React.useState<Record<number, number | null>>({});
    const highlightAt = (level: number, length: number) => {
        const value = highlights[level];
        return value === undefined || value === null || value >= length ? null : value;
    };
    /* 焦点永远回到「驱动面板的那枚面包屑」（用户定 2026-12-12）：面板 L 挂在面包屑 L-1 上（L 为 0 时挂空态触发钮），
       所以进下级落新面包屑、选完叶子落已选面包屑、← 退级落上一级；目标按钮随渲染卸载时向下探到最近的可聚焦面包屑，
       焦点不会掉到 body */
    const pendingFocus = React.useRef<number | null>(null);
    const requestFocus = (crumb: number) => {
        pendingFocus.current = Math.max(0, crumb);
    };
    React.useEffect(() => {
        if (pendingFocus.current === null)
            return;
        /* 一次交互可能拆成多个提交（面板开合与面包屑重挂不总在同一提交里），
           焦点放到下一帧再打分，取到的才是最终 DOM，不会落在已卸载的旧触发钮上 */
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
    /* 点面包屑即重选该级：path 截到它、面板换成同级的兄弟列表；被点的按钮随截断卸载，焦点交给上一枚 */
    const handleTriggerClick = (index: number) => {
        if (disabled)
            return;
        setPath((prev) => prev.slice(0, index));
        setSelected(null);
        setOpenLevel((prev) => (prev === index ? null : index));
        requestFocus(index - 1);
    };
    /* 触发钮是焦点主（用户定 2026-12-12）：面板不抢焦点，键位全在触发钮上，与 Combobox / Select 同一套。
       面包屑 i 驱动「它下面那层面板」——i+1 已展开就操作 i+1（选完分支焦点落在新面包屑，再按 ↓ 直接在这一级走），
       否则操作 i（重选本级）。↑↓ 开面板并移高亮、↵ 选中高亮项（无高亮则开合）、→ 进下级或提交叶子、
       ← 退一级并放弃本级已选、esc 关面板、Tab 放行 */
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
            /* 打开第 level 层面板会把该级面包屑换成兄弟列表（自己卸载自己），焦点交给上一枚 */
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
                /* ← 回上层即放弃本级已选（用户定 2026-12-12）：path 截到上一级、清 selected，
                   面包屑与打开的面板层级始终同一深度 */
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
    /* 选择按「面板层级」定位，不按 path 当前长度（用户定 2026-12-12 修 bug）：← 回上层后 path 仍留深
       层节点，若按 path.length 追加就会在更深的下标处再叠一级，反复 ←/→ 能把 path 叠过树的深度上限；
       按 level 截断后追加，path 长度恒等于所选层级 + 1。空 children 数组按叶子处理，不生成空面板。 */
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
        /* 两种情形落点同一枚面包屑：分支成为 path[level]，叶子成为索引 path.length 的已选面包屑（同样等于 level） */
        requestFocus(level);
    };
    /* 面板级键盘（用户定 2026-12-11）：↑↓ 移高亮与 Enter/Space 选中由内嵌 ListBox 自答；
       → 同 Enter（进下级或提交叶子）；← 回上一层级；Esc 关闭并归还焦点到触发钮 */
    const handlePanelKeyDown = (level: number) => (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (disabled || e.defaultPrevented)
            return;
        if (e.key === "Escape") {
            e.preventDefault();
            setOpenLevel(null);
            /* 面板 L 的归属面包屑是 L-1（L 为 0 时是空态触发钮） */
            requestFocus(level - 1);
            return;
        }
        if (e.key === "ArrowLeft") {
            if (level > 0) {
                e.preventDefault();
                /* ← 回上层即放弃本级已选（用户定 2026-12-12）：path 截到上一级、清 selected，
                   面包屑与打开的面板层级始终同一深度 */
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
    /* 字段机制（用户定 2026-12-12）：与其他选择器同一套——`label` / `description` / `validate` 任一存在即组装
       FormField，字段框由 Field 承担（`role="group"` + 浮动标签），聚焦样式也只由 Field 绘制；
       面板是字段框的兄弟节点，不参与字段布局。 */
    const composeBody = (field?: { id: string; describedBy: string | undefined; invalid: boolean; label?: React.ReactNode; labeled?: boolean }) => (<>
      {name && <input type="hidden" ref={hiddenRef} name={name} value={selected?.value ?? ""}/>}
      <Field
        {...props}
        id={field?.id ?? props.id}
        aria-describedby={field?.describedBy ?? props["aria-describedby"]}
        data-disabled={disabled || undefined}
        aria-disabled={disabled || undefined}
        data-invalid={field?.invalid || undefined}
        data-anchor-name={`--cascader-${uid}-root`}
        disabled={disabled}
        invalid={field?.invalid}
        focused={openLevel !== null || path.length > 0}
        filled={path.length > 0}
        label={field?.labeled ? field.label : label ?? undefined}
        classNames={{ label: field?.labeled ? undefined : fieldClassNames?.label }}
        className={[classNames?.root, className].filter(Boolean).join(" ") || undefined}
        style={{ ...(width === undefined ? {} : { maxWidth: `min(100%, ${typeof width === "number" ? `${width}px` : width})` }), ...styles?.root, ...style }}
      >
        {trigger}
      </Field>
      {panels}
    </>);
    if (description === undefined && validate === undefined) {
        return composeBody();
    }
    return (<FormField name={name ?? ""} label={label} description={description} validate={validate} validateTrigger={validateTrigger} fieldClassNames={fieldClassNames}>
      {(field) => composeBody({ id: field.id, describedBy: field.describedBy, invalid: field.invalid, label: field.label, labeled: field.labeled })}
    </FormField>);
}
