# Disclosure 皮肤（app/ui/skins/disclosure.tsx）

做什么：Disclosure 皮肤——包装 headless `Disclosure` 与 headless `DisclosureGroup`，导出组合件 `Disclosure` / `DisclosureGroup`（headless + 皮肤档合并消费方覆盖）。

## 组合

- [button](./button.md) — 使用其 `buttonDisabledTextFaceClasses`、`buttonTextFaceClasses`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [collapse](./collapse.md) — 使用其 `collapseBorderlessRootClasses`、`collapseDisabledItemClasses`、`collapseFrameClasses`、`collapseItemClasses` 等
- [disclosure](../components/disclosure.md) — 使用其 `Disclosure`、`DisclosureGroup`、`DisclosureGroupProps`、`DisclosureProps`

## 步骤

1. 包装 headless `Disclosure` 与 headless `DisclosureGroup`，导出组合件 `Disclosure` / `DisclosureGroup`（headless + 皮肤档合并消费方覆盖）。变体随 `variant`（用户定 2026-12-04：`"bordered" | "borderless"`，默认 bordered；原 default/card 变体废弃——Disclosure 收敛为原生 details 实现，borderless 承接原 default 的文本触发观感）。
2. bordered——根框：与 collapse 根框同形（`collapseRootClasses`，禁用换 `collapseRootDisabledClasses`）——纵向栈、`group` 标记、`rounded-md` 圆角 + `border-frame` 描边 + `bg-background` + `shadow-surface`。触发行（`trigger` 槽落 `<summary>`）：`min-h-control` 命中，两端对齐、文案左对齐（不做居中，用户定 2026-12-04），`px-3 py-3`，`text-sm` + label 字体档；去除原生 marker（`list-none` + `[&::-webkit-details-marker]:hidden`）；仅收起态接 hover（`group-not-open:hover` 吃 `accent` 背景档并写配对前景 `accent-foreground`）——展开的行头不吃悬停染色；`focus-visible:focus-ring` 焦点环。icon：`size-4`，随 `direction` 换语义——`down` 用 `group-open:-rotate-180` 随原生 open 态翻转，`up` 基础态 +180°、`group-open:rotate-0`（纯 CSS，零 JS）。内容体（`body` 槽）：`down` 用 `border-t-hair` 上分隔、`up` 用 `border-b-hair` 下分隔 + `p-4` 内边距 + 正文排版。
3. borderless——根为 `collapseBorderlessRootClasses`（纵向栈 + `group` 标记）；触发行复用按钮文本档 `buttonTextFaceClasses`（悬停下划线）+ 两端对齐布局（`px-2`、`min-h-control`、无居中），禁用换 `buttonDisabledTextFaceClasses`；内容体无分隔边，`down` 为 `px-2 pb-2`、`up` 为 `px-2 pt-2`，随宿主容器滚动，不做独立滚动区。
4. 组：headless `DisclosureGroup` 外根引用 `collapseRootClasses` / `collapseBorderlessRootClasses`，条目引用 `collapseFrameClasses` + `collapseItemClasses`（bordered；条目不带阴影，条目间下分隔，禁用条目叠 `collapseDisabledItemClasses`），四槽经 `disclosurePartClasses(direction, borderless, disabled)` 取串；borderless 条目不挂框串与分隔。
5. 开合过渡：原生 details 瞬时切换、无动画（骨架镜像态只喂函数槽位与 `data-open`）；`::details-content` 渐进增强动画记入待定项，v1 不实现。
6. 专属令牌：无。

### 待定项

- 原生 details 的 `::details-content` 过渡动画（新 Chromium）：待基线放宽后接入，届时只加皮肤类串，骨架无需改动。
