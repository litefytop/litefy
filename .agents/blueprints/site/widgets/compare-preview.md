# ComparePreview 二分视图（app/components/compare-preview.tsx）

- 职责：二元属性对比舞台——单个 demo 舞台左右二分，左格默认形态、右格目标形态，一个 demo 讲清一个属性的一个目标值；mdx 名 `ComparePreview`。
- 用法：`<ComparePreview names={["<dir>-<left>", "<dir>-<right>"]} labels={["左角标", "右角标"]} />`——两格各挂一个已注册 demo（复用 demo 注册表与懒加载，左格常用该组件的 basic）；`labels` 缺省为「默认 / 目标」（英文 Default / Variant）。挂载规则归 `demo/demos.md` 第 16 条：二元属性（变体、方向、形态开关）用它，多值属性仍在一个 demo 内枚举。
- 舞台：外层与 ComponentPreview 同构（`@container` + `not-typography`，md 及以上整体 16:9 定窗 `round(up, calc(100cqw * 9 / 16), 1px)`）；窄屏上下堆叠（`border-t` 分隔）、md 起左右分栏（`md:border-s` 分隔）；每格自带 `min-h-64`、`p-2`、`*:m-auto *:min-w-0` 居中与溢出滚动，角标为格内绝对定位小徽标（`bg-hover` + `text-foreground`，`pointer-events-none`）。
- 查看源码：单页签内上下展示两格各自的 demo 源码，各带角标同名的分节条。
- 约束：只做展示编排，不含交互状态；两格 demo 各自保持单实例（第 16 条），不在 demo 文件里再包对比容器。
- 待定项：无。
