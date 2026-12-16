# 包管理器命令（app/components/package-manager-tabs.tsx）

做什么：包管理器命令——固定 npm / pnpm / yarn / bun 四行，展示同一条 `litefy` 命令。

## 组合

- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`

## 步骤

- 固定 npm / pnpm / yarn / bun 四行，展示同一条 `litefy` 命令。
- 每行 `$` 在左、命令 `break-all` 换行、复制按钮常驻右侧；复制成功 2 秒内显示对勾。
- 列表在父面板内垂直居中（`my-auto`），内容超过固定卡高时从顶部起排并在列表容器内纵向滚动，居中不裁掉首尾行。
- 窄屏（`sm` 以下）收紧一档：`text-xs`、容器 `p-2`、行距 `gap-1`、行 `px-1.5 py-0`，行高取齐复制按钮的控件高（`h-control`），换行后的四行完整落在 4:3 卡内；复制标签随路由语言。
