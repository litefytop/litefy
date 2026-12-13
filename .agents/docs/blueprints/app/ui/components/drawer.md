# Drawer 骨架（app/ui/components/drawer.tsx）

做什么：原生 `<dialog>` 抽屉：四向滑入滑出、内置拖拽调尺寸；锁滚由全视口滚动壳承载。

## 组合

- [scheme-duration](../utils/scheme-duration.md) — 使用其 `getTransitionDurationMs`
- [trap-tab-key](../utils/trap-tab-key.md) — 使用其 `trapTabKey`
- [use-drag](../utils/use-drag.md) — 使用其 `useDrag`

## 步骤

### 行为 / 状态

- 导出 `DrawerRoot`、`DrawerStage`（滚动定界层，带 `data-placement`）、`DrawerWrapper`（`data-placement`/`data-size`）、`DrawerDrag`、`DrawerContent` 与 `Drawer`；`open`、`onOpenChange` 必传
- `placement` 默认 right，`size` 默认 md；骨架不推导方向，拖拽柄与内容的方向外观由皮肤从 placement 推导解析
- 开关（`useLayoutEffect`）：位移动画由 WAAPI 承载——开 → `showModal()` 后对 wrapper `animate()` 位移关键帧（起点 `transformMap[placement]` 屏幕外、终点 `translate(0, 0)`，`fill: forwards` 定格）；关键帧自带起点，不依赖预置屏幕外样式，规避 `display:none` 起始态过渡不起步的坑。关 → 反向关键帧，`finished` 与 `getTransitionDurationMs` 兜底定时器先到者触发 `close()`。时长与缓动读面板 computed `transitionDuration`/`transitionTimingFunction`（皮肤 `duration-md ease-frame` 令牌声明，减动效令牌清零即瞬时）；开/关各自先 cancel 在飞动画（`animRef`），`openRef` 校验保持；不再设内联 transform、不再监听 transitionend
- `openRef` 记录最新开关，兜底定时器与 `finished` 关闭都先校验仍未打开
- `onCancel` 一律 `preventDefault`，再 `onOpenChange(false)`、`onCancel(e)`；背景点击判 `target === currentTarget || target === stageRef.current`（stage 为透明全视口背景点击面，遮罩由原生 `::backdrop` 提供，不靠 pointer-events 穿透），命中先 `onOpenChange(false)` 再 `onBackdropClick(e)`；`stageRef` 挂 DrawerStage
- Tab 经 `trapTabKey` 在 dialog 内循环；锁滚由壳承载（同 Dialog），无 JS 锁滚
- `drag` 布尔内置档（开箱即用，无外部手势接口）：传入即渲染拖拽柄并在骨架内部接 `useDrag` 自管调尺寸——起点取面板实测 `offsetWidth`/`offsetHeight`（主轴随 placement 推导），增量按方向映射（left `+dx`、right `-dx`、top `+dy`、bottom `-dy`），下限钳 80px 常量，上限交给皮肤 `max-w-full`/`max-h-full`；尺寸落 wrapper 内联 `width`/`height`（未拖拽过不写内联，rem 档生效），`styles.wrapper` 仍可覆盖；抽屉关闭期间拖拽 disabled。定制拖拽语义（swipe-to-close、snap 点、拖到最小值关闭）不做进成品——经原子件 `DrawerDrag` + `useDrag` 自组
- `resize.isDragging` 取反落 wrapper 的 `data-static` 标记（未被拖拽即存在，拖拽期间缺席）——状态语义为「是否静止」，动画类只挂 static 态，拖拽期间令牌缺席即无过渡
- `className`/`style` 落 dialog，其余 div props 与 `ref` 落 wrapper；dialog 无 `data-open` 标记
- 槽位：`classNames.stage/wrapper/drag/content`；`styles.stage/wrapper/drag/content`
