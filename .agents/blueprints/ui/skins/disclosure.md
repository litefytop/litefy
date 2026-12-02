# Disclosure 皮肤（app/ui/skins/disclosure.tsx）

1. 包装 headless `Disclosure`，导出 `disclosureSkinProps({ disabled, variant })` 供组合皮肤（Filter）注入，同时导出组合件 `Disclosure`（同 NumberRangeInput 包装模式：headless + 皮肤档合并消费方覆盖）。两个变体两套观感，随 `variant` 切换。
2. 变体 default——触发器（`trigger`）：文本按钮档——复用按钮皮肤 `buttonVariants.text` 面 + `flex w-full min-h-control items-center justify-center gap-x-1 rounded-sm text-center text-sm`（用户定 2026-12-02：整行可点、文字居中），无整行框架、无底色，纯文字 + 尾随 chevron；禁用换 `buttonVariants.disabledText`。图标（`icon`）：`size-4 flex-none transition-transform ease-frame duration-md data-[open=true]:rotate-180`；`end` 变体按 headless 发的 `data-placement` 翻转语义：`data-[placement=end]:rotate-180 data-[placement=end][data-open=true]:rotate-0`。内容区（`content`）：`flex flex-col gap-1 pt-1 data-[placement=end]:pb-1 data-[placement=end]:pt-0`——随宿主容器滚动，不做独立滚动区。根为纵向栈（触发钮拉伸占满整行）。
3. 变体 card——根框（`<details>`）：与 collapse 根框同形——纵向栈、`group` 标记、`rounded-md` 圆角 + `border-frame` 描边 + `bg-accent` 凸起档背景色配 `text-accent-fg` + `shadow-surface` 阴影。触发行（`trigger` 槽落 `<summary>`）：`min-h-control` 命中，两端对齐，`px-3 py-3`，`text-sm` + label 字体档；去除原生 marker（`list-none` + `[&::-webkit-details-marker]:hidden`）；仅收起态接 hover（`group-not-open:hover` 吃 `hover` 背景档并写配对前景 `hover-fg`）——展开的行头不吃悬停染色；`focus-visible:focus-ring` 焦点环。icon 盒：`size-4`，`group-open:-rotate-180` 随原生 open 态翻转（纯 CSS，零 JS）。内容体（`content` 槽）：`border-t-hair` 上分隔 + `p-4` 内边距，`text-sm` + 正文行高。禁用态：根换禁用背景色与禁用文字色、阴影保持 `shadow-surface` 不新增；summary 禁止光标且不保留 hover / focus-visible 染色；content 禁用文字色；icon 保留开合几何。
4. 开合过渡仅 default 变体有（grid 动画）；card 变体为瞬时（原生无过渡）；`::details-content` 渐进增强动画记入待定项，v1 不实现。
5. 专属令牌：无。

## 待定项

- card 变体的 `::details-content` 过渡动画（新 Chromium）：待基线放宽后接入，届时只加皮肤类串，骨架无需改动。
