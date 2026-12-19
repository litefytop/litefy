# demo 表编目（app/lib/demo-table.ts）

做什么：把 demo 域的组件 loader 与 `?highlight` 预高亮分片 loader 两份 glob 对齐编目成 `Record<key, DemoEntry>`——键由路径折算（`app/demos/a/b.tsx` → `a-b`），成对才入表。

## 步骤

1. `demoKeyOf`：正则取 `app/demos/` 后的相对路径，`/` 换 `-` 作键；非 demo 路径原样返回。
2. `buildDemoTable`：同一路径两份 loader 齐全才登记（缺一跳过）；`DemoEntry.load` 返回模块 default、`loadCode` 返回 `HighlightedCode` 分片（`{ code, html, lang }`，不是裸 `?raw` 文本）。