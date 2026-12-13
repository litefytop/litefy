# Collapse Group 皮肤（app/ui/skins/collapse-group.tsx）

做什么：Collapse Group 皮肤——包装 headless `CollapseGroup`，复用 collapse 皮肤类串：外根引用 `collapseRootClasses`（带面层阴影）或 `collapseBorderlessRootClasses`（borderless），条目引用 `collapseFrameClasses` + `collapseItemClasses`（不挂阴影），触发行/chevron/面板/内容体四槽经 `collapsePartClasses(direction, borderless)` 取串，禁用态经 `collapseDisabledPartClasses`，不另起串。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [collapse-group](../components/collapse-group.md) — 使用其 `CollapseGroup`、`CollapseGroupProps`
- [collapse](./collapse.md) — 使用其 `collapseBorderlessRootClasses`、`collapseDisabledItemClasses`、`collapseFrameClasses`、`collapseItemClasses` 等

## 步骤

1. 包装 headless `CollapseGroup`，复用 collapse 皮肤类串：外根引用 `collapseRootClasses`（带面层阴影）或 `collapseBorderlessRootClasses`（borderless），条目引用 `collapseFrameClasses` + `collapseItemClasses`（不挂阴影），触发行/chevron/面板/内容体四槽经 `collapsePartClasses(direction, borderless)` 取串，禁用态经 `collapseDisabledPartClasses`，不另起串。
2. 条目：每项叠加 `collapseItemClasses`——框归外根（条目 `rounded-none border-0`），条目间 `not-last:border-b-hair` 下分隔，末项无线；整组的投影只由外根承担，条目不各自带面层阴影；borderless 条目不挂框串与分隔。
3. 方向与变体：`direction` / `variant` 由皮肤解析后按项取槽位串，item 级 `direction` 覆盖组级；`common` 与 item 级 `classNames` / `styles` / `icon` 由皮肤合并（item 优先）后逐项下发。
4. 禁用态：条目叠加 `collapseDisabledItemClasses`（`bg-disabled`），trigger / body 走禁用槽位串；外根保持原有 `shadow-surface`，不新增禁用阴影；禁用态不保留 hover / focus-visible 染色。
5. 专属令牌：无。
