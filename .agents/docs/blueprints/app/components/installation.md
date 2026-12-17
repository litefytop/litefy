# 组件页安装卡（app/components/installation.tsx · Installation）

做什么：组件页安装卡——`aspect-[4/3]`（全断点统一 4:3，与演示舞台 / 源码页同尺寸）、`overflow-hidden rounded-xl border`。

## 组合

- [package-manager-tabs](./package-manager-tabs.md) — 使用其 `PackageManagerTabs`
- [source](./source.md) — 使用其 `Source`

## 步骤

- 固定比例容器：同「做什么」。
- 面板 `min-h-0 flex-1 overflow-hidden`，不内滚；content 槽经覆盖通道去内边距与圆角（`p-0 rounded-none`）。页签用 Tabs 默认卸载，标签居中。
- 预览页签唯一滚动条归源码预览的 CodeStage 内部（`code-stage-scroll`）：`Source` 传 `min-h-0 flex-1 h-auto max-h-none` 撑满剩余卡高，预览码区 `overflow-hidden` 不滚、CodeStage 取消 4:3 定窗撑满码区单内滚；禁双滚动条。CLI 页签的极端溢出由 `PackageManagerTabs` 列表容器自身纵向滚动兜底。
- 两个页签：CLI 用 `PackageManagerTabs` 渲染 `litefy@latest add <name>`（方案与图标库只在 init 选定，安装命令不带方案 / 图标参数）；预览用 `Source` 展示组件源码——只读，不承诺可离线安装。
- Tabs 默认皮肤不在本卡改动（通用文档页签仍需 `p-4` 与内滚），本卡经 `classNames` / `panelClassName` 覆盖通道定制。