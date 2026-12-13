# 风格 CSS 复制导出（app/components/copy-style-css.tsx）

做什么：预设展示页专属——按需拉取当前车道完整样式表快照，弹 Dialog 展示并提供复制 / 导出 .css；slug 无对应模板时整件不渲染。

## 组合

- [icons](./icons.md) — 使用其 `FileCode`
- [dialog](../ui/skins/dialog.md) — 使用其 `Dialog`
- [clipboard](../lib/clipboard.md) — 使用其 `copyText`
- [style-export](../lib/style-export.md) — 使用其 `styleCssFor`
- [style-templates](../lib/style-templates.md) — 使用其 `findStyleTemplate`
- [site-skin](./site-skin.md) — 使用其 `useSiteSkin`（`Button`）

## 步骤

- 按需加载：CSS 在 Dialog 首次打开才拉取（`open && css === null` 触发 `styleCssFor`，带 cancelled 守卫防竞态），未打开不产生请求。
- 动作对：复制走 `copyText`，成功态文案短暂切换（timer 清理挂 unmount）；导出用 Blob + ObjectURL 触发下载并即时 revoke。
- 文案：中英双语 `LABELS`（查看 / 标题 / 关闭 / 载入中 / 复制 / 已复制 / 导出），按 `lang` 索引、英文缺省回退。