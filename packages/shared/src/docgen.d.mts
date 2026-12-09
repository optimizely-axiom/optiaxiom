import type { Node } from "@typescript/native/ast";
import type {
  API,
  Checker,
  NodeHandle,
  Program,
  Symbol,
  Type,
} from "@typescript/native/sync";

export interface ComponentDoc {
  description: string;
  displayName: string;
  filePath: string;
  props: Props;
  tags?: Record<string, string>;
}

export interface DocgenProgram {
  api: API;
  checker: Checker;
  close: () => void;
  program: Program;
}

export interface JSDoc {
  description: string;
  fullComment: string;
  tags: Record<string, string>;
}

export interface ParentType {
  fileName: string;
  name: string;
}

export interface ParserOptions {
  /** Keep a prop only when it returns true. */
  propFilter?: (prop: PropItem) => boolean;
  /** Drop the `undefined` TypeScript adds to an optional prop's type. */
  shouldRemoveUndefinedFromOptional?: boolean;
  /** Document `children` even when it has no comment. */
  skipChildrenPropWithoutDoc?: boolean;
}

export interface ProgramConfig {
  compilerOptions?: Record<string, unknown>;
  tsconfig?: string;
}

export interface PropItem {
  declarations?: ParentType[];
  defaultValue: null | { value: string };
  description: string;
  name: string;
  parent?: ParentType;
  required: boolean;
  type: PropItemType;
}

export interface PropItemType {
  name: string;
  raw?: string;
  /** The members of a union, each with its JSDoc when it has one. */
  value?: (Partial<JSDoc> & { value: string })[];
}

export type Props = Record<string, PropItem>;

export declare class Parser {
  constructor(
    context: Pick<DocgenProgram, "api" | "checker" | "program">,
    options?: ParserOptions,
  );
  findDocComment(symbol: Symbol): JSDoc;
  getDocgenType(type: Type, required: boolean): PropItemType;
  parse(filePaths: string[]): ComponentDoc[];
  resolve<T extends Node>(handle: NodeHandle<T>): T;
}

export declare function createProgram(
  rootFiles: string[],
  config: ProgramConfig,
): DocgenProgram;

export declare function getDefaultExportForFile(source: {
  fileName: string;
}): string;

export declare function parse(
  filePaths: string[],
  config: ProgramConfig,
  options?: ParserOptions,
): ComponentDoc[];
