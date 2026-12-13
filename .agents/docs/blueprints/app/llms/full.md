# LLM 全文导出（app/llms/full.ts）

做什么：`/llms-full.txt` 路由 loader——全部文档页各生成 LLM 文本后拼一份全文 Response；动态 import `@/lib/source` 避免主包携带文档源。

## 组合

- [source](../lib/source.md) — 使用其 `getLLMText`、`source`（动态 import）

## 步骤

1. `source.getPages()` 全量扫页，逐页 `getLLMText` 并行，`\n\n` 连接成单一 Response——全文一条流，无分页无 meta。