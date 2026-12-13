# 客户端 ZIP 打包（app/lib/zip.ts）

做什么：零依赖的浏览器端 ZIP 生成——`createZip(entries)` 手写 local header + central directory + EOCD，含 CRC32 表与 DOS 时间戳，返回 Blob 供下载；样式导出等多文件打包走这里。

## 步骤

1. CRC32：启动时建 256 项查表，逐条目校验；字符串条目经 TextEncoder 转 UTF-8 字节。
2. 打包：UTF-8 名字标志位（0x0800）+ DOS 日期时间（1980 基准）；条目按 offset 串接，central directory 与 EOCD 收尾——整包进一个 Blob。
3. 边界：不做压缩（store 模式）、不加密、不流式——面向样式表这类小体量文本足够。