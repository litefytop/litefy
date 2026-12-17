# cn / mergeSlots class 合并（app/ui/utils/cn.ts）

做什么：class 合并工具——`cn`（单元素冲突消解，基于 `cn/config` 注册全库 `@theme` 刻度与 classGroups）、`mergeSlots`（静态槽位合并：逐键跑 `cn`、键取并集、丢弃空槽）、`mergeStateSlots`（保留逐项状态类串函数）与 `resolveSlotClassName`（按 `disabled` / `highlighted` / `active` / `outsideMonth` 解析槽位类串）。槽位允许 `string | ((state) => string)`；皮肤在禁用状态直接返回完整禁用类串，不叠加正常 hover / active / outsideMonth 类；字符串覆盖仍按 `cn` 合并。

## 步骤

（暂无）