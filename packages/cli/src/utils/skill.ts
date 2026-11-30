import path from "node:path";
import fs from "fs-extra";
import logger from "./logger";
import { addSingle, type Registry } from "../commands/style";
import packageJson from "../../package.json";

// The AI-facing skill is the one non-source asset Litefy ships: SKILL.md plus
// its usage reference at a fixed project path so AI tools auto-discover them
// (.agents/skills/ is the cross-tool convention — distribution/cli.md).
// Posix form on purpose: the value lands in litefy.json and is read back
// cross-platform (same rule as the skins lane default).
export const SKILL_DIR = ".agents/skills/litefy";
export const SKILL_ENTRY = "ai/skill";
export const SKILL_USAGE_ENTRY = "ai/usage";

// SKILL.md anchors the config record (path + version); usage.md rides along
// in the same directory and repair restores the pair when either is missing.
export const SKILL_FILE_NAMES = ["SKILL.md", "usage.md"] as const;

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
  const usageEntry = registry[SKILL_USAGE_ENTRY];
  if (!usageEntry) {
    logger.warn(
      `[skill] ${SKILL_USAGE_ENTRY} not found in registry, skipping usage reference install`,
    );
  } else {
    await addSingle(SKILL_USAGE_ENTRY, usageEntry, SKILL_DIR, cwd, { overwrite: true });
  }
  // The skill file's frontmatter carries the component version (synced from
  // the CHANGELOG top section at build time); the lane records exactly what
  // the installed file says — the CLI version is a separate track.
  const installed = await fs.readFile(path.resolve(cwd, SKILL_DIR, "SKILL.md"), "utf8");
  const version = /Litefy UI v(\d+\.\d+\.\d+)/u.exec(installed)?.[1] ?? packageJson.version;
  config.skill = {
    path: [SKILL_DIR, "SKILL.md"].join("/"),
    version,
  };
  return true;
}
