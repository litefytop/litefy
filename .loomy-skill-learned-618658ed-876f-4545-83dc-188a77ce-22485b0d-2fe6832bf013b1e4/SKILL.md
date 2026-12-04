---
name: litefy-component-conventions
description: litefy 组件库的设计、文档与 demo 约定。在 litefy 中新增或重命名组件、修改 Collapse/CollapseGroup/Disclosure/DisclosureGroup 或其他面板类组件、撰写调整组件文档或增删组件 demo（变体、一页2格）时使用，避免违背已裁决的命名模型、API 默认、demo 分档与文档结构。
---

# litefy 组件库设计与文档约定

以下各项由用户逐条裁决并已落地到代码与文档，是组件库的固定口径；后续同类决策直接沿用，不要重新提案。

## 命名模型：组是父集合，手风琴是模式

- 组合组件命名为 `XxxGroup`（与 ChipGroup、CollapseGroup 一致）；「手风琴 / accordion」是互斥行为的模式名，用 prop 表达，**不是组件名**。Accordion 组件已改名 CollapseGroup，不要再提议 Accordion 命名或 `multiple` prop。
- CollapseGroup 默认各项独立展开（多开，`activeKeys: string[]`）；`accordion` 开启互斥单开，`activeKeys` 变为 `string`，点击已展开项可将其收起、允许全部关闭；全部收起时取值为 `undefined`（不是空串）。
- 组件改名直接删旧名，不留 deprecated alias。

## Disclosure 与 Collapse 平行

- Disclosure 用原生 `<details>` + `<summary>` 实现：开合状态由 DOM 接管、不支持受控、瞬时切换无动画；需要受控开合（`open` / `onOpenChange` 驱动状态）或高度动画时用 Collapse，其体积稍大；两者按场景选择其一即可。这段取舍说明必须同时出现在两个组件的文档里（位置见「文档约定」）。
- Disclosure 的 API 与 Collapse 对齐（`label` / `icon` / `defaultOpen` / `disabled` / `itemKey` / `direction` / trigger、icon、panel、body 四槽 `classNames` 与 `styles`），并有对应的 `DisclosureGroup`（items 数据驱动；手风琴模式靠给每项挂同一原生 `name` 属性实现浏览器互斥）。
- 原生 details 的渲染规则（无样式复现实验证实）：无论 DOM 中 summary 在哪个位置，UA 都会把 summary 渲染在盒子顶部；DOM 重排和 panel 上的 flex `order` 都无法翻转视觉顺序。因此 `direction="up"` 由皮肤在 details 根上换 `flex-col-reverse` 实现（蓝图已记录此规则），Collapse 是普通 div，DOM 重排即可。修改方向相关代码时不要把它「简化」回 DOM 顺序。

## 面板类组件 API 默认

- 外观用 `variant: "bordered" | "borderless"`；当前默认 `bordered`（用户未要求翻转默认）。
- 展开方向用 `direction: "down" | "up"`，默认 `down`；组级可设，item 级 `direction` 可覆盖。
- 触发行不做居中：`justify-between`、文案左对齐。
- `label` / `icon` 支持函数形式（入参 open 状态）；样式定制面统一为 trigger / icon / panel / body 四槽 `classNames` + `styles`。

## 文档约定

- 双语 mdx：`content/docs/component/<name>.mdx` + `<name>.zh.mdx`；标题可带中文名（如「Collapse Group 折叠面板组」），description 保留 accordion 等英文关键词便于检索。demo 注册名用组件名前缀（如 `collapse-group-basic`）。
- 组件间取舍/选型说明**不设独立小节标题**（用户否决过「### 与 XX 的取舍」的写法），直接写在 basic demo（`<ComponentPreview name="xxx-basic" />`）之后；可用引用块（`>`）也可不用，当前落地用引用块。
- 新组件文档必须登记进 `content/docs/sync.json`，否则 prebuild 的 i18n 同步检查直接失败（报「未登记双语」）。

## demo 组织：按组件尺度分档

- 外观变体按组件大小分两档：**控件档组件**（单控件形态、高度在控件档、无内容区；input/select 这类全宽字段高度也是控件档，归这档）所有外观共用一个 `variants.tsx` 枚举多实例（button、segment 先例）；**容器组件**（有内容区/子结构，如 collapse、disclosure、tabs、card、callout）每个变体单独 demo、单实例，默认形态归用法节 basic，变体节只挂非默认形态——collapse/disclosure 各拆 `borderless.tsx`，tabs 的 `variants.tsx` 已改名 `primary.tsx`。归属看结构不看宽度：tabs 触发条虽是控件高度但有内容面板，按容器处理。
- 派生组（collapse-group / disclosure-group）变体继承自单体，不重复配变体 demo，用 API 表 + 文字说明承载。
- 二元结构属性（direction、orientation、indicator、cell 这类「同一实例拨一个开关」）一律**一页2格**：一个源码文件、一个 demo 框内 `grid grid-cols-2` 左右两格，demo 文件以属性命名（`direction.tsx` / `orientation.tsx` / `indicator.tsx` / `variant.tsx`），左格默认右格目标、同内容、每格单实例（示范用一个数量即可），代码块里两个用法上下相邻。
- `ComparePreview` 双文件对比已整体退役（组件、蓝图、mdx 注册点删除，全库无残留）：不要为参数对比写两个近乎重复的源码文件，也不要重新引入 ComparePreview / 「二分视图」写法。
- 两格并排的根容器必须带居中令牌（check-doc-format 门禁校验）：等高两格用 `items-center` 即合规，不要写 `items-start` 再返工。

## 新增 / 改名一个组件的完整影响面

1. `app/ui/components/<name>.tsx`（无样式骨架）+ `app/ui/skins/<name>.tsx`（皮肤），更新两个目录的 `index.ts` 桶导出；
2. `app/demos/<name>/` demo 文件（增删改名时同步 `.agents/blueprints/demo/demos.md` 对应组件条目）；
3. 双语文档 + `content/docs/component/_meta.ts` 排序键 + `content/docs/sync.json` 登记；
4. `.agents/blueprints/ui/components/` 与 `.agents/blueprints/ui/skins/` 两份 blueprint（`types:check` 含蓝图同步门禁）；
5. `packages/cli/registry.json` 由 `scripts/copy-registry.js` 扫描 app/ui 生成（prebuild 会跑）；`node scripts/build-page-trees.mjs` 重跑更新 `app/generated/page-trees.ts`；
6. 验证链：`pnpm types:check`（tsc、蓝图同步、文档格式、CSS 冗余、配色、原生交互件、oxlint）→ `pnpm build` → 浏览器走查文档与全部 demo。
