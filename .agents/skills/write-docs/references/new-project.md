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

`AGENTS.md` 按社区规范分节：项目简介、命令、测试、代码规范、目录结构、安全与边界、工作流、文档与日志——常驻规则写进对应章节，不超过 200 行；更长细节进 `.agents/docs/`。起手直接抄 `references/agents-template.md`。

发布单元按「独立发版的东西」划，不按代码目录划：源码复制分发一个单元，npm 包各一个，站点一个。

## 日志文件头

```
# <单元> changelog

<一两句：这个单元是什么、版本号与谁对齐、其他单元看哪里。>
收：<消费方可见的变更类型>。
不收：<其他单元的变更、站点内部、提交哈希>。
<归档方式>，永不截断。
```

## README 段落

按顺序四段，不复述规则：项目一句话、项目或包清单、常用命令、资料在哪（规则 / 技能 / 蓝图 / 日志路径）。

## 检查清单

- `AGENTS.md` 分节齐全（简介、命令、测试、代码规范、目录结构、安全与边界、工作流）且 ≤ 200 行
- 每条规则只有一处正本，不重复 docs/ 已写细节
- `AGENTS.md` 按 `references/agents-template.md` 段落顺序写好，命令可粘贴执行
- 每个发布单元有且只有一个日志文件，文件头写了收什么、不收什么、怎么归档
- `README.md` 只做导航，命令可复制执行
- `.agents/skills/` 只有步骤，示例都在 `references/`
- `.agents/docs/blueprints/` 只有目标态，没有「从 X 改到 Y」；文档页规范未混入蓝图