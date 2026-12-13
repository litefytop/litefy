# 站点皮肤束装配（app/components/site-skin-bundle.ts）

做什么：把当前方案下全部皮肤成品与 demo 表装配成一个 `siteSkin` 对象——车道切换的单一物料清单；demo 模块与源码经 `import.meta.glob` 全量收集，由 `buildDemoTable` 编目。

## 组合

- [index](../ui/skins/index.md) — 使用其 `Avatar`、`Badge`、`Button`、`Callout` 等 27 项皮肤成品
- [demo-table](../lib/demo-table.md) — 使用其 `buildDemoTable`
- demo 域（`app/demos/**`，豁免免蓝图）— 经 `import.meta.glob` 收集组件与 `?raw` 源码

## 步骤

1. 皮肤成品：从 `@/ui/skins` 桶具名取 27 项（组件 + `buttonVariants` + `cn`）打包成 `siteSkin`——站点的皮肤只经这一份清单下发，不散装 import。
2. demo 编目：组件模块与 `?raw` 源码两份 glob 同路径对齐，`buildDemoTable` 产出「组件 + 代码 + 元信息」的 demo 表，供组件页与展示页消费。
3. 边界：本文件不做选择逻辑（选哪个方案归路由车道），只按当前构建装配。