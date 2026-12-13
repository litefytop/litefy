# 浏览器支持闸（app/components/browser-support-notice.tsx）

做什么：浏览器支持闸——root 挂载的特性闸（`.agents/docs/blueprints/app/root.md`）：缺现代浏览器特性时整站替换为不支持屏，特性齐备直渲 children。

## 步骤

- 层：界面域·壳层——root 挂载的特性闸（`.agents/docs/blueprints/app/root.md`）：缺现代浏览器特性时整站替换为不支持屏，特性齐备直渲 children。
- 检测：`detectMissingFeatures` 读 `HTMLElement.prototype` 特性面（现查 `popover`）；URL 带 `force-unsupported` 时强制报缺一项，供不支持屏自测；服务端恒答空数组。
- 不支持屏：居中窄容器（`max-w-112`）——眉标 + 大标题 + 缺特性说明段 + 清单卡（圆角边框、`text-left`）+ 建议文案段；缺特性行的解释文案住文件开头 `featureReasons` 字典（键 = 特性名），无解释时回退特性名原样。
- 双语（`.agents/docs/blueprints/app/lib/i18n.md` 第 8 条）：屏面文案住文件开头 `LABELS` 字典，语言由 `stripSchemePrefix(window.location.pathname).startsWith("/zh")` 归一成键后索引 `LABELS[lang]`，解释文案读 `featureReasons[feature]?.[lang] ?? feature`，不写 `zh ? …zh : …en` 语言三元。
