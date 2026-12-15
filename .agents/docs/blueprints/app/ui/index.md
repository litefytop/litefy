# UI 桶入口（app/ui/index.ts）

做什么：UI 桶入口——`export *` 与具名再导出，零运行时代码、零顶层初始化。

## 组合

- [icon-base](./icons/icon-base.md) — 使用其 `createFilledIcon`、`createIcon`、`IconNode`、`IconProps`
- [icons](./icons/index.md) — 图标目录的 35 个字形文件（逐文件引用，桶不存在）

## 步骤

1. 入口只做再导出：`export *` 与具名再导出，零运行时代码、零顶层初始化。
2. 引用通道：库内部与站点业务一律走深路径（`@/ui/components/<name>`、`@/ui/icons/<name>`、`@/ui/utils/<name>`）；只有同一文件要取三个以上骨架或工具、且它们都被用满时，才允许走桶。`app/ui/**` 内部禁止运行时导入 `@/ui`、`@/ui/utils`、`@/ui/components`、`@/ui/icons`（类型导入与 `export type` 放行；`@/ui/icons` 已无桶，任何再导出整套字形的模块都不存在）。
3. 顶层零可观察副作用。必须执行的初始化二选一：
   - 性能约束：调用点前置 `/* @__PURE__ */`（`cn(...)`、`new Set/Map`、`Object.assign`、`Object.fromEntries`、`React.memo`、`React.createContext`、`createIcon` 系）——保摇树，删除即整体不可摇。
   - 把初始化收进 `initXxx()`，再以 `/* @__PURE__ */ initXxx();` 触发：模块被引用才执行，未被引用时可整段摘除。
4. 顶层不得读导入值的属性：`X.prop` 作为顶层对象字面量的属性值（如 `dismiss: ToasterHeadless.dismiss`）会让该模块整体不可摇，必须改写成函数体内读取（`(...args) => X.prop(...args)`）。
5. 皮肤桶 `app/ui/skins/index.ts` 同样只再导出；它的运行时再导出逐个指向深路径，不再回指 `@/ui`。
6. 摇树验收口径（实测值，改动需重测）：rollup 4 + `moduleSideEffects: true` + 第三方依赖 external + esbuild 压缩。任取单个导出，桶导入与深路径导入的压缩体积差 ≤ 1 KB、模块数差 ≤ 2；`app/ui` 全量模块做「仅副作用导入」的残留 ≤ 100 B。
7. 门禁：`scripts/check-ui-side-effects.mjs`（已接入 `types:check`，紧随 `check-ui-css.mjs`）静态校验第 2、3、4 条的写法；体积口径靠 `temp/bundle-check/` 下的 rollup 脚本人工复测。
