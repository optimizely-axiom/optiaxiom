// TurboSnap picks the stories to snapshot by tracing each file a commit
// changed through preview-stats.json. Storybook bundles the workspace packages
// from their git-ignored dist, so a change under packages/*/src traces to no
// story. This adds the sources named in each dist module's source map as
// dependencies of that module. Run after `storybook build --stats-json`.
import { build } from "esbuild";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const storybook = resolve(import.meta.dirname, "..");
const root = resolve(storybook, "../..");
const file = join(storybook, "storybook-static/preview-stats.json");

const stats = JSON.parse(readFileSync(file, "utf8"));
const modules = new Map(stats.modules.map((module) => [module.name, module]));
const traced = new Set();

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

writeFileSync(file, JSON.stringify(stats));
console.log(`Traced ${traced.size} workspace source files.`);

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
