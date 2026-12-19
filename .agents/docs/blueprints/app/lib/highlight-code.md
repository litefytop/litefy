# 预高亮分片装载（app/lib/highlight-code.ts）

做什么：`?highlight` 分片的数据形状与模块级装载缓存——`HighlightedCode` 类型、按 loader 身份缓存已完成结果与进行中 Promise，供源码面板重复挂载同步命中。

## 步骤

1. `HighlightedCode`：`{ code, html, lang }`——原文（复制钮用）、构建期 shiki 产出的 HTML、语言名。
2. `peekHighlightedCode(load)`：同步读已完成结果，没有返回 null；渲染首帧优先用它，重开面板无空窗闪烁。
3. `loadHighlightedCode(load)`：按 loader 函数身份复用进行中 Promise / 已完成结果，同一分片整个会话只取一次；失败不进结果表。