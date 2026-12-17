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
    "Initialize Litefy configuration — pick an icon library, a parent directory, and a style scheme interactively",
  )
  .option("-y, --yes", "Skip prompts, use default values (lucide + ./src + minimal)")
  .option(
    "-s, --style <scheme>",
    "Pick the style scheme non-interactively (minimal | neo-brutalist | neon-gradient | flat-minimal)",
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
    'Switch the style scheme in place (replaces styles/index.css + styles/design.md; keeps components, skins and dependencies), or build a custom style with --preset / --primary / --radius / --shadow etc.; omit arguments to list options',
  )
  .option("--preset <code>", 'Import a custom style preset code from the theme editor ("Copy preset code", or the prompt copied by "Export prompt"; saved as scheme "custom")')
  .option("--primary <color>", "Override the light primary colour (Tailwind token e.g. slate-900, oklch(...) or #rrggbb)")
  .option("--muted <color>", "Override the light muted surface colour")
  .option("--accent <color>", "Override the light accent colour")
  .option("--background <color>", "Override the light background colour")
  .option("--chart <color>", "Override the light chart colour")
  .option("--shadow-color <color>", "Override the light shadow colour")
  .option("--dark-primary <color>", "Override the dark primary colour")
  .option("--dark-muted <color>", "Override the dark muted surface colour")
  .option("--dark-accent <color>", "Override the dark accent colour")
  .option("--dark-background <color>", "Override the dark background colour")
  .option("--dark-chart <color>", "Override the dark chart colour")
  .option("--dark-shadow-color <color>", "Override the dark shadow colour")
  .option("--radius <value>", "Override the base corner radius (e.g. 6px, 0)")
  .option("--shadow <series>", "Override the shadow series (soft | halo | glow | inner | layered | elevation)")
  .action(async (scheme: string | undefined, opts) => {
    await styleCommand(scheme, opts);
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
