# Kbd 键帽（app/ui/schemes/<slug>/index.css 的 `@utility kbd`）

蓝图：`schemes.md` rule 8 第 ⑤ 块。

1. 定位：纯样式件不设组件、无导出、无安装——类名即约定，键名语义由原生 `kbd` 元素自带；共享 `base.css` 声明同构 `@utility kbd`，本体只由数字乘道与令牌 `var()` 组成，随 `--spacing` 逐案缩放；静态件禁 hover 动效。
2. 形态：行内键帽，Command 皮肤 `shortcut` 槽直接引用 `kbd` 类；凡界面展示键盘按键一律用 `kbd` 类，禁手搓——消费方：Command `shortcut` 与 footer 键帽（`data-command-hint-key`）、Dialog 关闭键（`data-close-key`）、Select / MultiSelect / Combobox / MultiCombobox / Cascader / FilterCombobox footer 键帽、NativeSelect / Password 浮动键帽、DocsSearchTrigger 的 Ctrl K 角标、Command 演示触发钮 ⌘K。样式：`align-middle`、`h-5 min-w-5`、`px-2 py-0`、圆角固定 `calc(var(--spacing) * 1)`（键帽对实体键盘的物理拟物，不随 `--radius-*` 变）、`border-frame` + `border-border` 描边、`font-mono text-xs leading-4 font-strong tracking-label`、`shadow-subtle`。
3. 配色不进 utility：`@utility kbd` 只给形体与排版；提示性键帽消费槽（各皮肤 `shortcut` / `hintKey` / 关闭键槽）写 `"kbd bg-muted text-muted-fg"`，不得挂 `hover:bg-accent hover:text-accent-fg`（纯静态件）；禁用态按 `disabled` / `disabled-fg` 配对。站点层 DocsSearchTrigger 在 `app/components/docs-search.tsx` 就地写全。
4. 提示性键帽车道：粗指针或窄于 40rem 不显形——壳控显隐（`hidden pointer-fine:min-sm:flex` 一类）或键帽双隐藏（`pointer-coarse:hidden max-sm:hidden`）按 DOM 形态二选一；车道串由各消费皮肤内联自答：面板 footer 车道（Command、FilterCombobox、Select、MultiSelect、Combobox、MultiCombobox、Cascader 的 `footer` / `hint` / `hintKey` 槽：顶部发丝分隔、面板展开期间常驻、触屏与窄屏整条隐藏）、浮动键帽车道（Password、NativeSelect：Tooltip 浮泡 `hidden pointer-fine:min-sm:[&:popover-open]:flex`）。显形律：键盘提示只随「面板展开」或「键盘聚焦」显形，hover 不触发，文档流组件不设提示车道；例外不隐藏——键帽本体展示与兼作功能控件的键帽（Dialog 关闭键）。
5. 专属令牌：无。