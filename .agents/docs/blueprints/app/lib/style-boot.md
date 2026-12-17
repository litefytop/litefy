# 首屏防闪脚本（app/lib/style-boot.ts）

做什么：`CUSTOM_STYLE_BOOT_SCRIPT`——内联到 `app/root.tsx` `<head>` 的 IIFE 字符串，在首帧绘制前读 `localStorage["custom-style"]` 快照并生成与 `layerCss` 逐字符一致的 `:root` + `.dark` 覆盖层 `<style id="custom-style-layer">`；不写 HTML 属性，水合不报错。边界：不导入 React，不触碰 DOM 其他节点。

## 组合

- [style-derive](./style-derive.md) — 使用其 `CHART_ANCHOR`、`DEFAULT_SHADOW_INK`、`DARK_SHELF` 作为脚本内联回退值

## 步骤

1. 读取与迁移：快照缺失或字段不全直接退出；v1 老快照按 v1→v2 同法迁移（原值落日档、夜档落默认夜档） — 完成标志：`tests/style-tint-boot.test.ts` 的 legacy v1 用例写出与 `layerCss(MIGRATED_V2)` 相同的文本。
2. 车道判断：路径首段为 `neo` / `neon` / `flat` 时跳过，不在预设车道挂覆盖层 — 完成标志：三个预设车道路径下不生成覆盖层。
3. 派生输出：脚本内联颜色解析、对比度选字、hover、圆角、六套阴影系列与夜档 ×5 钳 75% 的同一派生律（夜档基色与夜档阴影色缺省答默认夜档值），生成 `:root` + `.dark` 两段并挂覆盖层 — 完成标志：同一快照下脚本写出的整段文本逐字符等于 `layerCss(snapshot)`。