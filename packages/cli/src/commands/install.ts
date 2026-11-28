import path from "node:path";
import fs from "fs-extra";
import logger from "../utils/logger";
import { loadRegistry } from "../utils/registry";
import { installSkill } from "../utils/skill";
import add from "../commands/add";

interface InstallOptions {
  overwrite?: boolean;
  yes?: boolean;
}

async function install(options: InstallOptions): Promise<void> {
  const registry = await loadRegistry();
  // Icon adapters are never blanket-installed: `icons/<lib>` entries exist only
  // for the project-wide pick stored in litefy.json at init (ui/components.md
  // contract). Asset entries (the AI skill, the changelog) are not addable —
  // the skill installs right below through its own lane.
  const names = Object.keys(registry).filter(
    (name) => !name.startsWith("icons/") && !name.startsWith("ai/"),
  );
  logger.step(`Installing all ${names.length} entries from registry...`);
  await add(names, options);

  const cwd = process.cwd();
  const configPath = path.join(cwd, "litefy.json");
  const config = await fs.readJson(configPath);
  await installSkill(registry, cwd, config);
  await fs.writeJson(configPath, config, { spaces: 2 });
}

export default install;
