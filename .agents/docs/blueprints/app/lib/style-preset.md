# 自定义风格预设码（app/lib/style-preset.ts）

做什么：把主题编辑器的风格快照编码成 `litefy1.<base64url(JSON)>` 预设码，嵌入给 AI 执行的 Export Prompt，供 CLI `litefy style --preset <code>` 还原同一份快照。

## 组合

- [style-derive](./style-derive.md) — 使用其 `CHART_ANCHOR`、`DARK_SHELF`、`DEFAULT_SHADOW_INK`、`CustomStyleSnapshot`、`ShadowSeries`、`StyleShelf`

## 步骤

1. `normalizeStylePreset(snapshot)` 把可选槽补齐成完整快照：夜档缺省答 `DARK_SHELF`，`chart.light` 缺省答 `CHART_ANCHOR`、`chart.dark` 回退 `chart.light`，阴影色缺省答 `DEFAULT_SHADOW_INK`、夜档阴影色回退日档（与 `readSnapshot` 同律）；输出 `StylePresetSnapshot`（`version: 2`，`colors.light/dark`、`chart.light/dark`、`radius.base`、`shadow.series/color/darkColor`、`fonts.sans/mono` 全部必填）。
2. `encodeStylePreset(snapshot)` 序列化规范化快照为 JSON，UTF-8 字节转 base64url（去掉 `=`），前缀 `litefy1.`。
3. 预设码只编码快照里被选中的值（12 个颜色 + 形状 / 字体），不携带色墙候选与派生结果；解码与派生覆盖块由 CLI `packages/cli/src/utils/style-preset.ts` 承担，两侧同一快照的派生输出由 `tests/style-preset.test.ts` 锁定。