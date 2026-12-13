# 新项目文档骨架

## 目录

```
<repo>/
  AGENTS.md            入口：项目一句话、命令、规则索引
  README.md            人看的总览：项目是什么、怎么跑、资料在哪
  changelog/
    <unit>.md          每个发布单元一份，文件名即单元名
  .agents/
    skills/<name>/SKILL.md + references/
    blueprints/<domain>/<module>.md
```

`AGENTS.md` 按社区规范（README for agents）分节写：项目简介、命令、测试、代码规范、目录结构、安全与边界、工作流、文档与日志——常驻规则直接写进对应章节，不上传 200 行；更长的细节进 `.agents/docs/`。起手直接抄 `references/agents-template.md`，不要自由发挥。

发布单元按「独立发版的东西」划，不按代码目录划：源码复制分发算一个单元，npm 包各算一个，站点算一个。

## 日志文件头

```
# <单元> changelog

<一两句：这个单元是什么、版本号与谁对齐、其他单元看哪里。>
收：<消费方可见的变更类型>。
不收：<其他单元的变更、站点内部、提交哈希>。
<归档方式>，永不截断。
```

## README 段落

按顺序四段，不复述规则：项目一句话、项目或包清单、常用命令、资料在哪（规则 / 技能 / 蓝图 / 日志的路径）。

## 检查清单

- `AGENTS.md` 是否分节齐全（简介、命令、测试、代码规范、目录结构、安全与边界、工作流）且在 200 行以内
- 每条规则只有一处正本，AGENTS.md 里不重复 docs/ 已写的细节
- `AGENTS.md` 是否照 `references/agents-template.md` 的段落顺序写好，命令可粘贴执行
- 每个发布单元是否有且只有一个日志文件
- 日志文件头是否写了收什么、不收什么、怎么归档
- `README.md` 是否只做导航，命令是否可复制执行
- `.agents/skills/` 是否只有步骤，示例是否都在 `references/`
- `.agents/docs/blueprints/` 是否只有目标态，没有「从 X 改到 Y」；文档页规范是否已移出蓝图
