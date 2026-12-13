# 文档索引

`.agents/docs/` 放人机共读的项目文档、契约与施工前蓝图：为什么这样设计、怎么上手、目标态是什么。全局纪律住根 `AGENTS.md`；各域规则与下限住对应技能的 `references/`；本目录不放规则。

## 项目文档（人机共读）

| 文档 | 内容 |
| --- | --- |
| [architecture.md](architecture.md) | 三个项目的边界与理由、registry 数据流、方案体系、页面族 |
| [development.md](development.md) | 从克隆到跑起来：同步链、门禁清单、发布链、常见失败 |
| [conventions.md](conventions.md) | 提交信息格式、分支模型、提交与日志的对应关系 |

## 契约与口径

| 文档 | 内容 |
| --- | --- |
| [file-map.md](file-map.md) | 目录职责表、scripts 逐文件清单、文件落位 |
| [schemes.md](schemes.md) | 方案总纲：令牌词表、皮肤行为契约、四案形态与门禁 |
| [cli-distribution.md](cli-distribution.md) | CLI 分发口径：registry、init/add/update 行为、版本双轨 |
| [theme-tint.md](theme-tint.md) | 换色包引擎与站点快照派生口径 |
| [inheritance.md](inheritance.md) | 覆盖式复用（继承而非组合）记录，交用户裁决 |
| 蓝图特例：[chart-scaffold](blueprints/app/ui/utils/chart-scaffold.md) | 图表族共享交互状态机（悬停/图例/隐藏/压暗），八个图表骨架共用的 util |

## 规则入口（住技能 references）

| 位置 | 内容 |
| --- | --- |
| `.agents/skills/ui-rules/` | 组件优先复用律与 WCAG 2.2 A/AA 四车道下限，细则六份在 `references/` |
| `.agents/skills/ui-source/references/icon-contract.md` | 骨架图标契约：适配器、契约面、覆盖通道与门禁 |
| `.agents/skills/ui-docs/references/demo-conventions.md` | demo 口径：标准模板、变体与字段 demo 规则 |
| `.agents/skills/ui-docs/references/demo-templates.md` | 场景模板 demo 的组合律与落位 |
| `.agents/skills/site-shell/references/contrast.md` | 业务层文字色配对规则 |
| `.agents/skills/site-shell/references/showcase-shared.md` | Showcase 三车道共享律 |
| `.agents/skills/delivery/references/` | 全局外观律：skin-rules、typography、motion、decoration、blueprint |

## 相关位置

- 常驻纪律：根 `AGENTS.md`
- 技能：`.agents/skills/`（正本，`.agents/skills/<name>/SKILL.md`；域规则住 `<name>/references/`）
- 蓝图库：`.agents/docs/blueprints/`（路径镜像源文件；逐文件索引见各域蓝图，特例登记本表）
- 日志：`changelog/`（四条轨，见 `AGENTS.md`「文档与日志」节）
- 对外文档：`content/docs/`（双语，中文正本）
