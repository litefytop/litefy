# Disclosure 皮肤（app/ui/skins/disclosure.tsx）

做什么：Disclosure 皮肤——包装 headless `Disclosure` 与 headless `DisclosureGroup`，导出组合件 `Disclosure` / `DisclosureGroup`（headless + 皮肤档合并消费方覆盖）。

## 组合

- [button](./button.md) — 使用其 `buttonDisabledTextFaceClasses`、`buttonTextFaceClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [collapse](./collapse.md) — 使用其 `collapseBorderlessRootClasses`、`collapseDisabledItemClasses`、`collapseFrameClasses`、`collapseItemClasses` 等
- [disclosure](../components/disclosure.md) — 使用其 `Disclosure`、`DisclosureGroup`、`DisclosureGroupProps`、`DisclosureProps`

## 步骤

1. 包装 headless 两件，导出组合件；变体随 `variant`（`"bordered" | "borderless"`，默认 bordered；Disclosure 收敛为原生 details 实现）。
2. bordered——根框：与 collapse 根框同形（`collapseRootClasses`，禁用换 `collapseRootDisabledClasses`）——纵向栈、`group` 标记、`rounded-md` + `border-frame` + `bg-background` + `shadow-surface`。触发行（`trigger` 槽落 `<summary>`）：`min-h-control`，两端对齐、文案左对齐，`px-3 py-3`，`text-sm` + label 字体档；去除原生 marker（`list-none` + `[&::-webkit-details-marker]:hidden`）；仅收起态接 hover（`group-not-open:hover` 吃 `accent` 背景档并写 `accent-fg`）；`focus-visible:focus-ring`。icon：`size-4`，`down` 用 `group-open:-rotate-180` 随原生 open 态翻转，`up` 基础态 +180°、`group-open:rotate-0`。内容体（`body` 槽）：`down` 用 `border-t-hair` 上分隔、`up` 用 `border-b-hair` 下分隔 + `p-4` + 正文排版。
3. borderless——根为 `collapseBorderlessRootClasses`；触发行复用按钮文本档 `buttonTextFaceClasses`（悬停下划线）+ 左对齐、图标紧跟文案（`justify-start gap-x-2`，`px-2`、`min-h-control`），禁用换 `buttonDisabledTextFaceClasses`；内容体无分隔边，`down` 为 `px-2 pb-2`、`up` 为 `px-2 pt-2`，随宿主容器滚动。
4. 组：`DisclosureGroup` 外根引 `collapseRootClasses` / `collapseBorderlessRootClasses`，条目引 `collapseFrameClasses` + `collapseItemClasses`（bordered；条目不带阴影、条目间下分隔，禁用条目叠 `collapseDisabledItemClasses`），四槽经 `disclosurePartClasses(direction, borderless, disabled)` 取串；borderless 条目不挂框串与分隔。
5. 开合过渡：原生 details 瞬时切换、无动画（骨架镜像态只喂函数槽位与 `data-open`）；`::details-content` 渐进增强动画 v1 不实现。
6. 专属令牌：无。

### 待定项

- 原生 details 的 `::details-content` 过渡动画（新 Chromium）：待基线放宽后接入，届时只加皮肤类串，骨架无需改动。