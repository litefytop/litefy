# Banner 骨架（app/ui/components/banner.tsx）

做什么：跑马灯：内容集横向无缝循环滚动，可换向、可暂停、可关闭。

## 组合

- [use-motion-preference](../utils/use-motion-preference.md) — 使用其 `useMotionPreference`

## 步骤

### 行为 / 状态

- 导出五件：`Banner`（组合）、`BannerViewport`（`div` + `aria-roledescription="marquee"`）、`BannerTrack`（动画轨）、`BannerItem`（条目 `span`）、`BannerClose`（原生 `<button type="button">`，内容为内置 X 图标）。
- `BannerTrack` 用 Web Animations API 在 `translateX(0) ↔ translateX(-50%)` 间线性无限循环；`duration`（秒，下限 1）或 `direction`（`left`/`right`）变化即重建动画，卸载 `cancel`。
- 订阅 `useMotionPreference().reduced`：reduced 或 `playing=false` 时 `pause`；偏好恢复后仍遵守播放与悬停状态；reduced 下停在轨道起点，不做静态列表回退。
- 覆盖只发生在应用级：`useMotionPreference().setMode("full")` 可在系统减弱时仍播放；Banner 不提供覆盖参数，不读写存储。
- 暂停原因与设置说明由应用根部横幅提供；骨架不含业务文案、路由或设置入口。
- `Banner` 不收 children，内容来自 `items`（`{ key?, content }`）；固定渲染 2 份 set，`-50%` 位移恒等于一份宽；首份带测量 ref，第二份 `aria-hidden`。
- 填充不变式：当且仅当单份 set 宽 ≥ 视口宽时无缝且视口恒被覆盖；不足时按 `stretch = 视口宽 − set 自然宽` 均分给每份 set 内各条目尾随 `marginRight`（`stretch / items.length`），set 撑满视口宽。
- 测量：ResizeObserver 同时观察视口与首份 set，依赖 `items`；自然宽 = 实测宽 − 当前 stretch（stretch 同步记入 ref 供下次扣除），防振荡；`styles.item` 用户传入时覆盖骨架尾随间距。
- 离屏暂停：`IntersectionObserver` 观察视口，离屏暂停、回屏恢复，仍受 `playing` / 悬停 / 减动效约束。
- `pauseOnHover`（默认 true）：hover 经内部 `hovering` 令 track 暂停；`onMouseEnter` / `onMouseLeave` 用户回调先透传；监听落根，整条区域（含关闭钮）都触发暂停。
- 组合结构：根为普通包装 `div`（`className` / `style` / 其余 props 落此层），内部依次 `BannerViewport`（占满根宽）与可选 `BannerClose`；关闭钮脱离文档流，根是其定位锚（定位类由皮肤槽位给出）。
- `closable?: boolean`（默认 false）渲染内置关闭钮；`onClose?: () => void` 点击触发，未提供则无操作；横幅不自带隐藏态、不读写存储。
- `closeLabel?: string`（默认 `"Close"`）：关闭钮 `aria-label`。
- 槽位：`classNames.viewport` / `track` / `item` / `close` 与同名 `styles`。