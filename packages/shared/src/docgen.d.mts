import type { ComponentDoc, ParserOptions } from "react-docgen-typescript";

export type {
  ComponentDoc,
  ParserOptions,
  PropItem,
  PropItemType,
  Props,
} from "react-docgen-typescript";

export interface ProgramConfig {
  compilerOptions?: Record<string, unknown>;
  tsconfig?: string;
}

export declare function parse(
  filePaths: string[],
  config: ProgramConfig,
  options?: ParserOptions,
): ComponentDoc[];
