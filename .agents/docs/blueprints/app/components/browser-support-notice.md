# 浏览器支持闸（app/components/browser-support-notice.tsx）

做什么：浏览器支持闸——root 挂载的特性闸（`app/root.md`）：缺现代浏览器特性时整站替换为不支持屏，特性齐备直渲 children。

## 步骤

- 层：界面域·壳层。
- 检测：`detectMissingFeatures` 读 `HTMLElement.prototype` 特性面（现查 `popover`）；URL 带 `force-unsupported` 时强制报缺一项，供自测；服务端恒答空数组。
- 不支持屏：居中窄容器（`max-w-112`）——眉标 + 大标题 + 缺特性说明段 + 清单卡（圆角边框、`text-left`）+ 建议文案段；缺特性行解释住文件开头 `featureReasons` 字典（键 = 特性名），无解释回退特性名。
- 双语：屏面文案住 `LABELS` 字典，语言由 `stripSchemePrefix(window.location.pathname).startsWith("/zh")` 归一成键后索引 `LABELS[lang]`，解释读 `featureReasons[feature]?.[lang] ?? feature`，不写语言三元（见 `app/lib/i18n.md` 第 8 条）。