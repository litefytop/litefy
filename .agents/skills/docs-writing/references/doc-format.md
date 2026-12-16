# 文档书写格式（content/docs/，组件与 utils 同一模板，utils 天然没有变体与键盘交互两节）

## 相关组件模块（用户定 2026-12-11，heroui 同款）

1. 相关组件是独立模块，位于**键盘交互节之后、页面底部**：以一组文字导航列出与本组件有依赖关系的其他组件（两个方向合并去重，无分组小字、无卡片、无描述），标题挂 `aria-labelledby="related-components"`。
2. 模块由 docs-shell 自动渲染，**mdx 正文禁止手写本节**（手写会与自动模块重复）；数据来自 `app/generated/component-relations.ts`（`scripts/copy-registry.js` 扫描 registry import 正反表生成，勿手改，`import type` 不算依赖），slug 命中关系表才渲染，命中不到（父组件、工具、模板页）整块不出。
3. 新增依赖关系回 `copy-registry.js` 改扫描口径，不在文档里虚构。

## 规则

1. 变体 demo 按组件尺度分档（用户定 2026-12-04）：控件档组件所有外观共用一个 `variants.tsx`（`<ComponentPreview name="<name>-variants" />`）；容器组件每个变体单独 demo、单实例（`<ComponentPreview name="<name>-<variant>" />`），默认形态归用法节 basic，变体节只挂非默认形态；派生组不重复配变体 demo，API 表文字承载。二元结构属性（direction、orientation、indicator 一类同一实例拨一个开关的）与变体同律——单实例只演示目标值，缺省形态归 basic，不在 demo 里重复出现（用户定 2026-12-10，一页 2 格左右对照取消）
2. 用法节首个 demo 前只允许一行概括：一句话、单段落，demo 已表达的观感与交互不复述、不逐条列举；机制细节（键盘、朗读、内部时钟、兼容性理由）归 API 参考与数据属性表格；额外能力（如 loading）自成小节，一行说明 + demo；文风参考 shadcn。本条由 `scripts/check-doc-format.mjs` 门禁化（组件域：中文正本全查 ≤ 100 字符、英文只查白名单内 ≤ 200 字符；utils 域不适用，其用法节规则见第 4 条），挂 `types:check` 与 prebuild，违规即失败
3. 属性描述表三列：属性、类型、说明；不设默认值列，有真实默认值的行把默认值并入说明列末尾（中文「，默认 X」、英文 ", defaults to X"），缺省行不写默认值
4. utils 文档统一模板（三节缺一不可，与组件文档同构）：`## 安装` 首行必须是 `<Installation name="与文件名一致" />`，不允许裸 npx 代码块；`## 用法` 为一行概括 + **恰好 1 个可复制代码块**（不展示效果，禁止 `<ComponentPreview>`），函数集合类（如 chart-kit）例外：可按场景分多个 `###` 小节，每个小节一行说明 + 恰好 1 个代码块；`## API 参考` 内 hook 用参数/返回值表格，纯函数集合用按场景分组的多张表格（名称 | 签名 | 说明），单函数用「一句说明 + `// =>` 标注真实输出的示例」。全文任意两个代码块之间必须有文字（示例输出用注释写进同一块），否则合并为一个。与组件配对的实时演示归该组件的文档（如 usePagination → Pagination、useUploadMonitor → Upload）。本条由 `scripts/check-doc-format.mjs` 门禁化，挂 `types:check` 与 prebuild，违规即失败
5. 组件术语用主流叫法（用户定 2026-12-16）：开箱即用的成品叫**复合组件**（Compound Component，节标题 `### 复合组件` / `### Compound Components`），组成它的最小单位叫**部件**（Parts，节标题 `### 部件` / `### Parts`）。不再使用「高阶组件」「原子组件」「可组合组件」「封装组件」。
6. 解剖（Anatomy，用户定 2026-12-16）：由多个零件拼成的组件页在 `## 用法` 与 `## API 参考` 之间放 `## 解剖`（英文 `## Anatomy`）节，内容为**恰好一个** `tsx` 代码块，只画嵌套结构、不写属性，形如 Radix 的 Anatomy。这是组件文档唯一允许的代码块。解剖块内不写任何注释（用户定 2026-12-16：不写 `{/* ... */}` 说明，来源与职责归正文与 `### 部件` 表格）。命名纪律：每个 PascalCase 名字必须在源码中真实存在——本组件导出的部件用导出名；借用的组件写真实组件名；没有组件对应的纯 DOM 包装不造名，直接省略或写原生标签。不得为了读起来整齐给借用件起本组件前缀的别名。解剖图承载完整组成，`### 部件` 的表格只列本组件自己导出的部件，借用件的属性归它自己的组件页（相关组件模块自动导航）。

## 模板（组件页示范，正本）

````markdown
---
{组件页自己的 frontmatter}
---
## 安装

<Installation name="component" />

## 用法

{此处用一行简短的描述}
<ComponentPreview name="basic" />（基础 demo 不带小标题）

### 变体（若存在）

{此处用一行简短的描述}
<ComponentPreview name="variants" />（并非所有组件都有变体，只有组件有多个外观或者其结构功能发生改变才展示，如 `Drawer` 组件的 `expandable` 变体，Button 组件的外观变体等；控件档组件所有变体用一个 demo 展示，容器组件每个变体单独 demo，二元结构属性单实例只放目标值，见第 1 条）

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

## API 参考 （如果是单组件，不存在复合组件和部件，直接展示属性描述）

### 复合组件

开箱即用的复合组件。

#### {ComponentName}

{表格：属性描述}
{表格：data-* 属性,如`data-state`、`data-placement` 等。}

### 部件

部件是复合组件的最小组成单位，用于构建更复杂的组件。

#### {ComponentName}{ComponentPart}

{表格：属性描述}

## 键盘交互（若存在）

{表格：键盘交互}

## 相关组件

{独立模块，固定在键盘交互之后、页面底部（heroui 同款）。不在 mdx 里写任何内容——docs-shell 自动渲染一组文字链接导航，手写会与自动模块重复；本节只提醒写作者该模块存在，勿自造「相关组件」章节}
````

## 文件与语言

组件页 `content/docs/component/<name>.mdx`（英文）+ `<name>.zh.mdx`（中文正本），utils 在 `content/docs/utils/`；frontmatter 与章节标题各自写各自的语言。
