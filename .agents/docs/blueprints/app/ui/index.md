# UI 桶入口（app/ui/index.ts）

做什么：UI 桶入口——`export *` 与具名再导出，零运行时代码、零顶层初始化。

## 组合

- [icon-base](./icons/icon-base.md) — 使用其 `createFilledIcon`、`createIcon`、`IconNode`、`IconProps`
- [icons](./icons/index.md) — 图标目录的 35 个字形文件（逐文件引用，桶不存在）

## 步骤

1. 入口只做再导出：`export *` 与具名再导出，零运行时代码、零顶层初始化。
2. 引用通道：库内部与站点业务走深路径（`@/ui/components/<name>`、`@/ui/icons/<name>`、`@/ui/utils/<name>`）；同一文件取三个以上且用满时方可走桶。`app/ui/**` 内部禁止运行时导入 `@/ui`、`@/ui/utils`、`@/ui/components`、`@/ui/icons`（类型导入与 `export type` 放行）。
3. 顶层零可观察副作用。必须执行的初始化二选一：
   - 调用点前置 `/* @__PURE__ */`（`cn(...)`、`new Set/Map`、`Object.assign`、`Object.fromEntries`、`React.memo`、`React.createContext`、`createIcon` 系）。
   - 收进 `initXxx()`，再以 `/* @__PURE__ */ initXxx();` 触发。
4. 顶层不得读导入值的属性：`X.prop` 作为顶层值必须改写为函数体内读取（`(...args) => X.prop(...args)`）。
5. 皮肤桶 `app/ui/skins/index.ts` 同样只再导出；运行时再导出逐个指向深路径，不回指 `@/ui`。
6. 摇树验收口径（实测，改动需重测）：rollup 4 + `moduleSideEffects: true` + 第三方 external + esbuild 压缩；任取单导出，桶与深路径导入压缩体积差 ≤ 1 KB、模块数差 ≤ 2；`app/ui` 全量「仅副作用导入」残留 ≤ 100 B。
7. 门禁：`scripts/check-ui-side-effects.mjs`（接入 `types:check`，紧随 `check-ui-css.mjs`）静态校验第 2、3、4 条；体积口径靠 `temp/bundle-check/` 下 rollup 脚本人工复测。