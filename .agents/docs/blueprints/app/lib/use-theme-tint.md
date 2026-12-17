# 主题换色 hook（app/lib/use-theme-tint.ts）

做什么：`useThemeTint()` 无头 React hook——读写自定义风格快照、防抖持久化到 `localStorage["custom-style"]`、即时应用覆盖层、跨标签同步；供外观编辑器消费。边界：不渲染任何界面，不注入首屏脚本（首屏脚本由 `app/root.tsx` 直接内联 `style-boot` 的字符串，原 `ThemeTintProvider` 薄壳未在站点使用，已随并入删除）。

## 组合

- [style-derive](./style-derive.md) — 使用其 `apply`、`clear`、`readSnapshot`、`writeSnapshot`、`exportCss`、`FACTORY_SNAPSHOT`、`DARK_SHELF`、`CHART_ANCHOR` 与快照类型

## 步骤

1. 状态：初始 `readSnapshot()`；`snapshotRef` 持有最新快照供连续编辑；`useEffect` 随快照变化 `apply` / `clear` — 完成标志：编辑后覆盖层内容即时跟随。
2. 提交：`commit` 立即更新状态、`120ms` 防抖 `writeSnapshot`；卸载前 flush 待写快照；监听 `storage` 事件按 `CUSTOM_STYLE_KEY` 跨标签同步 — 完成标志：连续编辑只落盘一次最终值。
3. API：`snapshot`、`setColor(mode, group, value)`、`setRadius(base)`、`setShadowSeries(series)`、`setShadowColor(mode, value)`、`setChartColor(mode, value)`、`setFonts(sans, mono)`、`reset()`（清空存储回出厂快照）、`exportCss()` — 完成标志：外观编辑器能经此完成全部自定义槽编辑与导出。