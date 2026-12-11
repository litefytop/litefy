# 数值归一工具（app/ui/utils/number-value.ts）

1. 职责：一个文件共同导出数值输入两件套——`normalizeNumberValue(raw, { positiveInteger, min, max })`（失焦归一：trim → parseFloat、非数字清空、正整数向下取整且下限 0、clamp 到 min/max）与 `groupThousands(numStr)`（整数部分千分位分组，非法数字串原样返回）。
2. 消费方：`NumberField`（原生内核失焦归一）与 `NumberStepper`（text 内核失焦归一 + `thousands` 千分位显示）共用；拆分后两组件内核各自独立，只共享本文件的纯函数（用户定 2026-12-11）。
3. 落位：`app/ui/utils/` 只放 `.ts` 工具，无注释；经 `utils/index.ts` 桶导出。
