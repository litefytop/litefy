# Disclosure 骨架（app/ui/components/disclosure.tsx）

做什么：披露件——原生 `<details>` + `<summary>` 实现；开合、互斥（`name`）、键盘激活全由浏览器接管；骨架仅监听原生 toggle 镜像 `open` 状态供函数槽与 `data-open`，不反向控制状态。需要受控或动画用 Collapse。

## 组合

- [collapse](./collapse.md) — 使用其 `CollapseRoot`、`CollapseRootProps`

## 步骤

1. 结构：根 `<details>`（原生属性全透传，除 `className / style / open / onToggle` 由骨架接管；`name` 透传用于互斥；`open` 不暴露，`defaultOpen` 映射初始 `open`）——`<summary>` 触发行槽（`label` + icon 盒，骨架自有 `span`、`aria-hidden`，缺省 `ChevronDown`，`icon={null}` 不渲染）+ 面板容器 `div`（`role="region"`、`aria-labelledby` 回指 summary、`id`）+ 内容体 `div`。`onToggle` 镜像状态并发出 `onOpenChange(next)`（仅通知）；根输出 `data-open`、`data-direction`。
2. 方向：`direction`（默认 `"down"`）内容在触发器下方；`"up"` 由皮肤给 details 根换 `flex-col-reverse`（原生 details 的 UA 插槽使面板非独立 flex item，DOM 重排无效）；骨架输出 `data-direction`，分隔边方向由皮肤切换。
3. 禁用：保持当前展开状态，根与 summary 输出 `aria-disabled="true"`，根另输出 `data-disabled`；summary 原生点击（含键盘）取消，内容区仍可交互。
4. `DisclosureGroup`：`items` 数据驱动（`DisclosureItemConfig`：`itemKey` + `panel`，继承除 `children / itemKey / name` 外的 Disclosure 属性），容器复用 `CollapseRoot`；`common` 提供缺省 `className / classNames / styles / icon`，item 级优先；`defaultActiveKeys` 设初始展开（item 级 `defaultOpen` 优先）；组级 `direction` 可被 item 覆盖；`accordion=true` 时以 `useId` 生成组名逐项注入 `name`（原生互斥、可全部收起）。
5. 槽位：`classNames` / `styles` 四槽 `{ trigger; icon; panel; body }`；`className` / `style` 与其余 props 落根。