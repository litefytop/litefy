# 站点图标桶（app/components/icons.tsx）

做什么：站点侧的图标出口——`ui/components/icons` 的常用图标整批再导出，另有约 25 枚站点专用图标经 `createIcon` 就地定义；站点业务只从这里取图标。

## 组合

- [icon-base](../ui/components/icon-base.md) — 使用其 `createFilledIcon`、`createIcon`
- [icons](../ui/components/icons.md) — 使用其 `ArrowLeft`、`Check`、`ChevronDown`、`X` 等 18 枚再导出

## 步骤

- 再导出层：`export { … } from "../ui/components/icons"` 具名逐个指向深路径，不回指 `@/ui`（摇树口径与 `ui/index.md` 同律）。
- 就地定义层：站点专用图标（Settings、Sparkles、Copy、Moon、SwatchBook 等）以 `createIcon(name, nodes)` 在本文件声明——图标数据为字面量，零运行时副作用。
- 边界：不发明新图标语法；新增站点图标一律落本文件，组件域图标归 `ui/components/icons.md`。