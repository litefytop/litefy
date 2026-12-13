# 风格 CSS 导出（app/lib/style-export.ts）

做什么：`styleCssFor(template, lang, snapshot?)` 产出单份自足样式表——base.css + 车道 index.css（+ 自定义槽的覆盖段）拼一份快照，shadcn 式单发分发：一份 CSS 进页即整脸，不跨风格打包。

## 组合

- [style-derive](./style-derive.md) — 使用其 `exportCss`、`FACTORY_SNAPSHOT`
- [style-templates](./style-templates.md) — 使用其 `schemeDir`、`StyleTemplate` 类型
- 方案 CSS（`app/ui/schemes/**`，豁免免蓝图）— `import.meta.glob` 按需取 `?raw` 文本

## 步骤

1. 按需取材：两份 sheet 经 glob raw 懒取（`?raw` 不进 bundle 主图），缺失回空串。
2. 头注：`/* {风格名} — Litefy UI · {日期} */` 自足快照说明，风格名按 lang 取。
3. 预设车道：base + scheme 两段直出；可编辑车道（custom）再追加 `exportCss(snapshot ?? FACTORY_SNAPSHOT)` 的覆盖段——出厂快照兜底。