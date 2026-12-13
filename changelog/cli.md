# Litefy CLI changelog

The command-line tool itself. The version number matches `packages/cli/package.json` and the npm package; components, skins and schemes are a separate track (`changelog/ui.md`). Both tracks shared version numbers up to 0.2.1 and are independent since.

## 0.2.1

- The CLI body changed alongside the 0.2.1 component release; those changes predate this track and are recorded only in the commit history.

## 0.2.0

- Add `litefy update`: compares the installed version with the registry and re-pulls every installed asset, then asks your AI to run the migration checklist.
- Install an AI integration skill (`SKILL.md` + `usage.md`) into `.agents/skills/litefy/` on init and install; recorded in `litefy.json`, restored by `repair`, removed by `uninstall`.
- Record the shared component version in a root `version` field of `litefy.json`.
