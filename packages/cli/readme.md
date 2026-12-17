# Litefy · 源码本地化的 React 组件库

- 组件骨架与皮肤、钩子、工具、方案样式表以源码文件复制进你的项目，之后归你改。
- npm 包名 `litefy`，可执行文件 `litefy`，版本与 `registry.json` 一起发布。
- 骨架零 class、零样式钩子，只发逻辑 `data-*` 与 aria；`add` 会把骨架与对应皮肤一起装好，外观由风格方案的样式表驱动，业务代码只从 `@/ui/litefy/skins` 导入成品（骨架只服务于皮肤）。

## 前提条件

- React 19+（用了 React 19 的新特性，低版本不兼容）
- TypeScript
- Tailwind CSS 4：方案样式表是纯主题层，须接进你自己的 Tailwind 入口（先 `@import "tailwindcss"` 再 `@import` 方案 `index.css`）；没有 Tailwind 就生成不出皮肤写的工具类

## 命令

| 命令 | 做什么 | 联网 |
|------|--------|------|
| `litefy init` | 生成 `litefy.json`，逐步交互选定：先选图标库（lucide / tabler / phosphor 三库对等，各 35 个成品字形；lucide 是默认值、内联 SVG 零 npm 依赖），再选方案（minimal / neo-brutalist / neon-gradient / flat-minimal，默认 minimal），随后建 `ui/litefy/{components,skins,styles,utils}`、`ui/litefy/ai/index.ts` 聚合 barrel 与 `ui/litefy/ui/index.ts`、装依赖，并把所选库的 35 个图标文件落进 `ui/litefy/icons/`；同时把该方案 `index.css` 与 `design.md` 装进 `ui/litefy/styles/`；也支持 `-s` / `-i` 参数直接选定、跳过对应提问 | 装依赖与样式表时 |
| `litefy style [scheme]` | 原地切换风格方案：下载并强制覆写 `styles/index.css` 与 `styles/design.md`，改写 `litefy.json` 的 `scheme` 与 `styles.installed`；组件、皮肤、桶文件与 npm 依赖都不动，Tailwind 入口仍只 import `styles/index.css`；不带参数列出当前方案与可选方案。`--preset <code>` 导入站点主题编辑器「复制预设码」或「导出 Prompt」给出的 `litefy1.…` 预设：写入 `minimal` 全量样式 + 派生覆盖块，生成自定义 `design.md` 参考，`litefy.json` 记 `scheme: "custom"` 与 `stylePreset`，之后 `add` / `update` / `repair` 按预设码重新生成这两个文件；切回内置方案会清除 `stylePreset`。也可用语义参数 `--primary <color>`（颜色槽另有 `--muted` / `--accent` / `--background` / `--chart` / `--shadow-color` 与 `--dark-…` 深色版）、`--radius <px\|rem>`、`--shadow <soft\|halo\|glow\|inner\|layered\|elevation>` 覆盖，颜色接受 Tailwind 调色板名（如 `slate-900`）、`oklch(...)` 或 `#rrggbb`；与 `--preset` 同用以预设码为底，只给语义参数时以当前 `stylePreset` 为底（否则从 `minimal` 出厂快照起步），合并后写回 `stylePreset`；位置参数方案名与自定义参数互斥 | 是 |
| `litefy add [components...]` | 下载组件骨架并随装对应皮肤，解析每条 `dependence` 带出依赖；图标库以 `litefy.json` 里 init 时选定的值为准，add 不能修改；方案用 `litefy style <scheme>` 切换，add 按当前 `scheme` 同步样式；纯样式组件（callout / card / badge 等）没有骨架，直接安装皮肤文件 | 是 |
| `litefy install` | 一次性装上 registry 的全部条目；图标库同样只随 init 选定，方案按 `litefy.json` 的 `scheme` 同步 | 是 |
| `litefy rm <names...>` | 删除已装文件（含随装皮肤）并更新配置与导出 | 否 |
| `litefy repair` | 以 `installed` 清单与项目级选择为真相源补拉缺失文件（含组件皮肤、纯样式件、按 `iconLibrary` 补齐的 35 个图标字形、方案 `index.css` + `design.md` 与技能文件）、重建三条 lane barrel 与根 barrel；不删除已移除的旧条目 | 是 |
| `litefy update` | **已有项目的升级通道**：比对 `litefy.json` 版本与 registry 最新版本（`ai/changelog`）；无论是否落后都先做结构对账——清理 registry 已移除条目并删除其残留文件（含旧 `icons` 桶 / 旧 `icon-*`）、按当前 `type` 迁移 components ↔ skins 车道、按 `iconLibrary` 补齐 35 个图标字形、按 `dependence` 闭包补拉新版本新增依赖与皮肤、补齐缺失的已装文件 / 方案 `index.css` + `design.md` / 技能、重写三条 lane barrel 与根 barrel；落后时再按 `installed` 整包重拉覆盖（不要求 `-o`）并输出旧→新版本的变更小节，末行提示把输出交给 AI 做迁移检查；已是最新也执行对账与缺失补齐 | 是 |
| `litefy prompt` | 打印给 AI 编码助手的完整接入指令（默认英文，`-l, --lang zh` 切中文）；指令正本随 CLI 源码发版（`src/prompt/text.ts`），`npx litefy@latest prompt` 取到的永远是最新版，智能体接入页的可复制引导句只让 AI 运行它 | 首次拉包时 |
| `litefy clean` | 修剪配置里本地已不存在的记录 | 否 |
| `litefy uninstall` | 删除全部本地 Litefy 目录与 `litefy.json`；业务代码里手写的 import 要你自己清 | 否 |

