# 源码文件浏览器（app/components/source.tsx · Source / FileSource）

做什么：源码文件浏览器——顶栏 `app/ui/` 路径眉 + 分组（无样式骨架 / 皮肤 / 样式入口）文件钮，自然高度。

## 组合

- [docs-codeblock](./docs-codeblock.md) — 使用其 `CodeStage`
- [i18n](../lib/i18n.md) — 使用其 `siteDefaultLanguage`

## 步骤

- 文件列表态：同「做什么」。
- 预览态：顶栏当前文件名 + 返回钮；预览根 flex 列、默认定高 `h-128`，预览码区 `min-h-0 flex-1 overflow-hidden p-3` 撑满且不滚；CodeStage 传 `h-full! aspect-auto!` 取消 site.css 的 4:3 定窗（无层规则须 important 覆盖）改撑满码区——单一滚动条归 CodeStage 内部 `code-stage-scroll`，杜绝连续滚动条。
- 高度经 `className` 由消费方接管：传 `min-h-0 flex-1 h-auto max-h-none` 即撑满父容器（安装卡），码区随之撑满、CodeStage 单内滚；不传则默认定高 `h-128` 窗口单内滚。
- 单文件直接态（`CodeSource`，同文件导出）：入参单个 `path`，无文件列表态、无返回钮；加载复用 rawFiles + codeCache（未加载时占位「加载中…」）；结构为定高 `h-128` flex 列 + 顶栏文件名眉 + 码区 `min-h-0 flex-1 overflow-hidden p-3`，CodeStage 传 `h-full! aspect-auto!` 单内滚。消费方：`design-docs.tsx`。
- rawFiles 覆盖 `schemes/*/design.md`；`langOf` 识别 `.md` 返回 `"md"`。