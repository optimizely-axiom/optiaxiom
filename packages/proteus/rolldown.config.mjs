import hash from "@emotion/hash";
import {
  getSourceFromVirtualCssFile,
  virtualCssFileFilter,
} from "@vanilla-extract/integration";
import { vanillaExtractPlugin } from "@vanilla-extract/rollup-plugin";
import autoprefixer from "autoprefixer";
import { readFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import postcss from "postcss";
import { defineConfig, RolldownMagicString } from "rolldown";
import { dts } from "rolldown-plugin-dts";

import { generateSpecPlugin } from "./plugins/rollup-plugin-generate-schema.mjs";
import { openaiShimPlugin } from "./plugins/rollup-plugin-openai-shim.mjs";
import { sesScriptPlugin } from "./plugins/rollup-plugin-ses-script.mjs";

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

export default defineConfig([
  {
    external,
    input: {
      index: "src/index.ts",
      spec: "src/spec.ts",
    },
    onwarn(warning, warn) {
      if (warning.code === "MODULE_LEVEL_DIRECTIVE") {
        return;
      }
      warn(warning);
    },
    output: {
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
    plugins: [
      generateSpecPlugin(),
      openaiShimPlugin(),
      sesScriptPlugin(),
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
          if (code.startsWith('"use client";') || id.endsWith(".tsx")) {
            // `map: null` keeps the source map: the code is unchanged, and an omitted
            // map would drop it.
            return { code, map: null, meta: { preserveDirectives: "client" } };
          }

          return null;
        },
      },
      env === "production" && stylePlugin(),
      vanillaExtractPlugin({
        esbuildOptions: {
          tsconfig: "tsconfig.build.json",
        },
        ...(env === "production"
          ? {
              identifiers: (options) =>
                normalizeIdentifier(hash(`${pkg.version}_${options.hash}`)),
            }
          : {}),
      }),
      env !== "production" && {
        async generateBundle(options, bundle) {
          for (const [fileName, chunk] of Object.entries(bundle)) {
            try {
              const existing = await readFile(resolve(options.dir, fileName), {
                encoding: "utf-8",
              });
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
    input: {
      index: "src/index.ts",
      spec: "src/spec.ts",
    },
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
]);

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
