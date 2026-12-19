# Popover 皮肤（app/ui/skins/popover.tsx）

做什么：Popover 皮肤——直接叠 `buttonVariants.outline`——按钮形披露不重述按钮框；触发串模块层含 `pure-icon` 类（文字 / 纯图标双形态共串，属性 gating）；纯图标触发件由消费方显式传 `data-pure-icon` 唤起方型形态（`aspect-square` + 内距清零），消费方不手补 `px-0`。

## 组合

- [button](./button.md) — 使用其 `buttonVariants`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [popover](../components/popover.md) — 使用其 `Popover`、`PopoverProps`

## 步骤

1. 触发件：直接叠 `buttonVariants.outline`；触发串模块层含 `pure-icon` 类；纯图标触发件由消费方显式传 `data-pure-icon`；触发件只有一档（读 `--height-control`），不设紧凑变体；紧凑由面板的 `density-compact` 作用域承担。
2. 内容面板两层：外壳 `w-fit min-w-0 max-w-[min(20rem,calc(100vw_-_1rem))] max-h-96 overflow-hidden rounded-md border-frame border-border bg-background text-base leading-relaxed shadow-elevated` 负责封顶与圆角裁剪、自身不滚；外壳内由皮肤渲染滚动视口 `max-h-[inherit] overflow-auto` 包住 children——视口上限继承外壳档位，消费方对外壳的 `max-h-*` 覆写自动传导。圆角归外壳、滚动归视口，滚动条两端被外壳圆角裁掉。
3. 容器零内边距：外壳 padding 计入 `max-h`，内容 padding 由消费者写在视口内的内容 wrapper 上。面板串（`content` / 外壳 / `popoverPanelLayoutClasses`）自带 `density-compact` 作用域：`pointer: fine` 下内部控件与派生内距落 32px，触控下失效仍 44px。
4. 组合导出：`popoverClasses`（trigger / content）供自带内容结构的 DropdownMenu / ContextMenu / Cascader 整体取用——浮层配方一处正本；补偿内边距不随配方携带，各消费组件面板串内联 `p-[var(--radius-md)]`（见 `schemes.md`「浮层与面板」第 1 条）；`content` 为单层滚动形态（`overflow-auto` 直挂面板）。`popoverPanelLayoutClasses` 只答外观与内边距，不按 `:has(ol/ul)` 给内嵌列表封高——列表高度由 ListBox 视口自答（用户定 2026-12-18）。
5. 专属令牌：无。

### 待定项

- 单层滚动形态（DropdownMenu / ContextMenu / Cascader 面板）滚动条两端同样顶进圆角缺口，随各自重构接入两层结构。