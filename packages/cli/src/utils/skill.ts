import logger from "./logger";
import { addSingle, type Registry } from "../commands/style";

// The AI-facing skill is the one non-source asset Litefy ships: SKILL.md plus
// its usage files at a fixed project path so AI tools auto-discover them
// (.agents/skills/ is the cross-tool convention — distribution/cli.md).
// Posix form on purpose: the value lands in litefy.json and is read back
// cross-platform (same rule as the skins lane default).
export const SKILL_DIR = ".agents/skills/litefy";

// `ai/skill` is SKILL.md; every other skill file registers as
// `ai/skill/<relative path>` (usage.md and references/*.md), so the install
// loop follows the registry instead of a hard-coded file list.
export const SKILL_ENTRY = "ai/skill";

export function skillEntryKeys(registry: Registry): string[] {
  return Object.keys(registry).filter(
    (key) => key === SKILL_ENTRY || key.startsWith(`${SKILL_ENTRY}/`),
  );
}

export function skillFilePaths(registry: Registry): string[] {
  return skillEntryKeys(registry).map((key) => registry[key].installAs ?? "");
}

export interface SkillConfig {
  path: string;
}

export async function installSkill(
  registry: Registry,
  cwd: string,
  config: { skill?: SkillConfig },
): Promise<boolean> {
  const keys = skillEntryKeys(registry);
  if (!keys.includes(SKILL_ENTRY)) {
    logger.warn(`[skill] ${SKILL_ENTRY} not found in registry, skipping skill install`);
    return false;
  }
  let ok = true;
  // SKILL.md anchors the config record and installs first; the rest of the set
  // rides along in the same directory (usage.md, references/*.md).
  for (const key of [SKILL_ENTRY, ...keys.filter((k) => k !== SKILL_ENTRY)]) {
    const result = await addSingle(key, registry[key], SKILL_DIR, cwd, { overwrite: true });
    ok &&= result.ok;
  }
  if (!ok) return false;
  config.skill = {
    path: [SKILL_DIR, "SKILL.md"].join("/"),
  };
  return true;
}
