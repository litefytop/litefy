---
name: optimize-performance

description: 在性能优化改动前与收尾时介入，防止既有优化被当作冗余移除。做性能优化相关工作时使用。
---

# 优化前

1. 先 grep 蓝图「性能约束」标记并通读改动域蓝图：目标位置已有优化记录的，现状即优化态，不重做、不换实现；确有更强方案要先经用户同意替换，不得默认旧优化失效（根 `AGENTS.md`「安全与边界」节）
2. 未记录不等于未优化：动手前以代码为准核实现状；慢在哪先测——浏览器 Performance 面板或计时日志为准，dev 目测不算证据

# 优化后

1. 在改动所属蓝图（落位见 delivery 技能 blueprint 参考）新增或改写条目，条目以「性能约束：」开头；用户当轮拍板的优化标注（用户定 日期），补标历史条目只加前缀不改原文，写清机制（缓存键、单例对象、懒加载对象）与为什么不能简化回去
2. 蓝图是唯一真相源：不另建性能优化清单文件，也不用代码注释代替蓝图条目
3. 收尾照 blueprint-writing 的收尾核对对比蓝图与源码，门禁全绿才算完工

# 防回退

1. 「性能约束」条目视为行为契约：后续改动要移除或弱化其中的缓存、单例、懒加载，先经用户同意并同步改写蓝图条目，再动代码
2. 现有约束索引：grep `.agents/docs/blueprints/` 内「性能约束」即得全量；文档代码块高亮链路见 `.agents/docs/blueprints/app/components/mdx.md`、`.agents/docs/blueprints/app/components/docs-codeblock.md`、`.agents/docs/blueprints/app/components/component-preview.md`
