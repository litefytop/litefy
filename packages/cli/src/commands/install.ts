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
  const names = Object.keys(registry).filter(
    (name) =>
      !name.startsWith("icons/") &&
      !name.startsWith("ai/") &&
      registry[name].type !== "asset",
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
