# useDominantColor 图片主色（app/ui/utils/use-dominant-color.ts）

1. 职责：客户端取图片主色的 hook——返回 hex 颜色字符串，不渲染任何东西；数据探针，非 UI 形态。
2. 行为：`new Image()` + `crossOrigin="anonymous"` 预载 → 32×32 canvas 采样 → 像素按每通道 4-bit 分桶 → 最大桶求均值 → hex；半透明像素（alpha < 125）跳过；`src` 变化重取；`src` 为空直接退 fallback。
3. 降级：跨域画布污染（`getImageData` 抛错）或加载失败保持 fallback（默认 `#e0e0e0`）；load / error 均 `{ once: true }`，卸载置失活标记，迟到回调被忽略。SSR 安全：effect 不在服务端运行，服务端快照即 fallback。
4. 前提：图片源需支持 CORS；不支持时由服务端取色下发或构建期预计算。
5. 消费方：templates/app-gallery（图像卡片上部主色背景）；2026-11-30 用户定独立 hook 而非组件化、不并入 Card——取色是数据处理不是布局，Card 消费者不该都背上它。
