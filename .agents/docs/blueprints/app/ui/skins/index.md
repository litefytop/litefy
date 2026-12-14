# 皮肤桶（app/ui/skins/index.ts）

做什么：皮肤域的桶入口——运行时再导出逐个指向深路径（不回指 `@/ui`），类型统一从 `@/ui` 转出；另转出 `useTheme` 明暗主题 hook。摇树口径见 `../index.md`。

## 组合

- 全部皮肤模块（同域 80+ 份，具名再导出，清单见 blueprints 目录）
- 示例锚：[watermark](./watermark.md) — 使用其 `Watermark`；[switch](./switch.md) — 使用其 `Switch`
- [use-theme](../utils/use-theme.md) — 使用其 `useTheme`、`ThemeMode`

## 步骤

1. 运行时再导出：`export { X } from "./x"` 逐个指向深路径——桶零运行时回指，单取任一导出不连带邻件。
2. 类型转出：`export type { XProps } from "@/ui"`——类型面统一出处，值面深路径。
3. 单文件皮肤不照抄本桶：它们随注册表原样复制进消费方，`@/ui` 在那边指向消费方自己的 ui 根，类型转出必须与值面同源（`../components/<base>`）；`scripts/check-distribution-shape.mjs` 守这条。
4. 消费口径：库内部禁止导入本桶（见 `../index.md` 第 2 条），桶只服务站点业务（如 `site-skin-bundle`）与外部消费者。