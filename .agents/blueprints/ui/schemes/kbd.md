# Kbd 键帽（app/ui/schemes/<slug>/index.css 的 `@utility kbd`）

蓝图：schemes.md rule 8 第 ⑤ 块在本文件展开。

1. 定位：纯样式件不设组件、无导出、无安装——类名即约定（同 typo-* 先例），键名语义由消费方书写的原生 `kbd` 元素自带；三案在第 ⑤ 块声明同构 `@utility kbd`，本体逐字相同、只由数字乘道与令牌 var() 组成，随 `--spacing` 逐案缩放；静态件禁 hover 动效。
2. 形态：行内键帽，Command 皮肤的 `shortcut` 槽直接引用 `kbd` 类（同源单一正本）；法则——凡界面展示键盘按键一律引用 `kbd` 类，禁止手搓键帽样式，现消费方：Command `shortcut` 槽与 footer 键帽（`data-command-hint-key`）、Dialog 关闭键（`data-close-key`）、FilterCombobox `hintKey`、DocsSearchTrigger 的 Ctrl K 角标、Command 演示触发钮 ⌘K；行内贴排 `align-middle`、`h-5 min-w-5` 定档、`px-2 py-0`、圆角固定 `calc(var(--spacing) * 1)`（默认基准 4px）——键帽是对实体键盘的物理拟物，圆角是形体身份不随 `--radius-*` 风格变化（功能性常量，非风格取值）、随 `--spacing` 逐案缩放，`border-frame` + `border-border` 描边、`bg-accent` 配 `text-accent-fg`（accent 是成对机制槽，无填充通道，本体不读 `--fill-*`、纯色作答）、`font-mono text-xs leading-4 font-strong tracking-label`、`shadow-subtle` 托底。
3. 提示性键帽车道：快捷键提示类键帽在移动端（粗指针或窄于 40rem）不显形——壳控显隐（`hidden pointer-fine:min-sm:flex` 一类）或键帽元素双隐藏（`pointer-coarse:hidden max-sm:hidden`，显示无关、可直挂 kbd 本体）按 DOM 形态二选一；在道消费方：Password `hint`/`hintKey`、NumberField `hint`/`hintKey`、Command footer 与条目 `shortcut`、FilterCombobox `hintKeys`、DocsSearchTrigger 的 Ctrl K 角标、文档页导航卡片键帽；例外不隐藏——键帽本体展示（kbd 工具演示）与兼作功能控件的键帽（Dialog 关闭键，形态归开发者选择）。
4. 专属令牌：无。
