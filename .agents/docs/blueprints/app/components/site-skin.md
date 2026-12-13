# 站点皮肤上下文（app/components/site-skin.tsx）

做什么：站点皮肤的 React 上下文——`SiteSkinProvider` 下发皮肤束，`useSiteSkin` 供任意站点组件取皮肤成品；无 Provider 时抛错暴露装配缺口。

## 组合

- [site-skin-bundle](./site-skin-bundle.md) — 使用其 `siteSkin` 类型（`SiteSkin = typeof siteSkin`）

## 步骤

1. `SiteSkinProvider`：`createContext<SiteSkin | null>` 整束下发——skin 由调用方装配（车道路由层决定），本件不选择方案。
2. `useSiteSkin`：空上下文即 `throw`（错误信息点名缺 Provider 的宿主路由），防 chrome 静默裸奔——消费方拿到的必是完整束。