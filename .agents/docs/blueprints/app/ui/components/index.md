# 组件桶（app/ui/components/index.ts）

做什么：组件域的桶入口——`export *` 整桶再导出全部骨架模块，零运行时代码；摇树口径与 `ui/index.md` 同律。

## 组合

- 全部骨架模块（同域 90+ 份，`export *` 整桶再导出，清单见 blueprints 目录）
- 示例锚：[button](./button.md) — 整桶再导出（export *）；[date-picker](./date-picker.md) — 整桶再导出（export *）

## 步骤

1. 入口只做 `export * from "./<name>"` 再导出，逐个指向同域深路径；顶层零可观察副作用。
2. `app/ui/**` 内部禁止运行时导入本桶（类型导入与 `export type` 放行）——库内一律走深路径，桶只服务站点业务与外部消费者。