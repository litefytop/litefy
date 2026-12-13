# 站点日志

只记文档站自身的变更：页面、路由、壳层、导航、站点样式与构建接线。组件与方案源码归组件日志 `changelog/ui.md`，CLI 归 `changelog/cli.md`，施工前的目标态归 `.agents/blueprints/`。最新在最上，按日期小节，只写已经做完的事，不写计划与待办。跨年后把旧年小节原样移入 `changelog/site/<year>.md`，只迁不删；不按文件个数轮替。

## 2026-12-13

- 组件与纯样式类页面去掉用法正文：`content/docs/component` 与 `content/docs/utility` 只剩安装、demo、参考表（API / 键盘 / 数据属性 / 类名）与指针说明，用法解释统一改由随 CLI 分发的技能 `references/` 承载；图表族的页首概述段一并删除，`chart-legend` 的色块形状与 `data-hidden` 说明并入 `references/charts.md`。agents 页补上通用安装器写法（`npx skills add …/tree/main/packages/cli/skill`），与 CLI 装法落到同一目录。
- 主题编辑器的圆角四档对齐 0 / 6 / 12 / 18px（写 `--radius-md`），出厂与「重置」落到「中」12px；此前 18px 出厂被读成「大」。
- minimal 方案阶梯随派生律收为 xs / sm / md / lg / xl = 4 / 8 / 12 / 16 / 24，工厂快照与首屏脚本回退同步重新生成。
- 文档站 agents 页的更新条目直链改指 `/r/changelog/ui.md`（组件日志），随日志分轨一起调整。
