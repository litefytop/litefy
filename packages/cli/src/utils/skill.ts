import logger from "./logger";
import { addSingle, type Registry } from "../commands/style";
import packageJson from "../../package.json";

// The AI-facing skill is the one non-source asset Litefy ships: a single
// SKILL.md at a fixed project path so AI tools auto-discover it
// (.agents/skills/ is the cross-tool convention — distribution/cli.md).
// Posix form on purpose: the value lands in litefy.json and is read back
// cross-platform (same rule as the skins lane default).
export const SKILL_DIR = ".agents/skills/litefy";
export const SKILL_ENTRY = "ai/skill";

export interface SkillConfig {
  path: string;
  version: string;
}

export async function installSkill(
  registry: Registry,
  cwd: string,
  config: { skill?: SkillConfig },
): Promise<boolean> {
  const entry = registry[SKILL_ENTRY];
  if (!entry) {
    logger.warn(`[skill] ${SKILL_ENTRY} not found in registry, skipping skill install`);
    return false;
  }
  const result = await addSingle(SKILL_ENTRY, entry, SKILL_DIR, cwd, { overwrite: true });
  if (!result.ok) return false;
  config.skill = {
    path: [SKILL_DIR, "SKILL.md"].join("/"),
    version: packageJson.version,
  };
  return true;
}
