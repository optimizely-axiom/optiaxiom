// TurboSnap picks the stories to snapshot by tracing each file a commit
// changed through preview-stats.json. Storybook bundles the workspace packages
// from their git-ignored dist, so a change under packages/*/src traces to no
// story. This adds the sources named in each dist module's source map as
// dependencies of that module, and links each importer of a re-export-only
// entry point straight to the modules it uses. Run after
// `storybook build --stats-json`.
import { build } from "esbuild";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { parseSync } from "oxc-parser";

const storybook = resolve(import.meta.dirname, "..");
const root = resolve(storybook, "../..");
const file = join(storybook, "storybook-static/preview-stats.json");

const stats = JSON.parse(readFileSync(file, "utf8"));
const modules = new Map(stats.modules.map((module) => [module.name, module]));
const traced = new Set();
// Each workspace package name, mapped to its directory.
const packages = new Map(
  readdirSync(join(root, "packages"))
    .map((dir) => join(root, "packages", dir))
    .filter((dir) => existsSync(join(dir, "package.json")))
    .map((dir) => [
      JSON.parse(readFileSync(join(dir, "package.json"), "utf8")).name,
      dir,
    ]),
);

for (const { name } of [...stats.modules]) {
  if (!/^\.\/\.\.\/\.\.\/packages\/[^/]+\/dist\//.test(name)) {
    continue;
  }

  // Modules with nothing to map have no map: re-export entry points and CSS.
  const map = resolve(storybook, `${name}.map`);
  if (!existsSync(map)) {
    continue;
  }

  const { sourceRoot = "", sources } = JSON.parse(readFileSync(map, "utf8"));
  for (const source of sources) {
    addDependency(resolve(dirname(map), sourceRoot, source), name);
  }
}

// @optiaxiom/icons builds each icon from an SVG into a virtual module with no
// map, named after the SVG's absolute path. The module reads the filled SVG
// too. CI checks that the committed SVGs match icons.json and custom/.
for (const { name } of [...stats.modules]) {
  const [, svg] = /\/_material-symbol_(\/.+\.svg)\.js$/.exec(name) ?? [];
  if (!svg) {
    continue;
  }

  for (const path of new Set([
    svg,
    svg.replace(/(-fill)?\.svg$/, "-fill.svg"),
  ])) {
    addDependency(path, name);
  }
}

// vanilla-extract evaluates each .css.ts file at build time, so the modules it
// imports leave no trace in dist. esbuild lists them, as it does for
// vanilla-extract itself.
const styles = [...traced].filter((name) => name.endsWith(".css.ts"));
const { metafile } = await build({
  absWorkingDir: storybook,
  bundle: true,
  entryPoints: styles,
  logLevel: "error",
  metafile: true,
  outdir: "out",
  packages: "external",
  platform: "node",
  write: false,
});
for (const { entryPoint, inputs } of Object.values(metafile.outputs)) {
  for (const input of Object.keys(inputs)) {
    addDependency(resolve(storybook, input), `./${entryPoint}`);
  }
}

// A story that imports one component from a package entry point such as
// @optiaxiom/react/unstable depends, in the stats, on everything that entry
// point re-exports. Link each importer straight to the modules behind the
// names it imports, so a change to one component traces only to its users.
const rewired = new Set();
for (const barrel of stats.modules) {
  const exported = readBarrel(barrel.name);
  if (!exported) {
    continue;
  }

  barrel.reasons = barrel.reasons.filter(({ moduleName: importer }) => {
    const targets = importedTargets(importer, barrel.name, exported);
    if (!targets) {
      return true;
    }
    for (const target of targets) {
      modules.get(target).reasons.push({ moduleName: importer });
    }
    rewired.add(`${importer} ${barrel.name}`);
    return false;
  });
}

writeFileSync(file, JSON.stringify(stats));
console.log(`Traced ${traced.size} workspace source files.`);
console.log(`Rewired ${rewired.size} imports of package entry points.`);

/**
 * Records that `importer`, a module name in the stats, depends on `source`.
 *
 * @param {string} source absolute path
 * @param {string} importer
 */
function addDependency(source, importer) {
  const path = relative(root, source);
  if (path.startsWith("..") || path.includes("node_modules")) {
    return;
  }

  // Stats name each module relative to apps/storybook.
  const name = `./../../${path}`;
  if (name === importer) {
    return;
  }
  if (!modules.has(name)) {
    const module = { id: name, name, reasons: [] };
    modules.set(name, module);
    stats.modules.push(module);
  }
  modules.get(name).reasons.push({ moduleName: importer });
  traced.add(name);
}

