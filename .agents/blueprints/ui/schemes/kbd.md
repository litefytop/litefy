# Kbd 键帽（app/ui/schemes/<slug>/index.css 的 `@utility kbd`）

蓝图：schemes.md rule 8 第 ⑤ 块在本文件展开。

1. 定位：纯样式件不设组件、无导出、无安装——类名即约定（同 typo-* 先例），键名语义由消费方书写的原生 `kbd` 元素自带；共享 `base.css` 声明同构 `@utility kbd`，本体逐字相同、只由数字乘道与令牌 var() 组成，随 `--spacing` 逐案缩放；静态件禁 hover 动效。
2. 形态：行内键帽，Command 皮肤的 `shortcut` 槽直接引用 `kbd` 类（同源单一正本）；法则——凡界面展示键盘按键一律引用 `kbd` 类，禁止手搓键帽样式，现消费方：Command `shortcut` 槽与 footer 键帽（`data-command-hint-key`）、Dialog 关闭键（`data-close-key`）、Select / MultiSelect / Combobox / MultiCombobox / Cascader / FilterCombobox 的 footer 键帽、NativeSelect / Password 浮动键帽、DocsSearchTrigger 的 Ctrl K 角标、Command 演示触发钮 ⌘K；行内贴排 `align-middle`、`h-5 min-w-5` 定档、`px-2 py-0`、圆角固定 `calc(var(--spacing) * 1)`（默认基准 4px）——键帽是对实体键盘的物理拟物，圆角是形体身份不随 `--radius-*` 风格变化（功能性常量，非风格取值）、随 `--spacing` 逐案缩放，`border-frame` + `border-border` 描边、`font-mono text-xs leading-4 font-strong tracking-label`、`shadow-subtle` 托底。
3. 配色不进 utility：`@utility kbd` 只给形体与排版，配色单一正本为 skins/hint.ts 的 `hintKeyClasses`（`"kbd bg-muted text-muted-foreground"`，蓝图 skins/hint.md）——提示性键帽消费槽（各皮肤 `shortcut` / `hintKey` / 关闭键槽）一律引用该串，不再各自写配色串；kbd 是纯静态件、禁 hover 动效（本条第 1 点已有律，用户定 2026-12-07：消费串里不得再挂 `hover:bg-accent hover:text-accent-foreground`）；禁用态另按 `disabled` / `disabled-foreground` 配对。站点层 DocsSearchTrigger 在 `app/components/docs-search.tsx` 就地写全。
4. 提示性键帽车道：快捷键提示类键帽在移动端（粗指针或窄于 40rem）不显形——壳控显隐（`hidden pointer-fine:min-sm:flex` 一类）或键帽元素双隐藏（`pointer-coarse:hidden max-sm:hidden`，显示无关、可直挂 kbd 本体）按 DOM 形态二选一；车道类串正本在 skins/hint.ts（蓝图 skins/hint.md）：面板 footer 车道 `hintFooterClasses`（Command、FilterCombobox、Select、MultiSelect、Combobox、MultiCombobox、Cascader）、浮动键帽车道 `hintFloatClasses`（Password、NativeSelect）；文档流组件不设提示车道（用户定 2026-12-11）；例外不隐藏——键帽本体展示（kbd 工具演示）与兼作功能控件的键帽（Dialog 关闭键，形态归开发者选择）。
5. 专属令牌：无。
