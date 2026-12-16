# Litefy · 源码本地化的 React 组件库

- 组件骨架与皮肤、钩子、工具、方案样式表以源码文件复制进你的项目，之后归你改。
- npm 包名 `litefy`，可执行文件 `litefy`，版本与 `registry.json` 一起发布。
- 无头骨架零 class、零样式钩子，只发逻辑 `data-*` 与 aria；`add` 会把骨架与对应皮肤一起装好，外观由风格方案的样式表驱动。

## 前提条件

- React 19+（用了 React 19 的新特性，低版本不兼容）
- TypeScript
- Tailwind CSS 4：方案样式表是纯主题层，须接进你自己的 Tailwind 入口（先 `@import "tailwindcss"` 再 `@import` 方案 `index.css`）；没有 Tailwind 就生成不出皮肤写的工具类

## 命令

| 命令 | 做什么 | 联网 |
|------|--------|------|
| `litefy init` | 生成 `litefy.json`，逐步交互选定：先选图标库（lucide / tabler / phosphor 三库对等，各 35 个成品字形；lucide 是默认值、内联 SVG 零 npm 依赖），再选方案（minimal / neo-brutalist / neon-gradient / flat-minimal / 暂不=纯 headless），随后建 `ui/litefy/{components,skins,styles,utils}` 与聚合 barrel、装依赖，并把所选库的 35 个图标文件落进 `ui/litefy/icons/`；选了方案则把该方案 `index.css` 与 `design.md` 一起装进 `ui/litefy/styles/`；也支持 `-s` / `-i` 参数直接选定、跳过对应提问 | 装依赖与样式表时 |
| `litefy add [components...]` | 下载组件骨架并随装对应皮肤，解析每条 `dependence` 带出依赖；图标库与方案均以 `litefy.json` 里 init 时选定的值为准，add 不能修改；纯样式组件（callout / card / badge 等）没有骨架，直接安装皮肤文件 | 是 |
| `litefy install` | 一次性装上 registry 的全部条目；图标库与方案同样只随 init 选定 | 是 |
| `litefy rm <names...>` | 删除已装文件（含随装皮肤）并更新配置与导出 | 否 |
| `litefy repair` | 以 `installed` 清单为真相源补拉缺失文件、重建导出；方案样式表或 `design.md` 缺失时整包补拉 | 是 |
| `litefy update` | 比对 `litefy.json` 版本与 registry 最新版本（`ai/changelog`）；落后则按 `installed` 清单整包重拉覆盖（不要求 `-o`）、重写 AI 技能，输出旧→新版本间的变更小节，末行提示把输出交给 AI 做迁移检查；已是最新则提示退出 | 是 |
| `litefy prompt` | 打印给 AI 编码助手的完整接入指令（默认英文，`-l, --lang zh` 切中文）；指令正本随 CLI 源码发版（`src/prompt/text.ts`），`npx litefy@latest prompt` 取到的永远是最新版，智能体接入页的可复制引导句只让 AI 运行它 | 首次拉包时 |
| `litefy clean` | 修剪配置里本地已不存在的记录 | 否 |
| `litefy uninstall` | 删除全部本地 Litefy 目录与 `litefy.json`；业务代码里手写的 import 要你自己清 | 否 |

**选项**：`-y, --yes` 跳过交互并自动装 npm 依赖（init 的图标库与方案两项即使带 `-y` 也必须回答，是项目级一次性决定；单独 `init -y` 才用默认值 lucide + 纯 headless）；`-o, --overwrite` 覆盖已存在文件；`-a, --all` 只为兼容保留，样式一律整套装。图标库与方案没有 add/install 选项：两者只在 `litefy init` 选定（先图标库后方案，方案允许「暂不」），写入 `litefy.json` 后续安装照此执行；init 另带 `-s, --style <scheme>`（`none` = 纯 headless）与 `-i, --icon-library <lib>`，带参跳过对应提问并在安装前校验取值（非法方案 / 图标库直接报错列出可用项，不半途建项目），配合 `-y` 可全无人值守；组件的图标 import 永远指向 `../icons/icon-*`（相对路径，跨库不变），init 按所选库装 35 个字形文件到 `ui/icons/`（没有桶，一个字形一个模块）；lucide 与他人同一机制，不是特例——只是它的成品是内联 SVG、不带 npm 依赖，tabler / phosphor 的成品是薄包装，会顺带装各自 npm 包；后续 add 解析 `icon-*` 依赖时同步该库对应文件，已存在也覆盖、不要求 `-o`；某库缺某个字形时该库成品本身已是内联回退，标签 `sourceNames` 保留契约名；换库须删掉 `litefy.json` 重新 `init`（图标目录会被整份覆盖），建议随后跑一次类型检查。

未 `init` 直接 `add` / `install` 会先自动走初始化（逐步交互：先选图标库，再选方案，允许不用方案）。`litefy.json` 的路径字段不要手改；自行挪目录要同步改导入路径，CLI 不替你改写。

## litefy.json

四层各自记 `path` 与 `installed`，导出文件由 CLI 整份重写。默认父目录 `./src`，即 `./src/ui/litefy/components`、`…/skins`、`…/utils`、`…/styles`；`styles/` 放方案 `index.css` 与 `design.md`（选了方案才有），样式表按别名 `@/ui/litefy/styles/index.css` 接进你的 Tailwind 入口，皮肤从 `@/ui/litefy/skins` 引用（与骨架分桶，避免成品名互相遮蔽）。

