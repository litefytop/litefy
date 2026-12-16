# Utility 样式类文档（content/docs/utility/ 八篇）

- 本规范约束 `content/docs/utility/` 八篇正文（中文正本 `*.zh.mdx`）与 `utility/_meta.ts` 篇目；样式类源码正本归 `ui/schemes/` 各蓝图（kbd、capsules、paper、texture、chip、skeleton 见对应蓝图，card、typography 尚无独立蓝图）。
- 篇目按 `_meta.ts`：capsules / card / chip / kbd / paper / skeleton / texture / typography；纯样式件无安装节——「类随方案样式层自带，无需安装」写进正文，不设 `<Installation>`。
- 章节结构统一四段：frontmatter（title / description）→ `## 用法`（一段概括 + `<ComponentPreview>` demo + 必要补充）→ `## 类名参考`（类名表，单类名件也列表，表后一段消费方组合说明）→ `## 键盘交互`（纯样式件一律写明不接管按键）。
- 文风与双语纪律归技能 `SKILL.md` 第 7、10 条；demo 归 `demo/demos.md`。

## 篇目

1. capsules（胶囊）：`capsules` 单类名——簇壳收编圆角、整组投影归外容器；子件阴影与 hover 被硬禁。
2. card（卡片）：`card` 卡框 + `card-button` 可点卡态两行；表后附内容尺寸四档（sm / md / lg / xl）配方表；CardSelect / PreviewCard 同源引用。
3. chip（标签）：`chip` 单类名——单行标签壳：`min-h-5` 定高、`rounded-sm` 圆角、`border-control` 边宽、`px-2` 内边距、`text-xs` / `leading-4` 排版、不换行；表后附七档配色配方表（surface / primary / outline / success / warning / destructive / info），配色由消费方类串组合，可点标签走「text 按钮套 chip」。消费方：chip-group 的 chip 槽、展示卡标签、外观面板预览、flat / neon 示例页、app-gallery 与 download-list 模板。
4. kbd（键盘按键）：`kbd` 单类名——键帽形体：行内贴排、`--spacing` 定档、border-frame 描边、固定小圆角、mono 小字排版、subtle 投影。配色由消费方类串给出——静置一档 `bg-muted text-muted-fg`，禁用态按 `disabled` / `disabled-fg` 配对；静态件禁 hover 动效。提示性键帽车道：粗指针或窄于 40rem 不显形，显隐由消费方壳控或键帽双隐藏（`pointer-coarse:hidden max-sm:hidden`）。消费方：Command `shortcut` 与 footer 键帽、Dialog 关闭键、FilterCombobox / Password `hintKey`、DocsSearchTrigger 的 Ctrl K 角标；键名语义随原生 `kbd` 元素自带。
5. paper（纸张）：`paper-*` 纸型全集（CSS 规范命名纸型 + 方向后缀）+ `paper` 自定盒；档位即命名纸型，正文写换纸就换类与打印注意事项；打印按钮只在细指针设备显形（`pointer-coarse:hidden`，移动端 iframe 打印落父页面），正文一并写明。
6. skeleton（骨架）：`skeleton` 单类名——`motion-safe` 门控的脉冲动画，`--animate-pulse` 动效档随方案重答（minimal 柔和两极、neo 硬切两档）；底色与形状由消费方类串组合（惯例 `bg-muted rounded-md`）。消费方：Avatar / Image 默认加载层、站点水合骨架（hydrate-fallback / templates / example-wall / component-preview）。
7. texture（纹理）：`texture-dots` 点阵 + `texture-grid` 方格网格两行——`::before` 覆盖层铺图案，`--texture-ink` / `--texture-pitch` / `--texture-dot` / `--texture-line` 机制值定色与密度；正文说明纹理只管面里的花纹、异形与裁切归几何，`bg-*` 卡面照常叠加并随圆角裁切；demo 两个（`basic` 点阵、`grid` 方格网格）。
8. typography（排版）：`typography` 作用域容器 + `typo-*` 各文字件类名清单；结构以页面正本为准。

## 交付状态

- 中文为正本；改中文后把 slug 移出 `content/docs/sync.json` 白名单记账欠账，英文发版前一次性补齐再登记。
- 验收 = dev 自测相符 + 双语门禁脚本。