**选项**：`-y, --yes` 跳过交互并自动装 npm 依赖（init 的图标库与方案两项即使带 `-y` 也必须回答，是项目级决定；单独 `init -y` 用默认值 lucide + `./src` + minimal）；`-o, --overwrite` 覆盖已存在文件；`-a, --all` 只为兼容保留，样式一律整套装。图标库没有 add/install 选项，只在 `litefy init` 选定并写入 `litefy.json` 后续安装照此执行；方案在 init 选定（先图标库后方案，必须选定一套方案，默认 minimal），之后可用 `litefy style <scheme>` 原地切换（整包覆写 `styles/index.css` 与 `styles/design.md`，不动组件、皮肤与依赖），或用 `litefy style --preset <code>` 导入主题编辑器预设（`scheme` 记为 `custom` 并存下 `stylePreset`），或用 `litefy style --primary slate-900 --radius 6px --shadow glow` 这类语义参数覆盖自定义快照（`--primary` 等颜色槽接受 Tailwind 调色板名 / `oklch(...)` / `#rrggbb`，深色槽加 `--dark-` 前缀，另有 `--radius` 与 `--shadow`）；init 另带 `-s, --style <scheme>` 与 `-i, --icon-library <lib>`，带参跳过对应提问并在安装前校验取值（非法方案 / 图标库直接报错列出可用项，不半途建项目），配合 `-y` 可全无人值守；组件的图标 import 永远指向 `../icons/icon-*`（相对路径，跨库不变），init 按所选库装 35 个字形文件到 `ui/icons/`（没有桶，一个字形一个模块）；lucide 与他人同一机制，不是特例——只是它的成品是内联 SVG、不带 npm 依赖，tabler / phosphor 的成品是薄包装，会顺带装各自 npm 包；后续 add 解析 `icon-*` 依赖时同步该库对应文件，已存在也覆盖、不要求 `-o`；某库缺某个字形时该库成品本身已是内联回退，标签 `sourceNames` 保留契约名；换库须删掉 `litefy.json` 重新 `init`（图标目录会被整份覆盖），建议随后跑一次类型检查。

未 `init` 直接 `add` / `install` 会先自动走初始化（逐步交互：先选图标库，再选方案，必须选定一套方案）。`litefy.json` 的路径字段不要手改；自行挪目录要同步改导入路径，CLI 不替你改写。

已有项目升级不需要删 `litefy.json` 重跑 `init`：`litefy update` 会自动补齐 init 才有的项目级资源（图标库 35 个字形、方案 `index.css` + `design.md`、聚合导出、技能）并清理旧版本残留；只想补缺失文件、不动旧条目时跑 `litefy repair`。`init` 遇已有配置会拒绝执行并提示改用 update / repair；换风格用 `litefy style <scheme>` 原地切换（只覆写 `styles/index.css` + `design.md` 并改配置里的 `scheme`，不动组件与依赖），仅重选图标库才需要删配置重跑 init。

## litefy.json

五层（`components` / `skins` / `utils` / `templates` / `styles`）各自记 `path` 与 `installed`，导出文件由 CLI 整份重写。默认父目录 `./src`，即 `./src/ui/litefy/components`、`…/skins`、`…/utils`、`…/templates`、`…/styles`；`styles/` 放方案 `index.css` 与 `design.md`，样式表按别名 `@/ui/litefy/styles/index.css` 接进你的 Tailwind 入口。业务代码只从 `@/ui/litefy/skins` 引用成品组件（骨架只服务于皮肤，不要从 `@/ui/litefy/components` 或裸 barrel `@/ui/litefy` 导入），hooks 与 utils 从 `@/ui/litefy/utils` 引用。

根 `scheme` 是项目选定的风格方案：`litefy init` 交互选定（`-y` 默认 minimal）时写入，之后用 `litefy style <scheme>` 原地切换改写；每次 `add` 按它自动整包同步该方案样式表。`scheme` 为 `custom` 时根 `stylePreset` 保存主题编辑器预设码：由 `litefy style --preset <code>` 写入，`add` / `update` / `repair` 按它从 `minimal` + 派生覆盖块重新生成 `styles/index.css` 与自定义 `styles/design.md`，切回内置方案时删除该字段。根 `iconLibrary` 是项目选定的图标库（lucide / tabler / phosphor，三库各一套 35 个成品字形），只在 init 选定，add 照它解析 `icons` 与 `icon-*` 依赖到 `ui/icons/`；旧配置缺少 `iconLibrary` 时按 lucide 继续可用。根 `version` 是项目共享的 Litefy 版本，与 `changelog/ui.md` 最新小节一致（组件版本；npm 包版本是 CLI 本体版本，两轨分开）：`init` 创建配置时写入；`add` 成功安装或覆盖资源、`repair` 成功恢复文件、`update` 升级成功时更新。`rm` 与 `clean` 不改变该版本，旧配置缺少任一字段时仍可继续使用，后续写入配置时补齐。根 `skill` 记录 AI 技能的落盘路径，由 `init` / `install` 写入、`update` / `repair` 刷新，`uninstall` 连同技能目录一并删除。

