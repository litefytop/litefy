# 搜索索引路由（app/routes/search.ts）

做什么：`:lang/api/search` 数据 loader——fumadocs 搜索服务按语言建索引（中文走 mandarin 分词）后导出 JSON；索引进程内缓存一次，每请求直回包。

## 组合

- [source](../lib/source.md) — 使用其 `source`（动态 import）
- 文档搜索交互（`docs-search.md`，站点组件域）— 消费端按本路由返回的索引查询

## 步骤

1. 分词：en 走 english，zh 走 `@orama/tokenizers/mandarin`（输入统一小写）；zh 搜索 `threshold: 0` + `tolerance: 0` 精确口径。
2. 缓存律：`createFromSource` 要对全部文档跑分词（mandarin 最重），`cachedPayload ??= buildPayload()` 建 once 存 JSON 串——首搜建好后每请求直回；改文档 dev 需重启见新索引。