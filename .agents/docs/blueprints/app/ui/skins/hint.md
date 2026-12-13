# Hint 键盘提示共享串（app/ui/skins/hint.ts）

做什么：Hint 键盘提示共享串——显形律（用户定 2026-12-11）：键盘提示只随「面板展开」或「键盘聚焦」显形——指针悬停（hover）不触发；**文档流组件不设键盘提示**（提示要跟随聚焦项就得动态锚点，四处跳动且实现脆弱，用户定 2026-12-11：移除——提示车道只存在于浮动面板与字段壳内）。

## 组合

- [cn](../utils/cn.md) — 使用其 `cn`

## 步骤

纯样式模块（无骨架、无组件封装、无 registry 条目——select-shell.ts 同例）：只导出键盘提示车道的共享类串，提示节点由消费方骨架渲染、语义与文案由消费方自带。落位律见 `.agents/docs/file-map.md`：样式服务跨组件复用且零逻辑。

1. 显形律（用户定 2026-12-11）：键盘提示只随「面板展开」或「键盘聚焦」显形——指针悬停（hover）不触发；**文档流组件不设键盘提示**（提示要跟随聚焦项就得动态锚点，四处跳动且实现脆弱，用户定 2026-12-11：移除——提示车道只存在于浮动面板与字段壳内）。
2. `hintKeyClasses`：键帽配色单一正本 `"kbd bg-muted text-muted-foreground"`——kbd 形体走 schemes/kbd.md 律（界面展示键盘按键一律引用 `kbd` 类，禁手搓键帽），配色串由本文件给出；消费方（Command、FilterCombobox、Password、Select、MultiSelect、Combobox、MultiCombobox、NativeSelect、Cascader 的 `hintKey` / `shortcut` 槽）一律引用，不再各自写配色串。
3. `hintRowClasses`：提示组行 `"flex items-center gap-x-2 text-xs text-foreground"`——键帽与动作词成组，无底色浮签。
4. `hintFooterClasses`：面板 footer 车道 `"flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-1 pointer-coarse:hidden max-sm:hidden"`——面板内常驻（面板只在展开时存在，不产生静态噪音），顶部发丝分隔，触屏与窄屏整条隐藏（kbd.md 提示性键帽车道）；**允许换行**（用户定 2026-12-12）：提示组多到一行放不下时折行到第二行，不用横向滚动——面板宽度有限，横滚会把末尾的 Esc 提示推出可视区；Command footer 直接采用；FilterCombobox 另叠 `min-w-0 justify-between` 承担多条动态提示的左右分布；Cascader、Select、MultiSelect、Combobox、MultiCombobox 同车道。
5. `hintFloatClasses`：浮动键帽车道（Password 先例）`"pointer-events-none absolute -top-7 right-0 z-10 hidden pointer-fine:min-sm:flex opacity-0 peer-focus-visible:opacity-100"`——壳内控制元素叠 `peer`，提示节点绝对定位悬浮在壳上方右端，仅细指针非窄屏（`pointer-fine:min-sm`）恢复 flex 显形，随控制元素聚焦 opacity 显形；不带气泡面。消费方：Password、NativeSelect。
6. 专属令牌：无。
