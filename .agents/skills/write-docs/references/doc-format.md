# 文档书写格式（content/docs/，组件与 utils 同模板；utils 天然没有变体与键盘交互两节）

## 相关组件模块

1. 独立模块，位于**键盘交互节之后、页面底部**：一组文字导航列出与本组件有依赖关系的其他组件（两个方向合并去重，无分组小字、无卡片、无描述），标题挂 `aria-labelledby="related-components"`。
2. 由 docs-shell 自动渲染，**mdx 正文禁止手写本节**；数据来自 `app/generated/component-relations.ts`（`scripts/copy-registry.js` 扫描 registry import 正反表生成，勿手改，`import type` 不算依赖）；slug 命中关系表才渲染，父组件 / 工具 / 模板页整块不出。
3. 新增依赖关系回 `copy-registry.js` 改扫描口径，不在文档里虚构。

## 规则

1. 变体 demo 按组件尺度分档：控件档所有外观共用一个 `variants.tsx`（`<ComponentPreview name="<name>-variants" />`）；容器组件每个变体单独 demo、单实例（`<ComponentPreview name="<name>-<variant>" />`），默认形态归用法节 basic，变体节只挂非默认形态；派生组不重复配变体 demo，API 表文字承载。二元结构属性（direction、orientation、indicator 等同一实例拨一个开关的）同律——单实例只演示目标值，缺省形态归 basic，不做 2 格左右对照。
2. 用法节首个 demo 前只允许一行概括：一句话、单段落，demo 已表达的观感与交互不复述、不逐条列举；机制细节（键盘、朗读、内部时钟、兼容性理由）归 API 与数据属性表格；额外能力（如 loading）自成小节，一行说明 + demo；文风参考 shadcn。门禁 `scripts/check-doc-format.mjs`（组件域：中文正本全查 ≤ 100 字符、英文白名单内 ≤ 200 字符；utils 域不适用），挂 `types:check` 与 prebuild。
3. 属性描述表三列：属性、类型、说明；不设默认值列——有真实默认值的行在说明列末尾写（中文「，默认 X」、英文 ", defaults to X"），缺省行不写。
4. utils 文档统一三节（缺一不可）：
   - `## 安装` 首行必须是 `<Installation name="与文件名一致" />`，不允许裸 npx 代码块。
   - `## 用法` 为一行概括 + **恰好 1 个可复制代码块**（不展示效果，禁 `<ComponentPreview>`）；函数集合类（如 chart-kit）例外：可按场景分多个 `###` 小节，每节一行说明 + 恰好 1 个代码块。
   - `## API 参考`：hook 用参数 / 返回值表格；纯函数集合用按场景分组的多张表格（名称 | 签名 | 说明）；单函数用「一句说明 + `// =>` 标注真实输出的示例」。
   - 全文任意两个代码块之间必须有文字（示例输出用注释写进同一块），否则合并为一块。与组件配对的实时演示归该组件文档（如 usePagination → Pagination、useUploadMonitor → Upload）。门禁 `scripts/check-doc-format.mjs`。
5. 术语用主流叫法：开箱即用的成品叫**复合组件**（Compound Component，节标题 `### 复合组件` / `### Compound Components`），最小单位叫**部件**（Parts，节标题 `### 部件` / `### Parts`）；不用「高阶组件」「原子组件」「可组合组件」「封装组件」。
6. 解剖（Anatomy）：多零件拼成的组件页在 `## 用法` 与 `## API 参考` 之间放 `## 解剖`（英文 `## Anatomy`），内容为**恰好一个** `tsx` 代码块，只画嵌套结构、不写属性，形如 Radix Anatomy；这是组件文档唯一允许的代码块。块内不写注释（来源与职责归正文与 `### 部件` 表格）。命名纪律：每个 PascalCase 名字必须在源码中真实存在——本组件导出的部件用导出名，借用件写真实组件名，纯 DOM 包装不造名（直接省略或写原生标签），不给借用件起本组件前缀别名。解剖图承载完整组成，`### 部件` 表格只列本组件导出的部件，借用件属性归它自己的组件页。
7. 标题不带括号：各级标题（含进 TOC 导航的小节标题）只写名称本身，不写括号注释——写 `### TableTexts`，不写 `### TableTexts（面板消费的键）`；解释放正文或表格。门禁 `scripts/check-doc-format.mjs`。

## 模板（组件页示范，正本）

````markdown
---
{组件页自己的 frontmatter}
---
## 安装

<Installation name="component" />

## 用法

{一行简短描述}
<ComponentPreview name="basic" />

### 变体（若存在）

{一行简短描述}
<ComponentPreview name="variants" />

## 解剖（多零件拼成的组件才有）

```tsx
<Cascader>
  <FieldShell>
    <CascaderTrigger />
  </FieldShell>
  <PopoverContent>
    <ListBox />
  </PopoverContent>
</Cascader>
```

## API 参考

### 复合组件

开箱即用的复合组件。

#### {ComponentName}

{表格：属性描述}
{表格：data-* 属性，如 `data-state`、`data-placement`}

### 部件

部件是复合组件的最小组成单位，用于构建更复杂的组件。

#### {ComponentName}{ComponentPart}

{表格：属性描述}

## 键盘交互（若存在）

{表格：键盘交互}

## 相关组件

{不写——docs-shell 自动渲染，此节仅提醒勿自造}
````

## 文件与语言

组件页 `content/docs/component/<name>.mdx`（英文）+ `<name>.zh.mdx`（中文正本），utils 在 `content/docs/utils/`；frontmatter 与章节标题各写各语言。