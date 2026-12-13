# LLM 索引导出（app/llms/index.ts）

做什么：`/llms.txt` 路由 loader——fumadocs 内置 `llms(source).index()` 产出站点索引（页清单 + 摘要链接），Response 直出。

## 组合

- [source](../lib/source.md) — 使用其 `source`（动态 import）

## 步骤

1. 动态 import source 与 fumadocs 的 `llms`，索引生成全归 fumadocs；本文件零自定义逻辑。