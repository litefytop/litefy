#!/usr/bin/env node

import { program } from "commander";
import logger from "../utils/logger";
import packageJson from "../../package.json";
import add from "../commands/add";
import install from "../commands/install";
import init from "../commands/init";
import rm from "../commands/rm";
import { repair } from "../commands/repair";
import { clean } from "../commands/clean";
import { uninstall } from "../commands/uninstall";
import updateCommand from "../commands/update";
import prompt from "../commands/prompt";
import { styleCommand } from "../commands/style";

program
  .name("litefy")
  .description("Litefy UI - A lightweight React component library and CLI tool")
  .version(packageJson.version);

program
  .command("init")
  .description(
    "Initialize Litefy configuration — pick an icon library, a parent directory, and a style scheme interactively (headless allowed)",
  )
  .option("-y, --yes", "Skip prompts, use default values")
  .option(
    "-s, --style <scheme>",
    "Pick the style scheme non-interactively (minimal | neo-brutalist | neon-gradient | flat-minimal | none = headless)",
  )
  .option("-i, --icon-library <lib>", "Pick the icon library non-interactively (lucide | tabler | phosphor)")
  .action(async (opts) => {
    await init({
      yes: opts.yes,
      style: opts.style,
      iconLibrary: opts.iconLibrary,
    });
  });

program
  .command("style [scheme]")
  .description(
    "Switch the style scheme in place (replaces styles/index.css + styles/design.md; keeps components, skins and dependencies); omit the scheme to list options",
  )
  .action(async (scheme?: string) => {
    await styleCommand(scheme);
  });

program
  .command("add [components...]")
  .description("Add components (skeletons with their skins) to your project")
  .option("-o, --overwrite", "Overwrite existing files")
  .option("-y, --yes", "Skip prompts (auto-install npm dependencies)")
  .option("-a, --all", "Accepted for compatibility; styles always install the complete set")
  .action(async (components: string[], opts) => {
    await add(components, opts);
  });

program
  .command("install")
  .description("Install every component, hook, util, and style from the registry")
  .option("-o, --overwrite", "Overwrite existing files")
  .option("-y, --yes", "Skip prompts (auto-install npm dependencies)")
  .action(async (opts) => {
    await install(opts);
  });

program
  .command("rm <names...>")
  .description("Remove specified components/hooks")
  .action(async (names: string[]) => await rm(names));

program
  .command("prompt")
  .description("Print the AI onboarding instructions for Litefy (always matches this CLI version)")
  .option("-l, --lang <lang>", "Instruction language: zh | en", "en")
  .action((opts) => prompt({ lang: opts.lang }));

program
  .command("update")
  .description("Update installed Litefy files to the latest registry version and refresh the AI skill")
  .action(async () => await updateCommand());

program
  .command("repair")
  .description("Repair: restore missing component/hook files (needs network)")
  .action(async () => await repair());

program
  .command("clean")
  .description("Clean: prune invalid entries from config and refresh barrels (needs network)")
  .action(async () => await clean());

program
  .command("uninstall")
  .description("Uninstall: remove all local litefy files and litefy.json (dangerous)")
  .action(async () => await uninstall());

// eslint-disable-next-line unicorn/prefer-top-level-await
program.parseAsync().catch((error) => {
  logger.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
