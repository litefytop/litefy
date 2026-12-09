# Group 骨架（app/ui/components/group.tsx）

- 职责：唯一的分组容器（用户定 2026-12-09：group 就是 group——只做容器，不带字段机制；字段框归 `Field`，见 `components/field.md`；同日定：中文名就叫「组」，不局限于控件——children 为任意兄弟元素）。
- 单件组件：只导出 `Group`——`div role="group"` 纯容器，children 原样透传（按钮簇场景是多枚兄弟按钮，包一层会破坏皮肤网格），不拆组合件，导出面保持最窄。
- 无状态：不发任何 `data-*`，不接管焦点与按键；`role` 可被消费方覆盖（props 在 `role` 之后展开）。
- 外观：见 `skins/group.md` 胶囊 chip——圆角收编 + 零间距网格，容器投影归外层。