## AI 技能

`init` 与 `install` 默认把技能装到 `.agents/skills/litefy/`（Qoder、Cursor、Codex、Gemini 等工具自动发现该目录；Claude Code 自行复制到 `.claude/skills/`）：`SKILL.md` 是入口，`usage.md` 收跨组件默认用法，`references/` 按族收逐组件用法（动作、表单、导航、数据、反馈、浮层、图表，外加纯样式类与场景模板），`scripts/` 带三份自检脚本（`check-color-pairing.mjs` 查同状态撞色、背景与文字色成套、utility 不藏配色；`check-text-background.mjs` 查配对前景必须落在同角色背景上、禁止裸 `text-<role>`；`check-style-usage.mjs` 查业务代码是否误从 `components` / 裸 barrel 导入骨架、样式表是否接入 Tailwind 入口，纯 Node 内建、读 `litefy.json` 推导源码根）。技能正文是给 AI 的消费规则：先消费已安装清单、文档入口（llms.txt / 每页 .md）、工程内随方案安装的 `styles/design.md`、UI 用法（先读入口与对应族的 references 再生成，改完跑 `scripts/` 下的自检）、风格切换（`litefy style <scheme>` 一次性整套切换，不动组件与依赖）以及更新指令（用户要求更新时运行 `npx litefy update` 并按输出做迁移检查）。技能文件不含版本号；项目版本以 `litefy.json` 根 `version` 为准，正文有一句话指向。不用 CLI 的工程可以换通用安装器：`npx skills add https://github.com/litefytop/litefy/tree/main/packages/cli/skill`，落到同一目录。

## 可装资源

条目逐名等于 `packages/cli/registry.json`，文档不参与判定。

- 组件 73：条目附 `skin` 字段，`add` 时骨架与皮肤一起落位
- 图标库 3：`icons/lucide`、`icons/tabler`、`icons/phosphor`——每库 35 个成品字形条目（`icons/<lib>/icon-<kebab>`），只落 `ui/icons/icon-<kebab>.tsx`（与 `components/` 平级，绝不进 components），没有桶、不进 barrel；按 `litefy.json` 的 `iconLibrary` 取，`init` 选库时 35 个文件一次落盘，后续 add 只补用到的那几个（本来就有则覆盖）
- 纯样式皮肤 5：`badge` `callout` `card` `color-swatch` `paper`（无骨架，安装即皮肤文件本体）
- 钩子 12：`use-chart-palette` `use-dominant-color` `use-drag` `use-floating-panel` `use-load-more` `use-motion-preference` `use-pagination` `use-remote-pagination` `use-spin` `use-theme` `use-upload-monitor` `use-virtual-scroll`（组件专属的状态内核不单独建 hook 条目，随组件文件分发）
- 工具 11：`chart-kit` `chart-paint` `cn` `combobox-query` `date-math` `extract-image-files` `filter-query` `floating-position` `is-icon-only` `scheme-duration` `trap-tab-key`
- 样式表与设计语言 12：每案三条 `style/<scheme>/base` 与 `style/<scheme>/preset`（同一份 `index.css`，整包交付）及 `style/<scheme>/design`（`design.md`，随方案与 `index.css` 一并落进 `styles/`，不可单独 `add`）——minimal / neo-brutalist / neon-gradient / flat-minimal

方案以整体为单位安装：不存在按组件拆分的样式条目。组件条目即「骨架 + 皮肤」成对交付，控件上的类按工程 `styles/design.md` 的规定生效；`add` / `update` / `repair` 与 `litefy style` 同步方案时一并覆盖刷新该文件，AI 读工程内文件即可，不依赖线上直链。

## 拉取来源

`add` / `install` / `repair` / `update` / `style` 从分发站点按需取源码文件：registry 与条目内容统一走 `https://litefy.top/r/`（单通道，站点不可达即报错，无离线兜底——宁可装不上，不装过时内容）。`rm` / `clean` 需联网读 registry，`uninstall` 全程离线。

开发/内网环境有两个环境变量出口：`LITEFY_REGISTRY` 把 registry 索引换成指定 JSON 文件；`LITEFY_CONTENT_BASE` 把条目 URL 的 `https://litefy.top/r/` 前缀改写到指定源（如本地站点 dev 服务起的 `http://localhost:5173/r`）——两者配合可端到端试装未发布的改动。

## License

MIT
