import path from "node:path";
import type { RegistryEntry } from "../commands/add";
import { getFileNameFromUrl } from "./registry";

export interface LitefyConfig {
  version?: string;
  scheme?: string;
  stylePreset?: string;
  iconLibrary?: string;
  skill?: {
    path: string;
  };
  components: {
    path: string;
    installed: string[];
  };
  utils: {
    path: string;
    installed: string[];
  };
  skins: {
    path: string;
    installed: string[];
  };
  styles: {
    path: string;
    installed: string[];
  };
  templates: {
    path: string;
    installed: string[];
  };
}

export type LaneName = "components" | "utils" | "skins" | "styles" | "templates";

export function normalizeConfig(config: LitefyConfig): void {
  const parent = path.posix.dirname(config.components.path);
  config.skins ??= {
    path: path.posix.join(parent, "skins"),
    installed: [],
  };
  config.skins.installed ??= [];
  config.templates ??= {
    path: path.posix.join(parent, "templates"),
    installed: [],
  };
  config.templates.installed ??= [];
  config.components.installed ??= [];
  config.utils.installed ??= [];
  config.styles.installed ??= [];
  config.iconLibrary ??= "lucide";
}

export function laneForEntry(entry: RegistryEntry): LaneName | null {
  switch (entry.type) {
    case "component":
      return "components";
    case "skin":
      return "skins";
    case "hook":
    case "util":
      return "utils";
    case "template":
      return "templates";
    case "css":
      return "styles";
    default:
      return null;
  }
}

export function skinBaseFromUrl(skinUrl: string): string {
  const fileName = getFileNameFromUrl(skinUrl);
  return path.basename(fileName, path.extname(fileName));
}