# 车道模板登记（app/lib/style-templates.ts）

做什么：四条车道（custom + 三预设）的模板正本——slug、双语名与描述、标签、路径前缀、`editable` 与四色 `identity` 字面量；车道匹配、目录折算、href 处理的函数族也在本文件。

## 组合

- [i18n](./i18n.md) — 使用其 `i18n`、`siteDefaultLanguage`
- [style-derive](./style-derive.md) — 使用其 `FACTORY_SNAPSHOT`（自定义槽出厂身份，单一权威律，用户定 2026-12-11）

## 步骤

1. `STYLE_TEMPLATES`：custom 槽 `pathPrefix: ""` 且 `editable: true`（唯一可在主题编辑器改的车道），三预设整包换脸不可改。
2. `identity` 只答四色（primary/accent/background/muted）：色卡禁 `var()`，值逐字抄车道 light 面 `:root` 原值；custom 槽不抄字面量、读引擎出厂快照。形状签名（圆角）曾在预留槽、从未被消费，已撤。
3. 函数族：路径前缀匹配选模板、`schemeDir` 折算方案目录名、`stripSchemePrefix` / `toSchemeHref` 处理车道内跳转——车道寻址的单一出处。