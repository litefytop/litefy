# useChartPalette 图表色板（app/ui/utils/use-chart-palette.ts）

1. 职责：图表取色 hook——canvas 像素与多系列 DOM 场景吃不到 CSS 类，色值在 JS 里从方案令牌派生；内建 sRGB↔oklch 数学（转换、gamut 内 chroma 二分钳制）。
2. 职责边界：只出「系列色」，不出「语义色」。语义填充（Meter 分档、Progress 状态、Callout 底、Toast 内条）读语义令牌（静置 `<status>` 300 档、悬停 `<status>-hover` 200 档，见 `ui/schemes.md`「词表」第 3 / 4 条）；色板不强制对底 ≥3:1（量具类不强制 1:3——用户定则，粉彩审美优先）：hook 不做对比校验、不设对比基底参数，档位即档色。实测 `fixed` 对亮档 background 1.6–2.9:1、对 muted 1.3–2.5:1；暗底 3.5–8.3:1；neo 夜间 lime 面与 neon 紫面为既有低对比豁免项。
3. 两档与选档判据（用户定 2026-12-11）：`fixed` 分类色板 / `mono` 同族阶梯。标记越细越靠色相、面积越大越靠明度——折线 / 散点 / 雷达这类细笔画多系列走 `fixed`；环图 / 漏斗 / 柱 / 量表 / 热力这类大色块走 `mono`；单系列一律 `mono`（末档即 `--primary` 原值，见第 5 条），因为只有一条序列时区分度没有需求，主题色是零代价的正确解。
4. 档位解析顺序（首个命中即止）：`mode` 选项 → 探针父元素 `--chart-palette-mode` 计算值（`fixed` | `mono`）→ `count === 1` 短路为 `mono` → `defaultMode` 选项（缺省 `fixed`）。前两级由消费者强制，`count === 1` 是零配置路，`defaultMode` 才是各组件的出厂档。
5. `mono` 阶梯：count 档同色系，末档（下标最大）恒为 `--primary` 原值，逐档向背景侧推——色相取 primary 色相（primary 近无常色相时用 250），`t = i / (count − 1)`（count = 1 时 t = 1），明度 `L_i = primary.l + dir × 0.34 × (1 − t)`，chroma `c_i = primary.c × (0.35 + 0.65 t)`，gamut 外二分钳制。`dir` 由背景定：探针读 `--background`，L > 0.5 取 +1（亮底向亮推）、否则 −1（暗底向暗推）；首档明度越出 `[0.15, 0.95]` 时 `dir` 取反。首档最弱（贴近背景）、末档最强（品牌原值），中性 primary（c = 0）自然退成灰阶。
6. `fixed` 分类色板：固定 8 色 Tailwind 色板**交错排列**按序抽取（red/green/blue/orange/cyan/violet/amber/pink——相邻抽取色相差 80°+），日夜统一取 400 档（用户定则 2026-11-26：夜间与日间同色，原「暗档 300 收敛夜间亮度」取消——夜间太淡；值取安装版 Tailwind `theme.css` 真值）；超出 8 色以 `--primary` 解析色相为起点按黄金角 137.508° 续接。
7. 令牌探测：临时 span 探针读 `--primary` 与 `--background`（可指 `probeParentRef` 父元素，缺省 documentElement）；色板不分明暗档（日夜同值）；`MutationObserver` 监听根元素 class / style 变化重算（主题切换会换令牌），色值逐项相同则保留原引用不触发重渲染。
8. SSR 首帧：`useState` 初值为 `fixed` 档色板（日夜同值），渲染期不读 document；`mono` 阶梯与探针解析均在 effect 内完成，解析后色值逐项不同则替换引用触发一次重渲染，首帧与客户端解析结果一致无 hydration 偏差。
9. `useSameFamilyShades(count)`：与 `mono` 同一阶梯（同族弱→强），供只有强度维度、没有系列下标的场景（Heatmap 色阶）直接取用；两者共用同一构造器，不各写一套插值。
10. 消费方与出厂档：LineChart / Scatter / Radar（`fixed`，`count` = 系列数）、Donut / Funnel / Bar / MeterGroup（`mono`，`count` = 项数或系列数）、Gauge（`count = 1`，短路 mono，末档即 `--primary` 原值）、Heatmap（`useSameFamilyShades`）。安装与 API 正本为 `content/docs/utils/use-chart-palette.zh.mdx`。

## 待定项

1. （已解除）neon-gradient 背景分档曾依赖「hook 读根元素 dark 类」的判定；色板日夜统一后 hook 不再读 dark 类，该判定与本模块无关，neon-gradient 的背景侧配色见 `ui/schemes.md`「逐案签名」第 4 条。
