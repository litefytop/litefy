import logger from "./logger";
import { addSingle, type Registry } from "../commands/style";

export const SKILL_DIR = ".agents/skills/litefy";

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
