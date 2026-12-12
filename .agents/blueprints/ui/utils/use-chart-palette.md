# useChartPalette 图表色板（app/ui/utils/use-chart-palette.ts）

1. 职责：图表取色 hook——canvas 像素与多系列 DOM 场景吃不到 CSS 类，色值在 JS 里从 `--chart` 派生；本文件负责探针读取、档位解析与三档组装，色码表与档序列委托 `ui/utils/chart-codes.md`，WCAG 相对亮度比用于锚码落位与档序筛选。
2. 职责边界：只出「系列色」，不出「语义色」。语义填充（Meter 分档、Progress 状态、Callout 底、Toast 内条）读语义令牌（静置 `<status>` 300 档、悬停 `<status>-hover` 200 档，见 `ui/schemes.md`「词表」第 3 / 4 条）；对底带（暗 2:1–8:1、亮 ≥1.5:1）在 `chart-codes` 内执行，本 hook 不再自算梯度。
3. 三档与选档判据（用户定 2026-12-11，折线 2026-12-12，雷达 2026-12-12，色码 2026-12-12）：`fixed` 分类色板 / `anchored` 锚定分类色板 / `mono` 同族阶梯。标记越细越靠色相、面积越大越靠明度，但多系列重叠需要锚定色挂头时走 `anchored`——折线按系列数分档：≤2 系列走 `mono`、≥3 系列走 `fixed`；雷达走 `anchored`。环图 / 漏斗 / 柱 / 量表 / 热力这类大色块走 `mono`；单系列一律 `mono`，取值为锚码（`--chart` 就近落码后的字面值，不是原值）。**三档全部锚 `--chart`，hook 不读 `--primary`**。
4. 档位解析顺序（首个命中即止）：`mode` 选项 → 探针父元素 `--chart-palette-mode` 计算值（`fixed` | `anchored` | `mono`）→ `count === 1` 短路为 `mono` → `defaultMode` 选项（缺省 `fixed`）。前两级由消费者强制，`count === 1` 是零配置路，`defaultMode` 是各组件按自身判据派生的出厂档——hook 不替组件判定系列数档位（折线的 ≤2 / ≥3 由 LineChart 用 `defaultMode` 表达）。
5. `mono` 阶梯（用户定 2026-12-12：固定色码、5 个一组、靠明度区分）：count 档直接吃 `chart-codes` 的 `buildSeries` 序列——锚码 → 同色相明度邻档（相邻两档 L 差 ≥ 0.025，日间向深、夜间向亮，锚已到底时反向）→ 同族可辨档不足才借相邻色相 → 第 6 个起换下一个未用族。色值一律来自色码字面，不插值。`--chart` 是任意品牌值时先就近落码，故末档与锚原值可能差一档，这是把色值收进固定池的代价（用户定）。
6. `fixed` 分类色板：固定 8 色 Tailwind 400 档按序抽取（red/green/blue/orange/cyan/violet/amber/pink——相邻抽取色相差 80°+），日夜统一；超出 8 色从 `chart-codes` 族表按色相角距取 400 档补，不再用黄金角插值（用户定 2026-12-12）。
7. `anchored` 锚定分类色板：首档取锚码（`--chart` 就近落码，静态方案在 `:root` 规定一枚彩色、日夜同值、不随品牌换色，见 `ui/schemes.md`「词表」第 7 条；自定义车道由编辑器「图表色」槽按档覆盖）。其余档吃 `chart-codes` 族表的 400 档，按色相环圆形距离离锚族**最近**者优先；色相距离 < 1° 与首档同色剔除，< 40° 的档垫到末尾。档位即档色，不做对底对比校验。
8. 令牌探测：临时 span 探针只读 `--chart`（三档共同的锚）与 `--background`（`chart-codes` 的档序方向与对底带）；可指 `probeParentRef` 父元素，缺省 documentElement。`MutationObserver` 监听根元素 class / style 变化重算（主题切换与自定义层挂载都会换令牌），色值逐项相同则保留原引用不触发重渲染。
9. SSR 首帧：`useState` 初值为 `fixed` 档色板（日夜同值），渲染期不读 document；`mono` / `anchored` 档与探针解析均在 effect 内完成，解析后色值逐项不同则替换引用触发一次重渲染，首帧与客户端解析结果一致无 hydration 偏差。
10. `useSameFamilyShades(count)`：与 `mono` 同一序列（`chart-codes` 的 `buildSeries`），供只有强度维度、没有系列下标的场景（Heatmap 色阶）直接取用；不另写一套。
11. 消费方与出厂档：LineChart（`count` = 系列数，`defaultMode = count ≤ 2 ? "mono" : "fixed"`）、Radar（`anchored`）、Donut / Funnel / Bar / MeterGroup / DivergingBar / DualAxes / Treemap（`mono`）、Gauge / Sparkline（`count = 1`，短路 mono，取锚码）、Heatmap（`useSameFamilyShades`）。安装与 API 正本为 `content/docs/utils/use-chart-palette.zh.mdx`。

## 待定项

1. （已解除）neon-gradient 背景分档曾依赖「hook 读根元素 dark 类」的判定；色板日夜统一后 hook 不再读 dark 类。
2. （已解除）雷达曾以 `--primary` 挂头，改为锚 `--chart` 后品牌无彩不再影响图表。
3. 折线 ≥3 系列是否也改吃 `mono` 的 5 档组（用户提到「超过 5 个才多色」），当前仍按 ≥3 走 `fixed`；待用户定。
