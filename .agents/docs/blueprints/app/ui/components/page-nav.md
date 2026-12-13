# PageNav 页面导航骨架（app/ui/components/page-nav.tsx）

做什么：PageNav 页面导航骨架——全站导航的统一出口，两种形态共用一枚组件：`button` 页尾上一页 / 下一页，`text` 页面内的链接导航。

## 步骤

1. 层：库域·骨架——全站导航的统一出口，两种形态共用一枚组件：`button` 页尾上一页 / 下一页，`text` 页面内的链接导航。与 `pagination`（页码）分工不同：本件不排版页码，只承载有序的导航链接。
2. 路由无关：骨架不认识 router，也不读 page tree。跳转经 `onNavigate(href, event)` 回交，库内零路由依赖，路由落点由消费方拼。
3. 形态选择：`variant` 缺省 `button`；两种形态吃各自的入口——按钮型读 `previous` / `next`，文字型读 `items`，互不串用，不做入口混搭。
4. 按钮型结构：根 `<nav>`（`aria-label` 由消费方传入，缺省不写）；`previous` 在首、`next` 在尾，两侧各一枚真实 `<a href>`，内置 `ArrowLeft` / `ArrowRight` 与文字同排。缺一侧不渲染该侧，也不出禁用仿件或空位占位；两侧全缺时 `nav` 仍渲染（消费方自己决定是否挂载）。
5. 文字型结构：根 `<nav>` 下按 `items` 顺序直渲若干真实 `<a href>`，不加列表包装；`items` 缺省或空数组时整块返回 `null`，不留空导航。
6. 点击：普通左键（`event.button === 0` 且无 `metaKey` / `ctrlKey` / `shiftKey` / `altKey`）时 `preventDefault` 后调 `onNavigate`；带修饰键与非主键放行原生，保留新窗口打开与复制链接地址。未传 `onNavigate` 时不拦截，`href` 走原生跳转。两种形态同一套判定。
7. 图标：仅按钮型内置字形——`ArrowLeft`（上一页，文字之前）与 `ArrowRight`（下一页，文字之后），均 `aria-hidden`；覆盖通道 `previousIcon` / `nextIcon`（`ReactNode`）。文字型不出图标，行尾导航箭头归 `typo-inline-link`。
8. 可访问名：链接挂 `aria-label`，取条目 `ariaLabel`，缺省回落 `label` 文本；按钮型视觉顺序即 DOM 顺序，不用 `flex-row-reverse` 反转。
9. 槽位：根 `className` / `style`；`classNames` / `styles` 六槽——`previous` / `next`（按钮型两侧 `<a>`）、`label`（按钮型文字 `<span>`）、`previousIcon` / `nextIcon`（图标 `<svg>` 容器）、`link`（文字型链接 `<a>`）。骨架自有节点之外不加包装容器，调用方内容直渲。
10. 发射：不发 `data-*`；形态由 `variant` 决定，观感归 `.agents/docs/blueprints/app/ui/skins/page-nav.md`，骨架不写类串。
