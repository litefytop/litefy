# 切换风格引导卡（app/components/style-switch-card.tsx）

做什么：切换风格引导卡——默认首页 hero 右栏的落位卡（条件见 `app/routes/home.md`）：默认路由（自定义槽）渲染本卡，预设车道仍用 `ShowcaseCard`。

## 组合

- [use-motion-preference](../ui/utils/use-motion-preference.md) — 使用其 `useMotionPreference`

## 步骤

- 落位：同「做什么」。
- 本卡只做风格画廊，不做提示卡——卡内无引导段落，只有一行小标题「预设风格」/ `Preset styles`（区域标签）。
- 卡体：`Card`（`max-w-none` 撑满 hero 右栏，与预设车道的 `ShowcaseCard` 同宽；`classNames.inner` = `flex flex-col gap-3 p-6`，内距与 `CardLink` 的 `p-6` 一致）。
- 画廊：`Pager`（`@/ui/components`，`loop`、`slide`，根 `style={{ aspectRatio: "2 / 1" }}`）一页一张该预设自己首页的缩略图（`Image` 满幅、`rounded-md`、2:1 素材），缩略图左下角压 `bg-background` 名称牌（`border-hair border-border`、`text-xs font-medium`），右下角 `ArrowUpRight`；整页是 `Link` → 该车道首页 `${pathPrefix}/${lang}`，`aria-label` / `title` =「打开该风格首页」/ `Open this style's home`。
- 缩略图取 `lib/style-thumbs.ts` 的 `STYLE_THUMBS`（`app/assets/showcase/*.webp`，与 `ShowcaseCard` 同一份映射）。
- 自动播放：6s 一页，`useMotionPreference().reduced` 为真或指针 / 焦点进入时暂停（`held` 状态由 `onPointerEnter` / `onPointerLeave` / `onFocusCapture` / `onBlurCapture` 驱动）；卸载清定时器。
- 控件：画廊下方居中一组指示点（`Button` 纯图标方盒 `size-control`，内芯 `span`：当前页为 `w-6` 胶囊条 `bg-primary`，其余为 `w-1.5` 圆点 `bg-track-line`；点击直达该页，当前项 `aria-current="true"`，组 `role="group"` 带「选择预设风格」/ `Choose a preset style` 标签）；不设左右箭头，翻页由指示点点击、触摸手势与 6s 自动播放承担。
- 次级链接：「定制默认风格」/ `Customize the default style` → `/{lang}/showcase/custom`，`Palette` 图标 + `primary` 文字。
- 文案随 `lang`，LABELS 内置组件文件。