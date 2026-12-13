# 数值归一工具（app/ui/utils/number-value.ts）

做什么：一个文件共同导出数值输入两件套——`normalizeNumberValue(raw, { positiveInteger, min, max })`（失焦归一：trim → parseFloat、非数字清空、正整数向下取整且下限 0、clamp 到 min/max）与 `groupThousands(numStr)`（整数部分千分位分组，非法数字串原样返回）。

## 步骤