/**
 * Lists the modules behind the names `importer` takes from `barrel`, or
 * returns undefined when any use of the barrel can't be pinned to names.
 *
 * @param {string} importer module name in the stats
 * @param {string} barrel module name in the stats
 * @param {Map<string, string>} exported
 * @returns {Set<string> | undefined}
 */
function importedTargets(importer, barrel, exported) {
  const path = resolve(storybook, importer);
  if (!existsSync(path)) {
    return;
  }
  const { errors, module } = parseSync(path, readFileSync(path, "utf8"));
  // A partial parse can miss imports.
  if (errors.length) {
    return;
  }

  const targets = new Set();
  const uses = [
    ...module.staticImports.map(({ entries, moduleRequest }) => ({
      entries: entries.map((entry) => ({ ...entry, name: entry.importName })),
      moduleRequest,
    })),
    ...module.staticExports.flatMap(({ entries }) =>
      entries
        .filter((entry) => entry.moduleRequest)
        .map((entry) => ({
          entries: [{ ...entry, name: entry.importName }],
          moduleRequest: entry.moduleRequest,
        })),
    ),
  ].filter(
    ({ moduleRequest }) =>
      resolveSpecifier(moduleRequest.value, path) === barrel,
  );
  // Dynamic imports leave no static use; keep the barrel for those.
  if (!uses.length) {
    return;
  }
  for (const { entries } of uses) {
    // A bare `import "pkg"` runs every module the barrel imports.
    if (!entries.length) {
      return;
    }
    for (const { isType, name } of entries) {
      if (isType) {
        continue;
      }
      const target = name.kind === "Name" && exported.get(name.name);
      if (!target) {
        return;
      }
      targets.add(target);
    }
  }
  return targets;
}

/**
 * Maps each name a workspace dist module re-exports to the stats module that
 * defines it, or returns undefined unless the module only re-exports.
 *
 * @param {string} name module name in the stats
 * @returns {Map<string, string> | undefined}
 */
function readBarrel(name) {
  if (!/^\.\/\.\.\/\.\.\/packages\/[^/]+\/dist\/.*\.js$/.test(name)) {
    return;
  }
  const path = resolve(storybook, name);
  if (!existsSync(path)) {
    return;
  }
  const { errors, module, program } = parseSync(
    path,
    readFileSync(path, "utf8"),
  );
  // A side-effect import (`import "./x.css"`) reaches importers by no name.
  const reexportsOnly = program.body.every(
    (node) =>
      (node.type === "ImportDeclaration" && node.specifiers.length) ||
      (node.type === "ExportNamedDeclaration" && !node.declaration),
  );
  if (errors.length || !reexportsOnly) {
    return;
  }

  const exported = new Map();
  for (const { entries } of module.staticExports) {
    for (const { exportName, moduleRequest } of entries) {
      const target =
        moduleRequest && toName(resolve(dirname(path), moduleRequest.value));
      // A name from outside the workspace or `export *` keeps the barrel.
      if (!target || !modules.has(target) || exportName.kind !== "Name") {
        return;
      }
      exported.set(exportName.name, target);
    }
  }
  return exported.size ? exported : undefined;
}

/**
 * Resolves an import specifier to a stats module name, for relative paths
 * and workspace package entry points.
 *
 * @param {string} specifier
 * @param {string} from absolute path of the importing file
 */
function resolveSpecifier(specifier, from) {
  if (specifier.startsWith(".")) {
    return toName(resolve(dirname(from), specifier));
  }
  const [, pkg, subpath] =
    /^((?:@[^/]+\/)?[^/]+)(\/.*)?$/.exec(specifier) ?? [];
  const dir = packages.get(pkg);
  if (!dir) {
    return;
  }
  const { exports = {} } = JSON.parse(
    readFileSync(join(dir, "package.json"), "utf8"),
  );
  const entry = exports[`.${subpath ?? ""}`];
  const target = typeof entry === "string" ? entry : entry?.import;
  return typeof target === "string" ? toName(resolve(dir, target)) : undefined;
}

/**
 * Turns an absolute path into a module name in the stats.
 *
 * @param {string} path
 */
function toName(path) {
  return `./${relative(storybook, path)}`;
}
