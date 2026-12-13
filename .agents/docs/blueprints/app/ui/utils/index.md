# 工具桶（app/ui/utils/index.ts）

做什么：工具域的桶入口——`export *` 整桶再导出全部 utils 模块（cn、date-math、use-* hooks 等 30+ 份），零运行时代码；摇树口径与 `../index.md` 同律。

## 组合

- 全部工具模块（同域 30+ 份，`export *` 整桶再导出，清单见 blueprints 目录）
- 示例锚：[cn](./cn.md) — 整桶再导出（export *）；[use-theme](./use-theme.md) — 整桶再导出（export *）

## 步骤

1. 入口只做 `export * from "./<name>"` 再导出，逐个指向同域深路径；顶层零可观察副作用。
2. `app/ui/**` 内部禁止运行时导入本桶（类型导入放行）——库内走深路径，桶只服务外部消费者。