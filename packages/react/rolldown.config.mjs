import hash from "@emotion/hash";
import {
  getSourceFromVirtualCssFile,
  virtualCssFileFilter,
} from "@vanilla-extract/integration";
import { vanillaExtractPlugin } from "@vanilla-extract/rollup-plugin";
import autoprefixer from "autoprefixer";
import { readFileSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import postcss from "postcss";
import { defineConfig, RolldownMagicString } from "rolldown";
import { dts } from "rolldown-plugin-dts";

const env = process.env.NODE_ENV ?? "development";
const watch = process.env.ROLLDOWN_WATCH === "true";
const pkg = JSON.parse(readFileSync("./package.json"));
const external = new RegExp(
  "^(?:" +
    Object.keys({
      ...pkg.dependencies,
      ...pkg.peerDependencies,
    }).join("|") +
    ")(?:/.+)?$",
);

// Every module re-exported by the barrel also gets its own subpath
// (`@optiaxiom/react/button`) so consumers can skip loading the whole barrel.
const components = Object.fromEntries(
  [
    ...readFileSync("src/index.ts", "utf8").matchAll(
      /^export \* from "\.\/([a-z-]+)";$/gm,
    ),
  ].map(([, name]) => [name, `./src/${name}`]),
);
const input = {
  ...components,
  editor: "src/editor.ts",
  index: "src/index.ts",
  "locale/de": "src/locale/de.ts",
  "locale/en": "src/locale/en.ts",
  "locale/es": "src/locale/es.ts",
  "locale/fr": "src/locale/fr.ts",
  "locale/ja": "src/locale/ja.ts",
  unstable: "src/unstable.ts",
};
const runtimeInput = {
  "css-runtime": "src/css-runtime.ts",
};
writeExports({ ...input, ...runtimeInput });

export default defineConfig([
  ...getConfig({ input }),
  ...getConfig({
    input: runtimeInput,
    plugins: [
      {
        load(id) {
          if (id !== "\0dummy:") {
            return null;
          }

          return "";
        },
        name: "strip-css-imports",
        async resolveId(id) {
          if (!virtualCssFileFilter.test(id)) {
            return null;
          }

          return "\0dummy:";
        },
      },
    ],
  }),
]);

/**
 * @param {{ input: Record<string, string>, plugins?: import('rolldown').Plugin[] }} overrides
 * @return {import('rolldown').RolldownOptions[]}
 */
function getConfig({ input, plugins = [] }) {
  return [
    {
      external,
      input,
      onwarn(warning, warn) {
        if (warning.code === "MODULE_LEVEL_DIRECTIVE") {
          return;
        }
        warn(warning);
      },
      output: [
        {
          dir: "dist/cjs",
          format: "cjs",
        },
        {
          dir: "dist/esm",
          entryFileNames: (info) => {
            return info.name.endsWith(".css")
              ? `${info.name.replace(/\.css$/, "-css")}.js`
              : "[name].js";
          },
          format: "es",
          preserveModules: true,
          sourcemap: "hidden",
        },
      ],
      plugins: [
        ...plugins,
        {
          name: "preserve-directives",
          renderChunk(code, chunk) {
            const directives = chunk.moduleIds.some(
              (id) => this.getModuleInfo(id)?.meta.preserveDirectives,
            );
            if (!directives) {
              return null;
            }
            const output = new RolldownMagicString(code).prepend(
              '"use client";\n',
            );
            return {
              code: output.toString(),
              map: output.generateMap({ hires: true }).toString(),
            };
          },
          transform(code, id) {
            if (
              code.startsWith('"use client";') ||
              id.endsWith(".tsx") ||
              id.includes("node_modules/@mantine/hooks")
            ) {
              // `map: null` keeps the source map: the code is unchanged, and an omitted
              // map would drop it.
              return {
                code,
                map: null,
                meta: { preserveDirectives: "client" },
              };
            }

            return null;
          },
        },
        {
          name: "sprinkles-merge",
          transform(code, id) {
            if (!id.endsWith("src/sprinkles/sprinkles.ts")) {
              return null;
            }

            const search = `import {
  createMapValueFn,
  createNormalizeValueFn,
  createSprinkles,
} from "@vanilla-extract/sprinkles";`;
            const replace = [
              `import { createMapValueFn, createNormalizeValueFn } from "@vanilla-extract/sprinkles/createUtils";`,
              `import { createSprinkles } from "@vanilla-extract/sprinkles/createRuntimeSprinkles";`,
            ].join("\n");
            if (!code.includes(search)) {
              throw new Error("Could not find sprinkles imports to rewrite");
            }
            const output = new RolldownMagicString(code).replace(
              search,
              replace,
            );
            return {
              code: output.toString(),
              map: output.generateMap({ hires: true, source: id }).toString(),
            };
          },
        },
        env === "production" && stylePlugin(),
        vanillaExtractPlugin(
          env === "production"
            ? {
                identifiers: (options) =>
                  normalizeIdentifier(hash(`${pkg.version}_${options.hash}`)),
              }
            : {},
        ),
        env !== "production" && {
          async generateBundle(options, bundle) {
            for (const [fileName, chunk] of Object.entries(bundle)) {
              try {
                const existing = await readFile(
                  resolve(options.dir, fileName),
                  {
                    encoding: "utf-8",
                  },
                );
                if (existing === (chunk.code ?? chunk.source)) {
                  delete bundle[fileName];
                }
              } catch {
                /* empty */
              }
            }
          },
          name: "optimize-generate-bundle",
        },
      ],
      transform: {
        define: {
          "process.env.NODE_ENV": JSON.stringify(env),
        },
        target: "esnext",
      },
    },
    {
      external,
      input,
      output: {
        dir: "dist",
        format: "es",
      },
      plugins: [
        dts({
          dtsOnly: true,
          generator: watch ? "tsc" : "tsgo",
          sourcemap: false,
          tsconfig: "tsconfig.build.json",
        }),
      ],
    },
  ];
}

function normalizeIdentifier(identifier) {
  return identifier.match(/^[0-9]/) ? "_".concat(identifier) : identifier;
}

/** @returns {import('rolldown').Plugin} */
function stylePlugin() {
  return {
    name: "rolldown-plugin-style",
    async resolveId(id) {
      if (!virtualCssFileFilter.test(id)) {
        return null;
      }

      const { fileName, source } = await getSourceFromVirtualCssFile(id);
      const result = await postcss([autoprefixer]).process(source, {
        from: fileName,
      });
      return {
        external: true,
        id: fileName,
        meta: {
          css: result.css,
        },
      };
    },
  };
}

/**
 * Keeps `package.json#exports` in sync with the build inputs. CI fails if the
 * committed file differs from what the build writes.
 *
 * @param {Record<string, string>} input
 */
function writeExports(input) {
  const exports = Object.fromEntries(
    [
      ...Object.keys(input).map((name) => [
        name === "index" ? "." : `./${name}`,
        // `types` must stay the first condition for TypeScript to pick it up.
        Object.fromEntries([
          ["types", `./dist/${name}.d.ts`],
          ["import", `./dist/esm/${name}.js`],
          ["require", `./dist/cjs/${name}.js`],
        ]),
      ]),
      ["./package.json", "./package.json"],
    ].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
  );
  if (JSON.stringify(exports) === JSON.stringify(pkg.exports)) {
    return;
  }
  writeFileSync(
    "./package.json",
    JSON.stringify({ ...pkg, exports }, null, 2) + "\n",
  );
}
