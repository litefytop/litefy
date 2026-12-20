# Collapse 皮肤（app/ui/skins/collapse.tsx）

做什么：Collapse 皮肤——变体 `variant: "bordered" | "borderless"`，默认 bordered：bordered 根框为纵向栈，`rounded-md` + `border-frame` + `bg-background` 配 `text-foreground`（见 `schemes/elevation.md`）+ `shadow-surface`；borderless 去除框体装饰，仅保留纵向栈与 `group` 标记（供 `group-open` 等状态选择器）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`
- [collapse](../components/collapse.md) — 使用其 `Collapse`、`CollapseProps`

## 步骤

1. 变体：同「做什么」；两种变体都带 `group` 标记，chevron 与面板经 `group-data-[duration=*]` 读业务时长档。
2. 触发行：`min-h-control` 命中，左对齐、文案左对齐（不做居中），图标紧跟文案以 `gap-x-2` 相接（不两端分推），`px-3 py-3`，`text-sm` + `font-label tracking-label case-label`；不挂任何悬停染色（文本型触发行只保留 `cursor-pointer` 与 `focus-visible:focus-ring`）；`reverse` 的面板在上、触发器在下由骨架排 DOM，皮肤间距与图标顺序不变。
3. chevron：`size-4`，随 `direction` 换语义——`down`（默认）展开转 -180°（`data-[open=true]`）；`up` 基础态 +180°、展开归零；时长随业务档（`duration-md` 兜底、`group-data-[duration=*]` 覆写）。
4. 面板：`grid-template-rows` 过渡展开（`ease-frame`，时长随业务档）；边方向随 `direction` 切换。
5. 内容体：`p-4` + 底色方案自答 + `text-sm` + `leading-body` + `font-medium`；bordered 下 `down` 用 `border-t-hair` 上分隔、`up` 用 `border-b-hair` 下分隔（`border-border`），borderless 不挂分隔边。
6. 共享类串：导出 `collapseFrameClasses`（bordered 根框骨架串，不含阴影）、`collapseRootClasses`（根框串 + `shadow-surface`）、`collapseRootDisabledClasses`、`collapseBorderlessRootClasses`、`collapseItemClasses`（条目并入外根：`rounded-none border-0` + `not-last:border-b-hair`、末项无线）、`collapseDisabledItemClasses`、`collapsePartClasses(direction, borderless)` 与 `collapseDisabledPartClasses(direction, borderless)`（触发行 / chevron / 面板 / 内容体四槽）供 CollapseGroup / Disclosure 复用；面层阴影只归外根。
7. 禁用态：bordered 根使用禁用背景色与禁用文字色，阴影保持 `shadow-surface`，不新增禁用阴影；trigger 禁止光标且不保留 hover / focus-visible 染色；body 使用禁用文字色；面板与 chevron 保留开合几何。
8. 专属令牌：无。