# useChartPalette 图表色板（app/ui/utils/use-chart-palette.ts）

做什么：图表取色 hook——canvas 像素与多系列 DOM 场景吃不到 CSS 类，色值在 JS 里从 `--chart` 派生；本文件负责探针读取、档位解析与三档组装，色码表与档序列委托 `.agents/docs/blueprints/app/ui/utils/chart-codes.md`，WCAG 相对亮度比用于锚码落位与档序筛选。

## 组合

- [chart-codes](./chart-codes.md) — 使用其 `anchoredSeries`、`buildSeries`、`fixedCodes`、`parseOklch` 等

## 步骤

### 待定项

1. （已解除）neon-gradient 背景分档曾依赖「hook 读根元素 dark 类」的判定；色板日夜统一后 hook 不再读 dark 类。
2. （已解除）雷达曾以 `--primary` 挂头，改为锚 `--chart` 后品牌无彩不再影响图表。
3. 折线 ≥3 系列是否也改吃 `mono` 的 5 档组（用户提到「超过 5 个才多色」），当前仍按 ≥3 走 `fixed`；待用户定。
