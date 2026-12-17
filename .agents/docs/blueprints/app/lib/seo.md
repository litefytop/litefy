# 社交分享 meta（app/lib/seo.tsx）

做什么：`socialMeta(options)` 产出路由的 OG / Twitter meta 数组——站名、标题、描述、地址、ogImage（GitHub OpenGraph 图）与中英 locale 对；路由 meta 函数拼好直接返回。

## 组合

- [shared](./shared.md) — 使用其 `appName`、`gitConfig`

## 步骤

1. `ogImage` 常量：`opengraph.githubassets.com/1/{user}/{repo}`，随 `gitConfig` 走。
2. `socialMeta`：og 全套（type / site_name / title / description / url / image / alt / locale + alternate）+ twitter 三件（`card=summary_large_image`）；locale `zh` → `zh_CN` 且互备 `en_US`。