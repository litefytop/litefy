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

/* Registry URLs resolve to the distribution site — the single channel for
   registry and entry content (distribution/cli.md). jsDelivr is out of the
   chain entirely; the site build mirrors the same tree into public/r/. */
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
      /* 纯类型导入不进 dependence：按需分发是按文件闭包取件的，把 `import type` 算进去
         会让消费者多下一个运行时根本用不到的模块（native-select 曾因此拖进整个 select）。 */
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

  /* The export map mirrors what the consumer barrels actually expose: files the
     barrels do not re-export (icons.tsx — its glyph components collide with real
     component names like Calendar) stay out of the map. */
  const reexportedBases = (dir) => {
    const indexSource = readFileSync(path.join(dir, "index.ts"), "utf8");
    /* The skins barrel uses named re-exports (`export { Card } from "./card"`),
       the components/utils barrels use star re-exports — both point at "./x". */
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
  /* Templates import composed names (Card, buttonVariants …) that only the skins
     barrel exposes, so their scan resolves through the skins map too. */
  const skinExportMap = buildExportMap(skinDir, reexportedBases(skinDir));
  const templateExportMap = new Map([...barrelExportMap, ...skinExportMap]);

  const compFiles = await scanDir(compDir);
  const skinFiles = await scanDir(skinDir);
  const skinBases = new Set(skinFiles.map((f) => path.basename(f, path.extname(f))));
  const skinFileName = new Map(skinFiles.map((f) => [path.basename(f, path.extname(f)), f]));
  const skinUrl = (base) => repoUrl(`app/ui/skins/${skinFileName.get(base)}`);

  /* Which components does each skin serve? The headless parts it RENDERS as JSX —
     aliased `@/ui` imports resolved through the component export map and filtered to
     components without their own same-name skin (that filter keeps a skin like
     color-swatch — which composes SegmentGroup — from being read as the segment's
     look). Mere helper imports (createIcon, cn) are not renders. A skin serving
     components attaches to them via the `skin` field; one serving none is a
     standalone skin entry. */
  const scanSkinImports = (filePath) => {
    const source = readFileSync(filePath, "utf8");
    const kind = filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    const sf = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, kind);
    const uiAliases = new Map(); // local alias -> component base
    const local = new Set();
    const shared = new Set(); // ../utils/* and ../components/* — utils like cn and cross-lane skeletons
    const jsxTags = new Set();
    const visit = (node) => {
      if (ts.isImportDeclaration(node)) {
        const spec = node.moduleSpecifier.text;
        const bindings = node.importClause?.namedBindings;
        if (spec === "@/ui" && bindings && ts.isNamedImports(bindings)) {
          for (const elt of bindings.elements) {
            // Aliased imports (`X as Y`) carry the original export in propertyName.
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
  const compRenderers = new Map(); // component base -> skins rendering it as JSX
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
  // 1:1: a skin named after its component (button.tsx → button).
  for (const base of skinBases) {
    if (compBases.has(base)) skinOf.set(base, base);
  }
  // Cross mappings only when the render is unique: a single skin rendering
  // NumberField IS number-field's look, while a shared helper like icons is
  // rendered by many skins and must not be attached to an arbitrary one.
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
    // The skin ships with the component; its own relative imports that are skins
    // rather than components (cn / slots) ride along as skin entries. Its
    // `../utils/*` and `../components/*` imports (cn, cross-lane skeletons) are
    // runtime imports of the installed pair, so they ride along as dependence.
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

  /* Pure-style skins (no skeleton counterpart) get their own entries — add callout
     installs the skin file itself, so a skin-only component never fails. Skins of
     skeleton components ride on the component entry's `skin` field instead. */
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

  /* 图标面：仓库自用字形在 app/ui/icons/（不参与分发）。分发出去的是三套成品
     （lucide / tabler / phosphor），每套 35 个字形文件，落盘到消费方 ui/icons/——
     components/ 里只留骨架与皮肤。没有桶：一个字形一个模块，引谁装谁。 */
  const adaptersDir = path.resolve(__dirname, "../packages/cli/adapters");
  /* One directory per library: exactly 35 prebuilt glyph files. Each one installs
     into the consumer's ui/icons/ — a sibling of ui/components/, never inside it
     (skeletons import `../icons/icon-*`). `../icons` in installAs is resolved
     against the components dir, and add/clean/repair all go through the same
     expression, so the paths stay consistent. A lib-level index.tsx exists only
     for the site demo and is deliberately never registered. */
  const glyphsRoot = path.join(adaptersDir, "glyphs");
  if (existsSync(glyphsRoot)) {
    for (const libDir of await fsp.readdir(glyphsRoot, { withFileTypes: true })) {
      if (!libDir.isDirectory()) continue;
      const lib = libDir.name;
      const libPath = path.join(glyphsRoot, lib);
      for (const glyphFile of await fsp.readdir(libPath, { withFileTypes: true })) {
        if (!glyphFile.isFile() || !glyphFile.name.endsWith(".tsx")) continue;
        const base = path.basename(glyphFile.name, path.extname(glyphFile.name));
        /* index.tsx 是桶，走下面的契约条目（icons/<lib>，带 installAs 与 35 项
           dependence）；此处跳过，否则会多出一个没有 installAs 的同 url 孪生条目。 */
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

      /* No bucket entry: every glyph is its own file, and nothing ships a module
         that re-exports all 35 (importing such a module would put the whole set
         in the bundle). The repo still keeps a lib-level index.tsx for the site
         demo page, but it is never distributed. */
    }
  }

  const schemesDir = path.join(srcComponentDir, "schemes");
  if (existsSync(schemesDir)) {
    for (const schemeEntry of await fsp.readdir(schemesDir, { withFileTypes: true })) {
      if (!schemeEntry.isDirectory()) continue;
      const scheme = schemeEntry.name;
      const cdn = (f) => repoUrl(`app/ui/schemes/${scheme}/${f}`);

      // One scheme = one self-contained stylesheet on the distribution face.
      // The repo keeps the cross-scheme grammar as a single source
      // (app/ui/schemes/base.css; the site build and the theme-editor export
      // compose it themselves); sync-sources.mjs writes base in front of the
      // scheme layer when mirroring /r/, so the served index.css — and the CLI
      // download — is complete on its own. The looks live in
      // app/ui/skins/*.tsx, one copy shared by every scheme.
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
      // The per-scheme design language file is reference-only: served through
      // the same /r/ channel as every entry, never installed (type asset is
      // add-blocked) — docs and the AI skill link straight at it.
      if (existsSync(path.join(schemesDir, scheme, "design.md"))) {
        registry[`style/${scheme}/design`] = {
          type: "asset",
          url: cdn("design.md"),
        };
        counts.asset += 1;
      }
    }
  }

  /* AI-facing distribution assets (distribution/cli.md): the skill files are
     static — no version line inside; the version track lives in the component
     changelog top section and litefy.json root version, which the SKILL.md body
     points at. `ai/changelog` serves the component track only; the CLI track
     (`changelog/cli.md`) is not distributed. */
  const changelogPath = path.resolve(__dirname, "../changelog/ui.md");
  const changelogSource = existsSync(changelogPath) ? readFileSync(changelogPath, "utf8") : "";
  /* One entry per skill file, keyed by its path inside the skill directory:
     `ai/skill` is SKILL.md, every other file is `ai/skill/<relative path>`.
     That covers `usage.md`, the per-family reference files and anything added
     later — the CLI installs the whole set from these keys. */
  const skillDir = path.resolve(__dirname, "../packages/cli/skill");
  const walkSkill = (dir) =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walkSkill(full) : entry.name.endsWith(".md") ? [full] : [];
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

  /* Page templates (distribution/cli.md): one entry per portable demo
     composition. Named imports from the ui barrels resolve to registry base
     names via the export maps, so dependence pulls skeletons (with skins) and
     hooks along. Demos importing anything outside react / @/ui* are site-only
     (they read site libs the consumer project does not have) and get no
     entry. */
  const scanTemplateImports = (filePath) => {
    const source = readFileSync(filePath, "utf8");
    const sf = ts.createSourceFile(filePath, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const deps = new Set();
    let portable = true;
    const visit = (node) => {
      if (ts.isImportDeclaration(node) && node.moduleSpecifier) {
        const spec = node.moduleSpecifier.text;
        /* A template may reach the icon files one by one (`@/ui/icons/icon-<kebab>`);
           there is no bucket alias, since nothing ships a module that re-exports
           all 35 glyphs. */
        const GLYPH_SPEC = "@/ui/icons/";
        const isGlyph = spec.startsWith(GLYPH_SPEC);
        if (!isGlyph && !["react", "@/ui", "@/ui/skins", "@/ui/utils"].includes(spec)) {
          portable = false;
          return;
        }
        const clause = node.importClause;
        /* A glyph import is one file: the dependence is that exact file
           (`icon-<kebab>`), never a bucket. The CLI rewrites the spec to
           `../icons/icon-<kebab>` for installed templates. */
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

  /* 文档「相关组件」模块的数据源：每个条目的正反依赖（组件条目才有意义），
     只留组件本身与组件的依赖，过滤掉模板 / 样式 / 资源这类非组件条目。 */
  const relationsRoot = path.resolve(__dirname, "../app/generated/component-relations.ts");
  /* 字形（icon-*）与字形工厂只是内部原语，不进「相关组件」——那不是要读者跳转的组件页 */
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
