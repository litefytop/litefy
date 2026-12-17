# 出厂快照生成物（app/lib/factory-snapshot.gen.ts）

做什么：`scripts/sync-factory-snapshot.mjs` 从 `app/ui/schemes/minimal/index.css` 解析生成的出厂快照常量（四槽日 / 夜色板、阴影系列、图表锚、两档墨色、基准圆角、字体栈），供 `style-derive.ts` 单一权威律消费；生成物不手改，改令牌只改 index.css，predev / prebuild 自动重跑脚本。

## 步骤

1. 解析 `:root` / `.dark` / `@theme` 块与 `litefy-shadow-series` 标记 — 完成标志：脚本解析出四槽两档与圆角、字体、阴影系列、图表锚。
2. 写出导出常量 — 完成标志：`tests/factory-face-sync.test.ts` 断言 `FACTORY_SNAPSHOT` 与静态 `minimal/index.css` 逐槽一致。