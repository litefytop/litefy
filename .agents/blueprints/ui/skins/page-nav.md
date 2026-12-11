# PageNav 皮肤（app/ui/skins/page-nav.tsx）

1. 根槽：`flex flex-wrap items-center justify-between gap-2`——两枚条目同一行，`previous` 在首、`next` 在尾；窄容器放不下时换行，不缩命中区。
2. 条目槽：复用 `chipClasses`（`ui/skins/chip-group.md` 第 2 条）承载边框、圆角、命中区与字号，再覆盖底色为 `bg-background`；hover 换表面档并成对给前景色（`hover:bg-accent hover:text-accent-foreground`），焦点走 `focus-visible:focus-ring`，过渡走 `motion-frame`；`next` 挂 `ms-auto` 守尾位，单侧缺页时仍守方向。
3. 文字槽：`max-w-40 truncate`——长页名截断，不撑破行；截断与 `nowrap` 由 chip 契约承担。
4. 图标槽：`size-3.5 shrink-0`，随文字同排、禁止被挤压。
5. 缺一侧不渲染禁用仿件（骨架已保证）；本件不自贴边框、阴影与外距——外距归消费方 `className`。
6. 专属令牌：无。