根 `scheme` 是项目选定的风格方案：只在 `litefy init` 交互选定（或选「暂不」= 纯 headless）时写入，add 不能改；每次 `add` 按它自动整包同步该方案样式表。根 `iconLibrary` 是项目选定的图标库（lucide / tabler / phosphor，三库各一套 35 个成品字形），同样只在 init 选定，add 照它解析 `icons` 与 `icon-*` 依赖到 `ui/icons/`；旧配置缺少 `iconLibrary` 时按 lucide 继续可用。根 `version` 是项目共享的 Litefy 版本，与 `changelog/ui.md` 最新小节一致（组件版本；npm 包版本是 CLI 本体版本，两轨分开）：`init` 创建配置时写入；`add` 成功安装或覆盖资源、`repair` 成功恢复文件时更新。`rm` 与 `clean` 不改变该版本，旧配置缺少任一字段时仍可继续使用，后续写入配置时补齐。根 `skill` 记录 AI 技能的落盘路径，由 `init` / `install` 写入、`update` / `repair` 刷新，`uninstall` 连同技能目录一并删除。

## AI 技能

`init` 与 `install` 默认把技能装到 `.agents/skills/litefy/`（Qoder、Cursor、Codex、Gemini 等工具自动发现该目录；Claude Code 自行复制到 `.claude/skills/`）：`SKILL.md` 是入口，`usage.md` 收跨组件默认用法，`references/` 按族收逐组件用法（动作、表单、导航、数据、反馈、浮层、图表，外加纯样式类与场景模板），`scripts/` 带两份配色自检脚本（`check-color-pairing.mjs` 查同状态撞色、背景与文字色成套、utility 不藏配色；`check-text-background.mjs` 查配对前景必须落在同角色背景上、禁止裸 `text-<role>`，纯 Node 内建、读 `litefy.json` 推导源码根）。技能正文是给 AI 的消费规则：先消费已安装清单、文档入口（llms.txt / 每页 .md）、工程内随方案安装的 `styles/design.md`、UI 用法（先读入口与对应族的 references 再生成，改完跑 `scripts/` 下的自检）、以及更新指令（用户要求更新时运行 `npx litefy update` 并按输出做迁移检查）。技能文件不含版本号；项目版本以 `litefy.json` 根 `version` 为准，正文有一句话指向。不用 CLI 的工程可以换通用安装器：`npx skills add https://github.com/litefytop/litefy/tree/main/packages/cli/skill`，落到同一目录。

## 可装资源

条目逐名等于 `packages/cli/registry.json`，文档不参与判定。

- 组件 73：条目附 `skin` 字段，`add` 时骨架与皮肤一起落位
- 图标库 3：`icons/lucide`、`icons/tabler`、`icons/phosphor`——每库 35 个成品字形条目（`icons/<lib>/icon-<kebab>`），只落 `ui/icons/icon-<kebab>.tsx`（与 `components/` 平级，绝不进 components），没有桶、不进 barrel；按 `litefy.json` 的 `iconLibrary` 取，`init` 选库时 35 个文件一次落盘，后续 add 只补用到的那几个（本来就有则覆盖）
- 纯样式皮肤 5：`badge` `callout` `card` `color-swatch` `paper`（无骨架，安装即皮肤文件本体）
- 钩子 12：`use-chart-palette` `use-dominant-color` `use-drag` `use-floating-panel` `use-load-more` `use-motion-preference` `use-pagination` `use-remote-pagination` `use-spin` `use-theme` `use-upload-monitor` `use-virtual-scroll`（组件专属的状态内核不单独建 hook 条目，随组件文件分发）
- 工具 11：`chart-kit` `chart-paint` `cn` `combobox-query` `date-math` `extract-image-files` `filter-query` `floating-position` `is-icon-only` `scheme-duration` `trap-tab-key`
- 样式表与设计语言 12：每案三条 `style/<scheme>/base` 与 `style/<scheme>/preset`（同一份 `index.css`，整包交付）及 `style/<scheme>/design`（`design.md`，随方案与 `index.css` 一并落进 `styles/`，不可单独 `add`）——minimal / neo-brutalist / neon-gradient / flat-minimal

方案以整体为单位安装：不存在按组件拆分的样式条目。组件条目即「骨架 + 皮肤」成对交付，控件上的类按工程 `styles/design.md` 的规定生效；`add` / `update` / `repair` 同步方案时一并覆盖刷新该文件，AI 读工程内文件即可，不依赖线上直链。

## 拉取来源

`add` / `install` / `repair` / `update` 从分发站点按需取源码文件：registry 与条目内容统一走 `https://litefy.top/r/`（单通道，站点不可达即报错，无离线兜底——宁可装不上，不装过时内容）。`rm` / `clean` 需联网读 registry，`uninstall` 全程离线。

开发/内网环境有两个环境变量出口：`LITEFY_REGISTRY` 把 registry 索引换成指定 JSON 文件；`LITEFY_CONTENT_BASE` 把条目 URL 的 `https://litefy.top/r/` 前缀改写到指定源（如本地站点 dev 服务起的 `http://localhost:5173/r`）——两者配合可端到端试装未发布的改动。

## License

MIT
