# Waveform 皮肤（app/ui/skins/waveform.tsx）

做什么：Waveform 皮肤——根 `inline-flex items-center` 的竖条容器，竖条等高窄条按令牌着色、圆角，靠骨架注入的 `scaleY` 起伏；播放时给竖条令牌化的 `transition-transform` 让换帧平滑，减动效不在此处处理（骨架已停 tick）。外观全部由方案令牌作答，不写死颜色、宽度、时长。

## 组合

- [waveform](../components/waveform.md) — 使用其 `Waveform`、`WaveformProps`
- [cn](../utils/cn.md) — 使用其 `cn`、`mergeSlots`

## 步骤

1. 根：`inline-flex min-w-0 items-center justify-center` 加令牌化横向间距 `gap-x-1`；`className` / `classNames.root` 经 `cn` 合并。
2. 竖条：`w-0.5 rounded-pill bg-foreground origin-center shrink-0`，高度用一个令牌化的基准高度（取 `h-4`，单档共用），叠 `transition-transform duration-sm ease-frame` 让 `scaleY` 换帧平滑；不写裸时长与裸缓动。
3. 只动 `transform`：竖条不动 height / width 等布局属性，符合动效性能预算；`transform-origin: center` 写在这里（`origin-center`），骨架只给 `scaleY` 数据。
4. 无障碍与减动效：竖条 `aria-hidden` 由骨架置；减动效由 `useMotionPreference` 在骨架停 tick 实现，皮肤不改结构、不隐藏容器。
5. 槽位：`classNames.bar` 合并进每根竖条；`styles.root` / `styles.bar` 分别落到根与竖条。
6. 专属令牌：无（复用 `gap-x-1` / `w-0.5` / `h-4` / `rounded-pill` / `bg-foreground` / `duration-sm` / `ease-frame` 既有令牌）。
