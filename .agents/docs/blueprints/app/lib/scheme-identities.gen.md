# 方案身份色卡生成物（app/lib/scheme-identities.gen.ts）

做什么：`scripts/sync-scheme-identities.mjs` 从四案 `app/ui/schemes/<slug>/design.md` 的 YAML `colors` 解析生成的日 / 夜四槽身份色卡（primary / accent / background / muted），供 `style-templates.ts` 的 `STYLE_TEMPLATES` 身份与 `style-swatch.tsx` 预设色条消费；生成物不手改，改色只改各案 `design.md`（再由 `check-design-sync.mjs` 约束 `index.css`），predev / prebuild 自动重跑脚本。

## 步骤

1. 解析四案 `design.md` frontmatter 的 `colors`（含 `dark-*` 与 `{a.b}` 引用）— 完成标志：四槽日 / 夜两档齐全，缺槽即报错退出。
2. 写出导出常量 — 完成标志：`node scripts/sync-scheme-identities.mjs --check` 挂 `types:check`，生成物与 `design.md` 不一致即失败。