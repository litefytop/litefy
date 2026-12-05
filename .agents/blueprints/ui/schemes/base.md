# 共享样式基底（app/ui/schemes/base.css）

约束正本：`app/ui/schemes/base.css` 与四份 `app/ui/schemes/<slug>/index.css` 的分工。方案令牌数值的唯一权威仍是各案 design.md 的 YAML，本文件只写共享 / 专属的边界与文件职责。

## 职责

1. `base.css` 一份，承载四案同构、只随令牌值变化的部分：`@custom-variant` 全家、`@theme` 色彩命名空间重置与一一映射、`@theme inline` 动画档、全部 `@utility` 角色类、`@layer base` 的通用契约（边框默认色、字体、滚动条骨架、长文作用域）、共享 `swipe-hint-nudge` keyframes、`@property` 注册与 print 接管。
2. 视觉有差异的 utility 不复制本体，而是在 `base.css` 留内部答值槽：`--typo-*` 排版配方、`--translate-lift-x` / `--crush-transition-delay` / `--motion-frame-duration` 动效配方、`--scrollbar-*` 滚动条配方、`--bg-primary-*` 渐变位移配方；四案在 `:root` 给自己答值。选中使用 `primary`、悬停才用 `accent`。
3. utility 只声明结构、几何、动效与机制值，不写 `background-color` / `color` 的配色；配色一律由组件皮肤的 class 串显式给出，读类名即可看到背景与文字的配对。`kbd` 只留形体，`bg-muted text-muted-foreground` 与 `hover:bg-accent hover:text-accent-foreground` 归各消费槽位（Command / Dialog / FilterCombobox / Number / Password 皮肤与站点 DocsSearchTrigger）。`bg-*` / `text-*` 家族本身是配色工具类，不在禁用之列。
7. utility 去组件化（用户定 2026-12-03）：判据是「是否跨组件复用」——只服务单一组件的角色不进 `base.css`，回写该组件皮肤 class 串，读类名即见样式；跨组件复用的语义 / 机制角色才留 utility。本轮回组件五项：`tree-item` → `app/ui/skins/tree.tsx`（缩进 `ps-(--litefy-indent)` + `depthEval`、`::before` 色块几何，配色本已在 skin）、`field-label-float` → `app/ui/skins/form.tsx` 的 `fieldFloatingLabelClasses`（绝对定位 + `:has` 浮起动效）、`card-plain` → `app/ui/skins/card.tsx` 的 `cardButtonClasses`（`data-[variant=text]` 退底退边退阴影）、`drawer-static-motion` → `app/ui/skins/drawer.tsx` 的 `wrapper`（`data-[static]` + `group-data-[duration=*]/drawer` 时长门控）、`group-seam` → `app/ui/skins/group.tsx` 的 `rootClasses`（子件削角任意变体）。`base.css` 删除这五个 `@utility`；`kbd` 与 `pure-icon` / `field-invalid` / `motion-frame` 等跨消费点角色保留。
4. `bg-*` 家族本体固定两行：`background-color: var(--color-<角色>)` + `background-image: var(--fill-<角色>, none)`；`bg-disabled` 的 image 通道固定 `none`；`bg-primary` / `bg-primary-hover` 额外读 `--bg-primary-*` 位移档；`bg-primary-light` 读 `--color-primary-light` 且 image 通道固定 `none`。primary 三令牌按用户定 2026-12-05 的方案分工：`--primary` = 强色变体——solid 方案（控件激活/选中面 `bg-primary` + `text-primary-foreground`：button primary / segment / toggle / tabs primary 变体 / chart 按住 / chip primary / badge 计数 / calendar 选中日 / filter 计数 / swipe-actions 主操作 / checkbox / radio / timeline / steps / progress / switch / slider 填充与拇指 / floating-toc 滑标），同时承担品牌文字（toc / tree 激活行与 tabs line 变体 `text-primary`）、行首 marker 与焦点描边；`--primary-light` = 浅色变体——fill 方案（listbox 族选中包裹 `bg-primary-light`，亮档答同色相浅 wash、暗档答暗芯片，文字亮档随共享高亮墨色、暗档转 `text-primary`）；`--primary-foreground` = 强色块配对前景。文字级品牌指示（pagination 当前页 / chat 动作激活 / multi-select 勾 / 文档内链）读 `text-primary`。四案各答 primary 三件 + `--primary-light` + `--fill-*`，品牌梯每档答 `--primary` / `--primary-hover` / `--primary-light`，不重写本体。
5. 各案 `index.css` 只保留：① `:root` / `.dark` 令牌值、机制值与上条内部答值槽（含 `--litefy-scheme`）；② `[data-brand]` / `[data-muted]` 运行期梯；③ 方案专属补丁——`@theme` 的个案重答（字号 / 字重 / 圆角 / 阴影 / 动效档）、`::selection`、reduced-motion 零化、各案 `lattice-wave` keyframes。四案不得复制 `base.css` 的 `@custom-variant`、`@utility` 或 `@theme inline`。
6. 配色套用门禁 `scripts/check-color-pairing.mjs` 入 `types:check`，核三律：同状态撞色、背景与文字成套、utility 不藏配色；独立语义前景 `text-<status>-independent` 是机制别名，按实际背景映射过 AA，不占成套律；`primary-light` 是 fill 方案的双伙伴档（亮档 wash × 墨色 `foreground`、暗档芯片 × 品牌 `primary`），两伙伴均合法。色板成对门禁 `scripts/check-color-pairs.mjs` 同入，核字面性、成套补全（`primary-light` 双伙伴取可达最大值过 AA）与车道可辨。

## 接线

1. 每条车道仍按编译期 link 一份站点入口 CSS（如 `app/global.css` / `app/routes/*-site.css`），入口内 `@import "tailwindcss" source(none)` 后依次 `@import "../ui/schemes/base.css"` 与 `@import "../ui/schemes/<slug>/index.css"`，再 `@source` 业务目录。
2. 不在方案文件里 `@import "tailwindcss"`，不运行时切风格，不新增 `data-scheme` / `data-density` 切换入口。
3. `--litefy-scheme` 只在各案 `index.css` 的 `:root` 声明一次。
4. 开发者自定义走 CSS 变量在任意作用域覆盖，不改文件、不改组件源码。

## 验收

1. 四案 `index.css` 不再含同构的 `@custom-variant` / `@utility` / `@layer base` 复制段；role 类只有 `base.css` 一份定义。
2. 四案 × 亮暗 × 首页 / 文档页 / 示例墙的 dev 冒烟：令牌差异全部生效、签名形态不丢。
3. `pnpm types:check` 零警告（含 `check-ui-css` / `check-color-pairs` / `check-blueprint-sync`）。
