# PageNav 相邻页导航骨架（app/ui/components/page-nav.tsx）

1. 层：库域·骨架——「上一页 / 下一页」两条相邻页跳转，结构归骨架、观感归 `ui/skins/page-nav.md`；与 `pagination`（页码）分工不同：本件只答顺序里的前后两条，不排版页码。
2. 路由无关：骨架不认识 router，也不读 page tree。目标与顺序由消费方给 `previous` / `next`（`{ label, href, ariaLabel? }`），跳转经 `onNavigate(href, event)` 回交；库内零路由依赖，路由落点由消费方拼。
3. 结构：根 `<nav>`（`aria-label` 由消费方传入，缺省不写）；`previous` 在首、`next` 在尾，两侧各一枚真实 `<a href>`。缺一侧不渲染该侧，也不出禁用仿件或空位占位；两侧全缺时 `nav` 仍渲染（消费方自己决定是否挂载）。
4. 点击：普通左键（`event.button === 0` 且无 `metaKey` / `ctrlKey` / `shiftKey` / `altKey`）时 `preventDefault` 后调 `onNavigate`；带修饰键与非主键放行原生，保留新窗口打开与复制链接地址。未传 `onNavigate` 时不拦截，`href` 走原生跳转。
5. 图标：内置 `ArrowLeft`（上一页，文字之前）与 `ArrowRight`（下一页，文字之后），均 `aria-hidden`；覆盖通道 `previousIcon` / `nextIcon`（`ReactNode`），缺省渲染内置字形。
6. 可访问名：链接挂 `aria-label`，取条目 `ariaLabel`，缺省回落 `label` 文本；视觉顺序即 DOM 顺序，不用 `flex-row-reverse` 反转。
7. 槽位：根 `className` / `style`；`classNames` / `styles` 五槽——`previous` / `next`（两侧 `<a>`）、`label`（文字 `<span>`）、`previousIcon` / `nextIcon`（图标 `<svg>` 容器）。骨架自有节点之外不加包装容器，调用方内容直渲。
8. 发射：不发 `data-*`；状态只有「有目标 / 无目标」两极，无目标一侧不渲染，故无需状态标记。
