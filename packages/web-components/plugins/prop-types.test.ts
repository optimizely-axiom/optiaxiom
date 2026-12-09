import { parse } from "@optiaxiom/shared";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

import { compilerOptions, getPropTypes, parserOptions } from "./prop-types.mjs";

it("generates prop types for optional props", () => {
  const [doc] = parse(
    [fileURLToPath(new URL("fixtures/Fixture.d.ts", import.meta.url))],
    { compilerOptions },
    parserOptions,
  );

  expect(getPropTypes(doc)).toEqual({
    columns: "number",
    disabled: "boolean",
    gap: "object",
    label: "string",
    max: "number",
    onValueChange: "function",
    required: "boolean",
    size: "string",
  });
});
