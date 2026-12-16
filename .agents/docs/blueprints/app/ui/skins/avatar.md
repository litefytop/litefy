# Avatar 皮肤（app/ui/skins/avatar.tsx）

做什么：Avatar——Image 的头像预设（Badge 同款 skin-only 单件，用户定 2026-12-16 去冗余：删除 `components/avatar.tsx` 转发层，皮肤直接复用 headless Image），44×44，`md` 圆角（跟随主题圆角阶梯，与控件同档，不做专属令牌），`border` 描边（颜色走 `border` 令牌）+ `shadow-base` 抬起，`bg-muted` 背景色，裁切溢出。

## 组合

- [image](image.md) — 使用其 `Image`、`ImageProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 定位：Avatar 就是 Image 的头像预设——`AvatarProps` 本地声明为 `ImageProps` 去掉必填 `src`（`src` 可省略，缺省归一为 `""` 按 failure 处理直接走 fallback）；`className` / `style` 作用于根容器、`classNames.view` / `styles.view` 作用于图片槽，与 Image 同名同义，不再设 `skeleton` / `classNames.image` 别名；三态渲染（`loadingNode` → img → fallback）、懒加载与放大能力全部由 Image 承担，消费方传 `fullSrc` 即启用放大。
2. 外框：44×44，`md` 圆角（跟随主题圆角阶梯，与控件同档，不做专属令牌），`border` 描边（颜色走 `border` 令牌）+ `shadow-base` 抬起，`bg-muted` 背景色，裁切溢出。
3. 图片槽：`view` 槽铺满整格（`size-full object-cover`）。
4. 缺省加载占位：调用方未传 `loadingNode` 时，皮肤渲染自有的 shimmer 块（自带样式：铺满整格、`bg-muted` 底色 + 共享 `skeleton` utility 脉冲（`motion-safe` 门控，`data-motion="reduce"` 下压平）。
5. 缺省失败占位：调用方未传 fallback 时，皮肤渲染自有的空底格子（自带样式：铺满整格、`muted` 背景色，与外框底同档）。
6. 文字 fallback：调用方传字符串时，皮肤包进自有的居中文字 span（`p-3` 居中，`text-base` + label 三项，`muted` 背景色配 `muted-fg` 文字色）；传元素时原样渲染，外观归调用方。
