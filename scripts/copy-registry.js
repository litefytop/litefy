import path from "node:path";
import { fileURLToPath } from "node:url";
import fsp from "node:fs/promises";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import ts from "typescript";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcComponentDir = path.resolve(__dirname, "../app/ui");
const registryRoot = path.resolve(__dirname, "../packages/cli/registry.json");
const BASELINE_NPM_DEPS = new Set(["react", "react-dom"]);

const REGISTRY_URL_BASE = "https://litefy.top/r/";
const repoUrl = (repoPath) => `${REGISTRY_URL_BASE}${repoPath}`;

async function scanDir(dirPath) {
  if (!(existsSync(dirPath))) return [];
  const entries = await fsp.readdir(dirPath, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile())
    .map((e) => e.name)
    .filter((name) => path.basename(name, path.extname(name)) !== "index");
}

function scanLocalImports(filePath) {
  const source = readFileSync(filePath, "utf8");
  const kind = filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, kind);
  const deps = new Set();
  const visit = (node) => {
    if (ts.isImportDeclaration(node) || (ts.isExportDeclaration(node) && node.moduleSpecifier)) {
      const clause = node.importClause;
      if (ts.isImportDeclaration(node) && clause?.isTypeOnly) return;
      if (
        ts.isImportDeclaration(node) &&
        clause?.namedBindings &&
        ts.isNamedImports(clause.namedBindings) &&
        clause.namedBindings.elements.length > 0 &&
        clause.namedBindings.elements.every((elt) => elt.isTypeOnly) &&
        !clause.name
      ) {
        return;
      }
      const spec = node.moduleSpecifier.text;
      if (spec.startsWith(".") && spec !== "." && spec !== "..") {
        const base = path.basename(spec, path.extname(spec));
        if (base && base !== "index") deps.add(base);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return deps;
}

function scanExternalImports(filePath) {
  const source = readFileSync(filePath, "utf8");
  const kind = filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, kind);
  const deps = new Set();
  const visit = (node) => {
    if (ts.isImportDeclaration(node) || (ts.isExportDeclaration(node) && node.moduleSpecifier)) {
      const spec = node.moduleSpecifier.text;
      if (!spec.startsWith(".") && !spec.startsWith("@/")) {
        const pkg = spec.startsWith("@")
          ? spec.split("/").slice(0, 2).join("/")
          : spec.split("/")[0];
        if (!BASELINE_NPM_DEPS.has(pkg)) deps.add(pkg);
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return deps;
}

function scanBarrelImports(filePath, exportMap, selfBase) {
  const source = readFileSync(filePath, "utf8");
  const kind = filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
  const sf = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, kind);
  const deps = new Set();
  const visit = (node) => {
    if (ts.isImportDeclaration(node) && node.moduleSpecifier.text === ".." && node.importClause) {
      if (node.importClause.name) {
        const localName = node.importClause.name.text;
        const baseName = exportMap.get(localName);
        if (baseName && baseName !== selfBase) {
          deps.add(baseName);
        }
      }
      if (node.importClause.namedBindings && ts.isNamedImports(node.importClause.namedBindings)) {
        for (const elt of node.importClause.namedBindings.elements) {
          const localName = elt.name.text;
          const baseName = exportMap.get(localName);
          if (baseName && baseName !== selfBase) {
            deps.add(baseName);
          }
        }
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(sf);
  return deps;
}

async function generateRegistry() {
  const registry = {};
  const counts = { component: 0, hook: 0, util: 0, css: 0, skin: 0, asset: 0, template: 0 };

  const compDir = path.join(srcComponentDir, "components");
  const utilDir = path.join(srcComponentDir, "utils");
  const skinDir = path.join(srcComponentDir, "skins");

  const reexportedBases = (dir) => {
    const indexSource = readFileSync(path.join(dir, "index.ts"), "utf8");
    return new Set(
      [...indexSource.matchAll(/from "\.\/([\w-]+)"/gu)].map((m) => m[1]),
    );
  };

  const buildExportMap = (dir, included) => {
    const map = new Map();
    for (const fname of readdirSync(dir)) {
      if (fname.startsWith("index")) continue;
      if (included && !included.has(path.basename(fname, path.extname(fname)))) continue;
      const fp = path.join(dir, fname);
      if (!statSync(fp).isFile()) continue;
      const source = readFileSync(fp, "utf8");
      const kind = fname.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
      const sf = ts.createSourceFile(fp, source, ts.ScriptTarget.Latest, true, kind);
      const visit = (node) => {
        if (ts.isExportDeclaration(node) && node.exportClause && ts.isNamedExports(node.exportClause)) {
          for (const e of node.exportClause.elements) map.set(e.name.text, path.basename(fname, path.extname(fname)));
        } else if (ts.isFunctionDeclaration(node) && node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword) && node.name) {
          map.set(node.name.text, path.basename(fname, path.extname(fname)));
        } else if (ts.isVariableStatement(node) && node.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) {
          for (const d of node.declarationList.declarations) {
            if (d.name && ts.isIdentifier(d.name)) map.set(d.name.text, path.basename(fname, path.extname(fname)));
          }
        }
        ts.forEachChild(node, visit);
      };
      visit(sf);
    }
    return map;
  };

  const compIncluded = reexportedBases(compDir);
  const utilIncluded = reexportedBases(utilDir);
  const compExportMap = buildExportMap(compDir, compIncluded);
  const utilExportMap = buildExportMap(utilDir, utilIncluded);
  const barrelExportMap = new Map([...compExportMap, ...utilExportMap]);
  const skinExportMap = buildExportMap(skinDir, reexportedBases(skinDir));
  const templateExportMap = new Map([...barrelExportMap, ...skinExportMap]);

  const compFiles = await scanDir(compDir);
  const skinFiles = await scanDir(skinDir);
  const skinBases = new Set(skinFiles.map((f) => path.basename(f, path.extname(f))));
  const skinFileName = new Map(skinFiles.map((f) => [path.basename(f, path.extname(f)), f]));
  const skinUrl = (base) => repoUrl(`app/ui/skins/${skinFileName.get(base)}`);

  const scanSkinImports = (filePath) => {
    const source = readFileSync(filePath, "utf8");
    const kind = filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    const sf = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, kind);
    const uiAliases = new Map();
    const local = new Set();
    const shared = new Set();
    const jsxTags = new Set();
    const visit = (node) => {
      if (ts.isImportDeclaration(node)) {
        const spec = node.moduleSpecifier.text;
        const bindings = node.importClause?.namedBindings;
        if (spec === "@/ui" && bindings && ts.isNamedImports(bindings)) {
          for (const elt of bindings.elements) {
            const comp = barrelExportMap.get(elt.propertyName?.text ?? elt.name.text);
            if (comp) uiAliases.set(elt.name.text, comp);
          }
        }
        if (spec.startsWith("./")) {
          local.add(path.basename(spec, path.extname(spec)));
        } else if (spec.startsWith("../utils/") || spec.startsWith("../components/")) {
          const base = path.basename(spec, path.extname(spec));
          if (base && base !== "index") shared.add(base);
        }
      }
      if (
        (ts.isJsxSelfClosingElement(node) || ts.isJsxOpeningElement(node)) &&
        ts.isIdentifier(node.tagName)
      ) {
        jsxTags.add(node.tagName.text);
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
    const served = new Set();
    for (const [alias, comp] of uiAliases) {
      if (jsxTags.has(alias)) served.add(comp);
    }
    return { served, uiAliases, local, shared };
  };

  const skinServes = new Map();
  const compRenderers = new Map();
  for (const fname of skinFiles) {
    const base = path.basename(fname, path.extname(fname));
    const { served, uiAliases, local, shared } = scanSkinImports(path.join(skinDir, fname));
    const cross = new Set([...served].filter((comp) => !skinBases.has(comp)));
    skinServes.set(base, { serves: cross, uiAliases, local, shared });
    for (const comp of served) {
      if (!compRenderers.has(comp)) compRenderers.set(comp, new Set());
      compRenderers.get(comp).add(base);
    }
  }
  const compBases = new Set(compFiles.map((f) => path.basename(f, path.extname(f))));
  const skinOf = new Map();
  for (const base of skinBases) {
    if (compBases.has(base)) skinOf.set(base, base);
  }
  for (const [comp, renderers] of compRenderers) {
    if (renderers.size !== 1 || skinBases.has(comp)) continue;
    const base = [...renderers][0];
    if (!compBases.has(comp) || skinOf.has(comp)) continue;
    skinOf.set(comp, base);
  }

  for (const fname of compFiles) {
    const name = path.basename(fname, path.extname(fname));
    const filePath = path.join(compDir, fname);
    const deps = new Set();
    for (const d of scanLocalImports(filePath)) deps.add(d);
    for (const d of scanBarrelImports(filePath, barrelExportMap, name)) deps.add(d);
    const skinBase = skinOf.get(name);
    if (skinBase) {
      const skinInfo = skinServes.get(skinBase);
      for (const d of skinInfo.local) {
        if (skinBases.has(d)) deps.add(d);
      }
      for (const d of skinInfo.shared) {
        if (d !== name) deps.add(d);
      }
    }
    const npmDeps = [...scanExternalImports(filePath)];
    registry[name] = {
      type: "component",
      url: repoUrl(`app/ui/components/${fname}`),
      ...(skinBase ? { skin: skinUrl(skinBase) } : {}),
      ...(deps.size ? { dependence: [...deps] } : {}),
      ...(npmDeps.length ? { dependencies: npmDeps } : {}),
    };
    counts.component += 1;
  }

  const compEntries = await fsp.readdir(compDir, { withFileTypes: true });
  for (const entry of compEntries) {
    if (!entry.isDirectory()) continue;
    const indexPath = path.join(compDir, entry.name, "index.tsx");
    if (!existsSync(indexPath)) continue;
    const deps = new Set();
    for (const d of scanLocalImports(indexPath)) deps.add(d);
    for (const d of scanBarrelImports(indexPath, compExportMap)) deps.add(d);
    const npmDeps = [...scanExternalImports(indexPath)];
    registry[entry.name] = {
      type: "component",
      url: repoUrl(`app/ui/components/${entry.name}/index.tsx`),
      ...(deps.size ? { dependence: [...deps] } : {}),
      ...(npmDeps.length ? { dependencies: npmDeps } : {}),
    };
    counts.component += 1;
  }

  const utilFiles = await scanDir(utilDir);
  for (const fname of utilFiles) {
    const name = path.basename(fname, path.extname(fname));
    const type = name.startsWith("use-") ? "hook" : "util";
    const deps = scanLocalImports(path.join(utilDir, fname));
    const npmDeps = [...scanExternalImports(path.join(utilDir, fname))];
    registry[name] = {
      type,
      url: repoUrl(`app/ui/utils/${fname}`),
      ...(deps.size ? { dependence: [...deps] } : {}),
      ...(npmDeps.length ? { dependencies: npmDeps } : {}),
    };
    counts[type] += 1;
  }

  for (const [base, { serves, uiAliases, local, shared }] of skinServes) {
    if (serves.size || compBases.has(base) || registry[base]) continue;
    const deps = new Set();
    for (const comp of uiAliases.values()) {
      if (registry[comp]) deps.add(comp);
    }
    for (const d of local) {
      if (skinBases.has(d)) deps.add(d);
    }
    for (const d of shared) {
      if (d !== base) deps.add(d);
    }
    const npmDeps = [...scanExternalImports(path.join(skinDir, skinFileName.get(base)))];
    registry[base] = {
      type: "skin",
      url: skinUrl(base),
      ...(deps.size ? { dependence: [...deps] } : {}),
      ...(npmDeps.length ? { dependencies: npmDeps } : {}),
    };
    counts.skin += 1;
  }

  const adaptersDir = path.resolve(__dirname, "../packages/cli/adapters");
  const glyphsRoot = path.join(adaptersDir, "glyphs");
  if (existsSync(glyphsRoot)) {
    for (const libDir of await fsp.readdir(glyphsRoot, { withFileTypes: true })) {
      if (!libDir.isDirectory()) continue;
      const lib = libDir.name;
      const libPath = path.join(glyphsRoot, lib);
      for (const glyphFile of await fsp.readdir(libPath, { withFileTypes: true })) {
        if (!glyphFile.isFile() || !glyphFile.name.endsWith(".tsx")) continue;
        const base = path.basename(glyphFile.name, path.extname(glyphFile.name));
        if (base === "index") continue;
        const filePath = path.join(libPath, glyphFile.name);
        const localDeps = scanLocalImports(filePath);
        const npmDeps = [...scanExternalImports(filePath)];
        registry[`icons/${lib}/${base}`] = {
          type: "component",
          url: repoUrl(`packages/cli/adapters/glyphs/${lib}/${glyphFile.name}`),
          installAs: `../icons/${glyphFile.name}`,
          ...(localDeps.size ? { dependence: [...localDeps] } : {}),
          ...(npmDeps.length ? { dependencies: npmDeps } : {}),
          barrel: false,
        };
        counts.component += 1;
      }

    }
  }

  const schemesDir = path.join(srcComponentDir, "schemes");
  if (existsSync(schemesDir)) {
    for (const schemeEntry of await fsp.readdir(schemesDir, { withFileTypes: true })) {
      if (!schemeEntry.isDirectory()) continue;
      const scheme = schemeEntry.name;
      const cdn = (f) => repoUrl(`app/ui/schemes/${scheme}/${f}`);

      const themeCss = cdn("index.css");
      registry[`style/${scheme}/base`] = {
        type: "css",
        url: themeCss,
      };
      registry[`style/${scheme}/preset`] = {
        type: "css",
        url: themeCss,
      };
      counts.css += 2;
      if (existsSync(path.join(schemesDir, scheme, "design.md"))) {
        registry[`style/${scheme}/design`] = {
          type: "asset",
          url: cdn("design.md"),
        };
        counts.asset += 1;
      }
    }
  }

  const changelogPath = path.resolve(__dirname, "../changelog/ui.md");
  const changelogSource = existsSync(changelogPath) ? readFileSync(changelogPath, "utf8") : "";
  const skillDir = path.resolve(__dirname, "../packages/cli/skill");
  const walkSkill = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory()
        ? walkSkill(full)
        : entry.name.endsWith(".md") || entry.name.endsWith(".mjs")
          ? [full]
          : [];
    });
  for (const file of walkSkill(skillDir)) {
    const rel = path.relative(skillDir, file).split(path.sep).join("/");
    const key = rel === "SKILL.md" ? "ai/skill" : `ai/skill/${rel}`;
    registry[key] = {
      type: "asset",
      url: repoUrl(`packages/cli/skill/${rel}`),
      installAs: rel,
    };
    counts.asset += 1;
  }
  if (changelogSource) {
    registry["ai/changelog"] = {
      type: "asset",
      url: repoUrl("changelog/ui.md"),
    };
    counts.asset += 1;
  }

  const scanTemplateImports = (filePath) => {
    const source = readFileSync(filePath, "utf8");
    const sf = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const deps = new Set();
    let portable = true;
    const visit = (node) => {
      if (ts.isImportDeclaration(node) && node.moduleSpecifier) {
        const spec = node.moduleSpecifier.text;
        const GLYPH_SPEC = "@/ui/icons/";
        const isGlyph = spec.startsWith(GLYPH_SPEC);
        if (!isGlyph && !["react", "@/ui", "@/ui/skins", "@/ui/utils"].includes(spec)) {
          portable = false;
          return;
        }
        const clause = node.importClause;
        if (isGlyph) {
          deps.add(spec.slice(GLYPH_SPEC.length));
        } else if (spec !== "react" && clause && !clause.isTypeOnly && clause.namedBindings && ts.isNamedImports(clause.namedBindings)) {
          for (const elt of clause.namedBindings.elements) {
            if (elt.isTypeOnly) continue;
            const base = templateExportMap.get(elt.propertyName?.text ?? elt.name.text);
            if (base) deps.add(base);
          }
        }
      }
      ts.forEachChild(node, visit);
    };
    visit(sf);
    return portable ? deps : null;
  };

  const templatesRoot = path.resolve(__dirname, "../app/demos/templates");
  if (existsSync(templatesRoot)) {
    for (const entry of await fsp.readdir(templatesRoot, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const demoPath = path.join(templatesRoot, entry.name, "demo.tsx");
      if (!existsSync(demoPath)) continue;
      const deps = scanTemplateImports(demoPath);
      if (!deps) {
        console.log(`templates/${entry.name}: imports outside @/ui, no registry entry`);
        continue;
      }
      const npmDeps = [...scanExternalImports(demoPath)];
      registry[`templates/${entry.name}`] = {
        type: "template",
        url: repoUrl(`app/demos/templates/${entry.name}/demo.tsx`),
        installAs: `${entry.name}.tsx`,
        ...(deps.size ? { dependence: [...deps] } : {}),
        ...(npmDeps.length ? { dependencies: npmDeps } : {}),
      };
      counts.template += 1;
    }
  }

  await fsp.mkdir(path.dirname(registryRoot), { recursive: true });
  await fsp.writeFile(registryRoot, JSON.stringify(registry, null, 2) + "\n");

  const relationsRoot = path.resolve(__dirname, "../app/generated/component-relations.ts");
  const isComponent = (name) =>
    registry[name]?.type === "component" && !name.startsWith("icon-") && name !== "icon-base";
  const relations = {};
  for (const name of Object.keys(registry).toSorted()) {
    if (!isComponent(name)) continue;
    const uses = (registry[name].dependence ?? []).filter((dep) => isComponent(dep)).toSorted();
    const usedBy = Object.keys(registry)
      .filter((other) => other !== name && isComponent(other) && (registry[other].dependence ?? []).includes(name))
      .toSorted();
    if (uses.length === 0 && usedBy.length === 0) continue;
    relations[name] = { uses, usedBy };
  }
  await fsp.mkdir(path.dirname(relationsRoot), { recursive: true });
  await fsp.writeFile(
    relationsRoot,
    `/* 由 scripts/copy-registry.js 生成，勿手改：registry 的组件依赖正反表，供文档「相关组件」模块用 */\nexport const componentRelations: Record<string, { uses: string[]; usedBy: string[] }> = ${JSON.stringify(relations, null, 2)};\n`,
  );
  console.log(`Generated component-relations.ts: ${Object.keys(relations).length} components`);

  const keys = Object.keys(registry);
  console.log(
    `Generated registry.json, Total: ${keys.length} | components:${counts.component} | hooks:${counts.hook} | utils:${counts.util} | skins:${counts.skin} | styles:${counts.css} | assets:${counts.asset} | templates:${counts.template}`,
  );
}

try {
  await generateRegistry();
} catch (err) {
  console.error(err);
  process.exit(1);
}
