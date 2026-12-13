# 架构

写清楚「为什么这样分、数据怎么流」。目录职责表与文件落位见 `.agents/docs/file-map.md`，本文不重复清单。

## 三个项目、三条边界

1. **UI 库** `app/ui/`：源码分发正本。shadcn 模型——组件按文件复制进用户项目，不发 npm 运行时包，所以正本必须留在应用源码树里。
2. **文档站** `app/` 其余目录 + `content/` + `public/`：路由、壳层、双语文档、llms 入口。
3. **CLI** `packages/cli/`：npm 包 `litefy`，按注册表把选中组件源码写入用户项目；`packages/theme-tint/` 是自定义风格的运行时换色引擎。

UI 库不搬进 `packages/`：搬出 `app/` 会脱离 Vite/Tailwind 扫描根与 `@/*` 别名。项目边界靠规则声明，不靠目录搬家。

## registry 数据流

`app/ui` 源码是唯一上游，下游全是派生物：

```
app/ui/ 源码
  → scripts/copy-registry.js 生成 packages/cli/registry.json（prebuild 第一步）
  → 站点构建把条目镜像到 public/r/（消费方在线安装的数据源）
  → scripts/sync-sources.mjs 把 registry 指向的源文件镜像进 packages/cli/sources（CLI 离线安装兜底）
```

改 `app/ui/` 后不需要手动同步任何下游；派生物全部由脚本在构建期重新生成，不手改。

## 方案体系

- 方案包在 `app/ui/schemes/<slug>/`，只有 `index.css` 与 `design.md`（设计语言正本，中英两份，英文攒批翻译）。
- 四案同构的共享样式基底在 `app/ui/schemes/base.css`；方案文件只留令牌值、历史兼容的色梯块与签名补丁。
- 外观全部由 CSS 变量令牌作答：骨架零样式，皮肤组装类串，方案切 token。新增第三套及以后的风格的流程见 new-scheme 技能。

## 页面族与车道

站点路由以 STYLE_TEMPLATES 为单一事实源：routes.ts、预渲染清单与链接白名单都由它比对（`scripts/check-lane-routes.mjs` 门禁）。页面族为首页 / docs / showcase / tools/color / tools/appearance，每条车道只 link 自己的样式入口。

## 双语机制

`content/docs/` 中文正本 + 英文译文；`sync.json` 是双语同步白名单——改中文后把 slug 移出白名单，英文补齐后再登记。`scripts/check-i18n-sync.mjs` 拦截未同步项，因此翻译攒批期不跑 build，日常交付以 dev 自测为准。
