# 剪贴板复制（app/lib/clipboard.ts）

做什么：`copyText(text)` 统一复制入口——优先异步 Clipboard API，被拒或不可用时降级隐藏 textarea + `execCommand("copy")`，返回布尔成功态；调用方只认返回值不感知降级。

## 步骤

1. 主路 `navigator.clipboard.writeText`，异常吞掉进降级——降级 textarea 定位屏外（`-100vh` + 透明 + `aria-hidden` + readonly）、用完即移除，成功态由 `execCommand` 返回值决定。