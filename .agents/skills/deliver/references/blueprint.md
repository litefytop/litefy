# 目录与命名

1. 蓝图路径镜像源文件：`.agents/docs/blueprints/<源文件相对路径>.md`，只换根目录与后缀（`app/ui/components/button.tsx` → `.agents/docs/blueprints/app/ui/components/button.md`），与 write-blueprint 的 `new-blueprint.mjs` / `check-blueprint.mjs` 同源。
2. 皮肤按组件镜像：`.agents/docs/blueprints/app/ui/skins/<name>.md` ↔ `app/ui/skins/<name>.tsx`，只写外观（角色名、槽位、条件态），不写方案取值与骨架结构 / 状态 / 行为；各案 `design.md` 的 Components 只留专属令牌。
3. 界面域分三层（写在蓝图开头，不改路径）：`app/components/` 跨页常驻壳层件（影响所有路由）、嵌在正文的交互件（随内容页双语验收）、`app/routes/` 独立路由页（不进 `_meta.ts`、不进 llms 集合）。
4. 无单一源文件的域级说明与包级分发口径不设镜像蓝图：域规则住技能 `references/`（`icon-contract.md`、`demo-conventions.md`、`demo-templates.md`、`contrast.md`、`showcase-shared.md`）；契约与包级口径住 `.agents/docs/`（`schemes.md`、`cli-distribution.md`、`file-map.md`），登记进 `.agents/docs/README.md`。
5. `.github/workflows/**` 等工程方案不设蓝图，说明写进 workflow 注释。
6. 文档页规范（指南 / 组件导航 / 模板 / utility）不设蓝图，归 `.agents/skills/write-docs/references/pages/`。
7. 延期与范围外项写进对应蓝图，不另设待办台账；翻译欠账归 `content/docs/sync.json` 白名单。
8. 目标落不进任何域：先补域定义再建文件，不为一次任务临时开目录。
9. `public/**` 静态资产不设蓝图（`_headers`、`_redirects`、`robots.txt`、图片、字体等），改动直接施工。
10. 一份源文件一份蓝图，严格一一对应：同文件的多个组件写同一份蓝图（`### 组件名` 分区，如 `components/combobox.md` 的 ComboboxField 节），不拆第二份；源码合并 / 删除时蓝图同步合并 / 删除，孤儿蓝图即门禁失败。宁可把内部件并进唯一消费者的文件，也不留没有文档页的文件或有文档页没有的文件。

# 写法规则

1. 只写目标态（长什么样、有什么、怎么运作），不写「从 X 改到 Y / 删除 X / 重写 X」；变更记录归 git log 与 `changelog/site.md`。
2. 蓝图重写第一个执行：按目标态整文件重写（Write 覆盖）后直接施工，不再单独送审；施工中只读，发现设计错认：停 → 改蓝图 → 再施工。蓝图是以后排查与改动的依据。
3. 施工进度默认不记录；用户明确要求时只在 `temp/` 记 `<领域>.progress.md`（已完成、当前、切入点、临时清单），开工创建、完工删除。
4. 篇幅随目标复杂度：简单组件一句话即可，不凑篇幅。
5. 分层域：`components/`、`utils/` 只写骨架（结构 / 行为），`skins/` 只写外观。「外观交给皮肤」是全局约定不重复声明，只在交接接口（data 标记、槽位）提一句；骨架蓝图不写皮肤字面值（宽度、颜色、时长）。
6. 骨架与皮肤按「行为几何 vs 定值」分界：行为几何（`display`、grid 流、定位、测量容器、`colgroup` 宽度权重）留骨架；定值（尺寸、间距、字号、颜色、时长）全走 class。只有值必须内联时内联，并在蓝图注明原因。
7. 纯样式组件（无状态、无行为、无无障碍逻辑）不设骨架，只在 `app/ui/skins/` 存在（如 Badge、Card）：外观规格写进 `skins/<name>.md`，方案取值写进 design.md Components。无自有语义、无槽位、无变体的件不设组件封装（如 kbd，`@utility` 声明进方案 `index.css`，语义由消费方原生元素承担）；带语义容器或槽位的（Card、Badge）仍以组件存在；变体决定缺省字形与类型词的（Callout）另设骨架。
8. 组件按四层构建：原子骨架（最小语义单元，零样式零布局）→ 组合骨架（组装原子件并发射 `data-*` 钩子）→ 原子皮肤（逐节点出类常量，只挂自己节点）→ 组合皮肤（组装原子皮肤串并承担根容器）。皮肤禁从根用后代选择器（`[&_[data-…]]:`）给骨架自有节点定样式；例外：包装消费方自由内容与 svg 吃满（skin-rules 第 8 条）。
9. 未定事项单列「待定项」，不臆测；跨领域改造另立蓝图。
10. 槽位直渲：骨架渲染调用方内容（children 与 ReactNode 槽）不设只为挂 class 的包装容器；`classNames` / `styles` 只暴露给骨架自有元素（有行为语义的槽位容器、内部渲染件）。缺省外观由皮肤自有默认节点承担，自由数据的固定整形由皮肤包装；骨架内部渲染、皮肤无法在外层包装的槽位容器（如 chat 气泡）除外。
11. 数值标证据强度，三选一并写出来处：**示例值**（说明用法，可替换）、**经验规则**（设计惯例，无实测背书）、**实测值**（本仓库量出，改动要重新量）。时长档、间距刻度、色阶差值一律标注；行业或视频来源参数标示例值，不写成标准。
12. 蓝图带示例：目标态写到能照着施工（结构、槽位、取值），示例即源码正本；技能与文档只引用，不复写。
13. 删机制：全局搜索旧名（prop、`data-*`、类名），蓝图与文档无残留才完工。