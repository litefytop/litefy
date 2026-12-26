# 车道模板登记（app/lib/style-templates.ts）

做什么：四条车道（custom + 三预设）的模板正本——slug、双语名与描述、标签、路径前缀、`editable` 与日 / 夜两档四色 `identity`；车道匹配、目录折算、href 处理的函数族也在本文件。

## 组合

- [i18n](./i18n.md) — 使用其 `i18n`、`siteDefaultLanguage`
- [style-derive](./style-derive.md) — 使用其 `FACTORY_SNAPSHOT`（自定义槽出厂身份）
- [scheme-identities.gen](./scheme-identities.gen.md) — 使用其 `SCHEME_IDENTITIES`（预设车道身份色卡）

## 步骤

1. `STYLE_TEMPLATES`：custom 槽 `pathPrefix: ""` 且 `editable: true`（唯一可在主题编辑器改的车道），三预设整包换脸不可改。
2. `identity` 答 `{ light, dark }` 两档四色（primary / accent / background / muted）：预设从生成的 `SCHEME_IDENTITIES[slug]` 读取（源为各案 `design.md` YAML，不手抄字面量，色卡禁 `var()`）；custom 槽读引擎出厂快照 `FACTORY_SNAPSHOT.colors`。
3. 函数族：路径前缀匹配选模板、`schemeDir` 折算方案目录名、`stripSchemePrefix` / `toSchemeHref` 处理车道内跳转——车道寻址的单一出处。