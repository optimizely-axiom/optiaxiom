import docgen from "react-docgen-typescript";

/**
 * Document the React components exported from `filePaths`. String values and
 * union members are always extracted.
 *
 * @param {string[]} filePaths
 * @param {import("./docgen.d.mts").ProgramConfig} config
 * @param {import("./docgen.d.mts").ParserOptions} [options]
 * @returns {import("./docgen.d.mts").ComponentDoc[]}
 */
export function parse(filePaths, { compilerOptions, tsconfig }, options) {
  const parserOptions = {
    ...options,
    savePropValueAsString: true,
    shouldExtractValuesFromUnion: true,
  };
  return (
    tsconfig
      ? docgen.withCustomConfig(tsconfig, parserOptions)
      : docgen.withCompilerOptions(
          /** @type {import("typescript").CompilerOptions} */ (
            compilerOptions ?? {}
          ),
          parserOptions,
        )
  ).parse(filePaths);
}
