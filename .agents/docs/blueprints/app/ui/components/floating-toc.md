# FloatingToc 骨架（app/ui/components/floating-toc.tsx）

做什么：视口侧缘的浮动目录——纯展示的开合容器；不追踪滚动、不做锚点跳转，活跃状态由外部传入。

## 组合

- [floating-position](../utils/floating-position.md) — 使用其 `FloatingPlacement`
- [popover](./popover.md) — 使用其 `PopoverContent`、`usePopoverTrigger`

## 步骤

### 行为 / 状态

- 导出 `FloatingToc` / `FloatingTocTrigger` / `FloatingTocBar` / `FloatingTocContent` / `FloatingTocItem`：

  ```tsx
  <FloatingToc>
    <FloatingTocTrigger>
      <FloatingTocBar active level={1} />
    </FloatingTocTrigger>
    <FloatingTocContent>
      <FloatingTocItem active level={1}>…</FloatingTocItem>
    </FloatingTocContent>
  </FloatingToc>
  ```

- `FloatingToc` 根：只管开合与上下文，不渲染 DOM；props `placement`（`right` 默认 / `left`）、`triggerMode`（`hover` / `press`，缺省随指针能力）、`open` / `defaultOpen` / `onOpenChange`、`openDelay`（默认 200）/ `closeDelay`（默认 300）；内部跑 `usePopoverTrigger`（hover → mode hover、press → click），上下文下发 `{ placement, open, onOpenChange, triggerProps, contentProps, anchorName, panelId, mode }`。
- 指针能力判定：`useSyncExternalStore` 订阅 `(hover: hover) and (pointer: fine)`，服务端快照 `true`（首帧按桌面渲染）；命中即 hover，否则 press——粗指针一律点开并在面板外点击或点条目时收起，关闭落在 `PopoverContent` → `useFloatingPanel` 的文档 `mousedown`。
- `FloatingTocTrigger`：`<button>` 包裹横条，应用上下文 `triggerProps`，`aria-controls` 指面板、`aria-label` 可配（兜底 "Table of contents"），带 `data-placement` + `data-open`；支持原生 button 属性。
- `FloatingTocBar`：`<span aria-hidden>`；props `active?: boolean`、`level?: number`（1 为顶层，默认 1）；带 `data-active` + `data-depth={level}` + `data-placement`。
- `FloatingTocContent`：复用 `PopoverContent`；`placement` 可覆盖默认推导（根 right → `{ side: left, align: center, gap: -32 }`，left 反向）——负 gap 与皮肤触发器宽度耦合（p-2 内距 16 + 最宽横条 w-4 16），皮肤改触发器内距或横条宽需同步；hover 模式 `autofocus` 关闭；支持原生 div 属性。
- `FloatingTocItem`：`<button type="button">`；props `active?: boolean`、`level?: number`；带 `data-active` + `data-depth={level}`；点击先调用户 `onClick` 再收起面板；支持原生 button 属性。
- 各部件各自收 `className`，皮肤按部件合并。