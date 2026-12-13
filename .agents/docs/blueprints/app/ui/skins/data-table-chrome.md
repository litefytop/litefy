# 表格 chrome 外观串（app/ui/skins/data-table-chrome.ts）

做什么：表格与筛选面板共用的两段外观串——列头 icon 钮（排序 / 筛选 / 展开三态）与值清单行；单独成文件是为了让筛选面板皮肤不必 import `skins/data-table.tsx`（连带 table / button / popover 皮肤与整个核心表骨架，把独立筛选面板撑成 200KB）。

## 步骤

1. `dataTableHeadButtonClasses`：`size-6` 图标钮——常态 60% 透明，`data-[filtered]` / `data-[sorted]` / `data-[open]` 任一命中回全亮并转 foreground；`focus-visible:focus-ring` 焦点环、`[&_svg]:size-3.5` 图标强制档。
2. `dataTableValueRowClasses`：值清单行——`min-h-0` 可压缩、hover 换 accent 面、`has-[:checked]:font-strong` 选中加粗；行高与内距走字段车道同档。
3. 拆分律：共用外观串住独立小文件（本文件），消费方按需引——跨面板共享外观不落在任一大件皮肤里，防闭包连带。