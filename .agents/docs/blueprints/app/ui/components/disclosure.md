# Disclosure 骨架（app/ui/components/disclosure.tsx）

做什么：Disclosure 骨架——披露，原生 `<details>` + `<summary>` 实现（用户定 2026-12-04：去掉 JS 受控变体，Disclosure 与 Collapse 平行——原生实现、开合状态由 DOM 接管、不支持受控；需要受控或动画用 Collapse。

## 组合

- [collapse](./collapse.md) — 使用其 `CollapseRoot`、`CollapseRootProps`

## 步骤

1. 定位：披露，原生 `<details>` + `<summary>` 实现（用户定 2026-12-04：去掉 JS 受控变体，Disclosure 与 Collapse 平行——原生实现、开合状态由 DOM 接管、不支持受控；需要受控或动画用 Collapse。用户定 2026-12-09：中文名「披露件」改「披露」，与折叠面板（Collapse）二选一的关系写进两篇文档互指说明与 description，不用同名「折叠面板」避免与 Collapse/CollapseGroup 撞名）。开合、互斥（`name`）、键盘激活全由浏览器原生机制接管；骨架仅监听原生 toggle 事件镜像 `open` 状态，供函数槽位渲染与 `data-open` 输出，不反向控制状态。
2. 组合：根 `<details>`（原生属性全透传，除 `className / style / open / onToggle` 由骨架接管；`name` 透传用于原生互斥分组；`open` 不暴露，`defaultOpen` 映射初始 `open` 属性、首渲染后不再干预）——`<summary>` 触发行槽（`label` + icon 盒，骨架自有 `span`、`aria-hidden`，缺省 `ChevronDown`，`icon={null}` 不渲染）+ 面板容器 `div`（`role="region"`、`aria-labelledby` 回指 summary、`id`）+ 内容体 `div`。`onToggle` 镜像状态并发出 `onOpenChange(next)`（仅通知）；根输出 `data-open`（镜像）、`data-direction`。
3. 方向：`direction`（默认 `"down"`）内容在触发器下方展开；`"up"` 由皮肤给 details 根换 `flex-col-reverse`（DOM 保持 summary 在前——原生 details 会把首个 summary 渲染在盒子顶部，UA 插槽使 panel 不是独立 flex item，DOM 重排与 panel 上的 order 均无法翻转视觉顺序，用户定 2026-12-04：采用 flex-col-reverse 方案）；骨架输出 `data-direction`，分隔边方向由皮肤随方向切换。
4. 禁用：保持当前展开状态，根与 summary 输出 `aria-disabled="true"`，根另输出 `data-disabled`；summary 的原生点击默认动作（含键盘激活）被取消，内容区仍可交互。
5. `DisclosureGroup`：`items` 数据驱动（`DisclosureItemConfig`：`itemKey` + `panel`，继承除 `children / itemKey / name` 外的 `Disclosure` 属性），容器复用 `CollapseRoot`；`common` 提供缺省 `className / classNames / styles / icon`，item 级优先；`defaultActiveKeys` 设置初始展开项（item 级 `defaultOpen` 优先）；组级 `direction` item 级可覆盖；`accordion=true` 时以 `useId` 生成组名逐项注入 `name`（原生互斥、可全部收起）。
6. 槽位：`classNames` / `styles` 四槽 `{ trigger; icon; panel; body }` 与 Collapse 对齐（trigger 落 `<summary>`、panel 落面板容器、body 落内容体）；`className` / `style` 落根元素；props 其余键落根元素。
