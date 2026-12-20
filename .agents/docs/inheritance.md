# 覆盖式复用记录（继承而非组合）

组合优于继承。write-blueprint 的组合判定与实现核对发现「模块是继承而非组合」时，在这里记一条，交用户裁决是否重写组件；裁决前不动源码。

每条记录的写法：

- 位置：继承发生的源文件与蓝图路径
- 被覆盖模块：它重复定义了谁的已有能力
- 覆盖内容：一句话说清重复了什么
- 发现日期与发现来源（组合判定 / 实现核对 / 收尾核对）
- 处置：待裁决 / 保留（用户定 日期）/ 重写（链接新蓝图）

## 记录

- 位置：`app/ui/skins/` 下 83 对源文件直连 import 其它 skin（候选清单 `temp/agent-reorg/inheritance-candidates.txt`，由蓝图批量重写的组合判定脚本机械启发产出，2026-12-13）
- 被覆盖模块：待逐对核对——候选只说明 skin A 的源文件直接 import 了 skin B，是否重复定义 B 的已有能力（覆盖式继承）还是合法组装，需语义核对
- 覆盖内容：待逐对核对
- 发现日期与来源：2026-12-13，组合判定（blueprint-rewrite 脚本启发：skins 域非 index 文件互连）
- 处置：初筛完成（2026-12-13）——83 对全部经类串重叠初筛（清单与逐对数据 `temp/agent-reorg/inheritance-verdicts.md`）：58 对零类串重叠（合法组装），25 对低嫌疑（重叠 1–2 串），0 对覆盖嫌疑；低嫌疑样本人工核对共串均为通用惯用串（`pointer-events-none placeholder:text-inherit`、`block select-none text-sm font-label tracking-label case-label`、`kbd bg-muted text-muted-fg`、`pointer-coarse:hidden max-sm:hidden` 一类），不构成对被组合模块能力的重复定义。初筛判定：无实锤覆盖式继承；如认可即全部关闭，不改源码

## 拆分候选（复制而非覆盖，待裁决）

逻辑级重复扫描（`temp/agent-reorg/logic-overlap-scan.mjs`，2026-12-13）发现的**兄弟件间逻辑复制**——无 import 关系、不构成覆盖式继承，但同一逻辑被逐字抄了多份：

- 图表族脚手架（重）：`bar.tsx` / `dual-axes.tsx` / `diverging-bar.tsx` / `funnel.tsx` / `donut.tsx` / `waterfall.tsx` / `treemap.tsx` / `radar.tsx` 之间互相复制「hover + legend hover + 隐藏集 + 画布宽 + 标签步距 + readout」状态机与脚手架，最重一对 15 行逐字相同 — 处置：**重写**（用户定 2026-12-13）：交互状态机与压暗判定已抽 `.agents/docs/blueprints/app/ui/utils/chart-scaffold.md`（`useChartInteraction` + `chartDimmed`），八个骨架全部改用，几何与绘制留各图；已过 types:check / lint / 图表测试
- 数值解析（中）：`number-stepper.tsx` 复制 `number-field.tsx` 的数值 parse / 受控态 / blur 提交逻辑 13 行 — 处置：**保留，不拆**（用户定 2026-12-13：两者不是同一类组件，无法组合；解析逻辑保持各自自足）
- 下拉字段族接入样板（轻）：`select` / `multi-select` / `cascader` / `combobox` / `multi-combobox` 各自复制 Field 接入样板（validate props、hint footer 四键、composeBody）9–15 行 — 与 field.md 契约一致的自足样板，shadcn 模型下可接受；如收敛可抽 dropdown field shell。处置：待裁决
- 模板页懒加载卡（轻）：`templates-detail.tsx` ↔ `templates-gallery.tsx` 复制 lazy demo 卡样板 9 行（站点侧，量小）。处置：待裁决
- 已核对为良性惯用行、不立案：collapse-group ↔ disclosure（组配置 merge 写法）、checkbox ↔ radio、input ↔ textarea（字段 chrome 行）
- 备注：`line-chart.tsx` 的 canvas 隐藏态与同一状态机同构，暂未迁移（绘制走 hiddenRef 旁路），后续需要再并进 chart-scaffold


