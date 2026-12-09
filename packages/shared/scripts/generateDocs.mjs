import { SymbolFlags, TypeFlags } from "@typescript/native/sync";
import fg from "fast-glob";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import { createProgram, Parser } from "../src/docgen.mjs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * @typedef {import("../src/docgen.mjs").ComponentDoc} ComponentDoc
 * @typedef {import("../src/docgen.mjs").PropItem} PropItem
 * @typedef {import("../src/getDocs.mjs").Field} Field
 * @typedef {import("../src/getDocs.mjs").Shape} Shape
 * @typedef {import("@typescript/native/sync").Checker} Checker
 * @typedef {import("@typescript/native/sync").Program} Program
 * @typedef {import("@typescript/native/sync").Symbol} Symbol
 * @typedef {import("@typescript/native/sync").Type} Type
 */

/**
 * Read the *Doc dummy components, which describe a type by declaring its
 * public fields as props. Returns, keyed by type name, each type's field
 * names and its expanded shape string.
 * e.g. SelectOptionDoc (whose props are SelectOption's fields) → "SelectOption" → "{ label: string; value: string; ... }"
 *
 * Convention: a component named `FooDoc` with displayName `@optiaxiom/react/FooDoc`
 * describes the type `Foo` (the Doc suffix is stripped to get the type name).
 * Fields it omits (internal ones like `CommandOption.parentOption`) stay out
 * of the docs.
 *
 * @param {ComponentDoc[]} docs
 */
function buildDocTypes(docs) {
  /** @type {Record<string, string>} */
  const expansions = {};
  /** @type {Map<string, Set<string>>} */
  const fields = new Map();

  for (const doc of docs) {
    const match = doc.displayName.match(/^@optiaxiom\/react\/(\w+)Doc$/);
    if (!match?.[1]) continue;

    const props = Object.values(doc.props).filter(
      (prop) => prop.declarations?.length && prop.type.name !== "undefined",
    );
    if (props.length > 0) {
      expansions[match[1]] = `{ ${props
        .map((prop) => {
          const type = prop.type.raw || prop.type.name || "unknown";
          // Quote names that aren't identifiers, like `aria-label`.
          const name = /^[A-Za-z_$][\w$]*$/.test(prop.name)
            ? prop.name
            : JSON.stringify(prop.name);
          return `${name}${prop.required ? "" : "?"}: ${type}`;
        })
        .join("; ")} }`;
      fields.set(match[1], new Set(props.map((prop) => prop.name)));
    }
  }

  return { expansions, fields };
}

/**
 * Describe the structure of props that hold the library's own object types
 * (`options: SelectOption[]`, `items: List | Record<string, List>`), since
 * docgen only gives a prop's type as a string. Fields are formatted by docgen,
 * the same as props. Returns `(filePath, componentName, propName) => shape |
 * undefined`.
 *
 * @param {{ checker: Checker; program: Program }} context
 * @param {Parser} parser
 * @param {string} srcPath
 * @param {ReturnType<typeof buildDocTypes>} docTypes
 */
function createShapeResolver({ checker, program }, parser, srcPath, docTypes) {
  // TypeScript file names always use `/`.
  const ownPrefix = `${srcPath.split(path.sep).join("/")}/`;
  /** @param {Symbol} symbol */
  const isOwn = (symbol) =>
    symbol.declarations.length > 0 &&
    symbol.declarations.every((decl) =>
      parser.resolve(decl).getSourceFile().fileName.startsWith(ownPrefix),
    );
  /** @type {Map<string, Type | undefined>} */
  const propsTypes = new Map();
  // Object types being described, so a type that contains itself keeps its
  // type string there instead of recursing forever.
  /** @type {Set<number>} */
  const expanding = new Set();

  /**
   * A field of an object type in docgen's format.
   *
   * @param {Symbol} field
   * @returns {PropItem}
   */
  const getField = (field) => {
    const { fullComment, tags } = parser.findDocComment(field);
    const required = !(field.flags & SymbolFlags.Optional);
    // Not `getDocgenType(type, required)`: for an optional type it strips the
    // first ` | undefined`, which can sit inside a callback's parameters.
    // TypeScript prints `undefined` last, so strip it from the end instead.
    const type = parser.getDocgenType(checker.getTypeOfSymbol(field), true);
    /** @param {string} text */
    const defined = (text) =>
      required ? text : text.replace(/ \| undefined$/, "");
    return {
      defaultValue: tags.default ? { value: tags.default } : null,
      description: fullComment,
      name: field.name,
      required,
      type: {
        ...type,
        name: defined(type.name),
        ...(type.raw && { raw: defined(type.raw) }),
        ...(Array.isArray(type.value) && {
          value: type.value.filter(
            (/** @type {{ value: string }} */ member) =>
              required || member.value !== "undefined",
          ),
        }),
      },
    };
  };

  /**
   * The library's own object type as its documented fields.
   *
   * @param {Type} type
   * @returns {Shape | undefined}
   */
  const getObjectShape = (type) => {
    const properties = checker.getPropertiesOfType(type);
    const typeSymbol = type.getAliasSymbol() ?? type.getSymbol();
    // `@docs opaque` marks a type consumers get from the library and pass
    // along (`Locale`, `DialogKit`): its name says more than its fields.
    const opaque = typeSymbol
      ?.getJsDocTags(checker)
      .some(
        (tag) => tag.name === "docs" && (tag.text ?? "").trim() === "opaque",
      );
    if (
      properties.length === 0 ||
      !properties.every(isOwn) ||
      opaque ||
      expanding.has(type.id)
    ) {
      return;
    }

    const name =
      typeSymbol && isOwn(typeSymbol) && !typeSymbol.name.startsWith("__")
        ? typeSymbol.name
        : undefined;
    // A type's own shape isn't spelled out inside its fields.
    const expansions = Object.fromEntries(
      Object.entries(docTypes.expansions).filter(([type]) => type !== name),
    );
    // A `*Doc` lists its type's public fields; other types hide theirs with
    // `@internal` or `@private`.
    const documented = name ? docTypes.fields.get(name) : undefined;
    expanding.add(type.id);
    try {
      const fields = properties
        .filter((field) =>
          documented
            ? documented.has(field.name)
            : !field
                .getJsDocTags(checker)
                .some(
                  (tag) => tag.name === "internal" || tag.name === "private",
                ),
        )
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((field) => {
          const shape = getShape(checker.getTypeOfSymbol(field), true);
          return [
            field.name,
            {
              ...toField(getField(field), expansions),
              ...(shape && hasObject(shape) && { shape }),
            },
          ];
        });
      return fields.length > 0
        ? { fields: Object.fromEntries(fields), ...(name && { name }) }
        : undefined;
    } finally {
      expanding.delete(type.id);
    }
  };

  /**
   * The structure of a type, or `undefined` where JSON Schema can't express
   * a part of it (functions, `ReactNode`, other libraries' types).
   *
   * @param {Type} type
   * @param {boolean} [optional] The type of an optional prop or field, whose
   *   `undefined` marks it optional rather than being a value it holds
   * @returns {Shape | undefined}
   */
  const getShape = (type, optional = false) => {
    if (type.flags & TypeFlags.TypeParameter) {
      // A generic prop (`items: T`) is described by its constraint.
      const constraint = checker.getBaseConstraintOfType(type);
      return constraint && constraint.id !== type.id
        ? getShape(constraint, optional)
        : undefined;
    }
    if (type.isUnionType()) {
      const members = type
        .getTypes()
        .filter((member) => !(optional && member.flags & TypeFlags.Undefined))
        .map((member) => getShape(member));
      if (!members.every((member) => member !== undefined)) {
        return;
      }
      // `readonly SelectOption[] | SelectOption[]` is one shape written twice.
      const anyOf = [
        ...new Map(
          /** @type {Shape[]} */ (members).map((member) => [
            JSON.stringify(member),
            member,
          ]),
        ).values(),
      ];
      return anyOf.length === 1 ? anyOf[0] : { anyOf };
    }
    if (type.flags & TypeFlags.BooleanLiteral) {
      return { const: checker.typeToString(type) === "true" };
    }
    if (type.isStringLiteralType() || type.isNumberLiteralType()) {
      return { const: type.value };
    }
    for (const [flag, name] of /** @type {const} */ ([
      [TypeFlags.Null, "null"],
      [TypeFlags.Number, "number"],
      [TypeFlags.String, "string"],
    ])) {
      if (type.flags & flag) {
        return { type: name };
      }
    }
    if (checker.isArrayType(type)) {
      const [element] = checker.getTypeArguments(
        /** @type {import("@typescript/native/sync").TypeReference} */ (type),
      );
      const items = element && getShape(element);
      return items && { items };
    }
    if (
      !(type.flags & (TypeFlags.Object | TypeFlags.Intersection)) ||
      type.getCallSignatures().length > 0
    ) {
      return;
    }
    const [index, ...otherIndexes] = checker.getIndexInfosOfType(type);
    if (index) {
      // e.g. `Record<string, List>`.
      const values =
        otherIndexes.length === 0 &&
        index.keyType.flags & TypeFlags.String &&
        checker.getPropertiesOfType(type).length === 0
          ? getShape(index.valueType)
          : undefined;
      return values && { values };
    }
    return getObjectShape(type);
  };

  /**
   * Whether a shape holds an object, which docgen's type string can't
   * describe.
   *
   * @param {Shape} shape
   * @returns {boolean}
   */
  const hasObject = (shape) =>
    "fields" in shape ||
    "values" in shape ||
    ("items" in shape && hasObject(shape.items)) ||
    ("anyOf" in shape && shape.anyOf.some(hasObject));

  /**
   * The props type of a component exported from `filePath`.
   *
   * @param {string} filePath
   * @param {string} componentName
   */
  const getPropsType = (filePath, componentName) => {
    const key = `${filePath}#${componentName}`;
    if (!propsTypes.has(key)) {
      const sourceFile = program.getSourceFile(filePath);
      const moduleSymbol =
        sourceFile && checker.getSymbolAtLocation(sourceFile);
      const component =
        moduleSymbol &&
        checker
          .getExportsOfModule(moduleSymbol)
          .find((symbol) => symbol.name === componentName);
      const propsParam =
        component &&
        checker
          .getTypeOfSymbol(component)
          .getCallSignatures()[0]
          ?.getParameters()[0];
      propsTypes.set(key, propsParam && checker.getTypeOfSymbol(propsParam));
    }
    return propsTypes.get(key);
  };

  /**
   * @param {string} filePath
   * @param {string} componentName
   * @param {string} propName
   * @returns {Shape | undefined}
   */
  return (filePath, componentName, propName) => {
    const prop = getPropsType(filePath, componentName)?.getProperty(propName);
    const shape = prop && getShape(checker.getTypeOfSymbol(prop), true);
    // Props without objects keep docgen's type string, which the MCP parser
    // already describes.
    return shape && hasObject(shape) ? shape : undefined;
  };
}

/**
 * Replace custom type references in a raw type string with their expanded shape.
 * e.g. "readonly SelectOption[] | SelectOption[]" → "readonly { label: string; value: string }[] | { ... }[]"
 *
 * @param {string} rawType
 * @param {Record<string, string>} expansions
 * @returns {string}
 */
function expandTypeReferences(rawType, expansions) {
  let result = rawType;
  for (const [typeName, shape] of Object.entries(expansions)) {
    // Whole words only: `SelectOption` must not match `SelectOptionGroup`.
    result = result.replace(new RegExp(`\\b${typeName}\\b`, "g"), () => shape);
  }
  return result;
}

function generateDocs() {
  const reactPath = path.resolve(__dirname, "../../react");
  const reactSrcPath = path.join(reactPath, "src");
  const reactTsconfigPath = path.join(reactPath, "tsconfig.json");

  const filePaths = fg.globSync(
    path.join(reactSrcPath, "**/{*.css.ts,sprinkles.ts,*.tsx}"),
    { ignore: ["**/*.spec.*"] },
  );
  const entryFiles = getEntryFiles(reactPath);
  // One program serves docgen, the props resolver and the export scan.
  const context = createProgram([...filePaths, ...entryFiles.values()], {
    tsconfig: reactTsconfigPath,
  });
  try {
    return getComponentDocs(context, filePaths, entryFiles, reactSrcPath);
  } finally {
    context.close();
  }
}

/**
 * @param {ReturnType<typeof createProgram>} context
 * @param {string[]} filePaths
 * @param {Map<string, string>} entryFiles
 * @param {string} reactSrcPath
 */
function getComponentDocs(context, filePaths, entryFiles, reactSrcPath) {
  const { entryPoints, exportedComponents, sources } =
    getExportedComponentsFromSource(context, entryFiles);

  const parser = new Parser(context, {
    shouldRemoveUndefinedFromOptional: true,
    skipChildrenPropWithoutDoc: false,
  });
  const docs = parser.parse(filePaths);
  const sprinkles = docs.find((doc) => doc.displayName === "sprinkles");
  if (!sprinkles) {
    throw new Error("Could not find sprinkles docgen");
  }
  const docTypes = buildDocTypes(docs);
  const getShape = createShapeResolver(context, parser, reactSrcPath, docTypes);

  return docs
    .map(({ description, filePath, props, tags, ...doc }) => {
      const filterProps = Object.fromEntries(
        Object.entries(props)
          .filter(([, prop]) =>
            prop.parent
              ? !(
                  prop.parent.fileName.includes("@types/react") &&
                  prop.name !== "children"
                )
              : prop.declarations?.length && prop.type.name !== "undefined",
          )
          .filter(([, prop]) => !(prop.type.name === "never"))
          .map(([name, prop]) => {
            const sprinkle =
              sprinkles.props[prop.name] &&
              sprinkles.props[prop.name]?.declarations?.[0].fileName ===
                prop.declarations?.[0].fileName;
            const shape = sprinkle
              ? undefined
              : getShape(
                  filePath,
                  doc.displayName.replace("@optiaxiom/react/", ""),
                  name,
                );

            return [
              name,
              {
                ...toField(prop, docTypes.expansions),
                name: prop.name,
                ...(shape && { shape }),
                ...(sprinkle && { sprinkle: true }),
              },
            ];
          }),
      );
      return {
        ...doc,
        props: Object.values(filterProps).sort((a, b) =>
          a.name.localeCompare(b.name),
        ),
        tags: {
          ...("asChild" in filterProps && "className" in filterProps
            ? { extends: "Box" }
            : undefined),
          ...tags,
        },
        ...(description && { description }),
      };
    })
    .map((doc) => {
      const name = doc.displayName.replace("@optiaxiom/react/", "");
      const entryPoint = entryPoints.get(name);
      return {
        ...doc,
        ...(entryPoint && { entryPoint }),
        source: sources.get(name),
      };
    })
    .filter((doc) => doc.displayName.startsWith("@optiaxiom/react/"))
    .filter((doc) =>
      exportedComponents.has(doc.displayName.replace("@optiaxiom/react/", "")),
    );
}

/**
 * The source file of each package export, keyed by export path (`"."`,
 * `"./unstable"`): `src/<entry>.ts`, else `src/<entry>/index.ts`.
 *
 * @param {string} reactPath
 * @returns {Map<string, string>}
 */
function getEntryFiles(reactPath) {
  const pkg = JSON.parse(
    fs.readFileSync(path.join(reactPath, "package.json"), "utf-8"),
  );
  /** @type {Map<string, string>} */
  const entryFiles = new Map();
  for (const exportKey of Object.keys(pkg.exports)) {
    const entry = exportKey === "." ? "index" : exportKey;
    const file = [
      path.join(reactPath, "src", `${entry}.ts`),
      path.join(reactPath, "src", entry, "index.ts"),
    ].find((candidate) => fs.existsSync(candidate));
    if (file) {
      entryFiles.set(exportKey, file);
    }
  }
  return entryFiles;
}

/**
 * @param {{ checker: Checker; program: Program }} context
 * @param {Map<string, string>} entryFiles
 */
function getExportedComponentsFromSource({ checker, program }, entryFiles) {
  /** @type {Map<string, string>} */
  const entryPoints = new Map();
  const exportedComponents = new Set();
  /** @type {Map<string, string>} */
  const sources = new Map();
  /** @param {string} source */
  const rank = (source) =>
    source === "@optiaxiom/react"
      ? 0
      : source === "@optiaxiom/react/unstable"
        ? 1
        : 2;

  for (const [exportKey, file] of entryFiles) {
    const sourceFile = program.getSourceFile(file);
    if (!sourceFile) {
      continue;
    }

    const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
    if (!moduleSymbol) {
      continue;
    }

    checker.getExportsOfModule(moduleSymbol).forEach((exportSymbol) => {
      const name = exportSymbol.name;
      if (
        name !== "default" &&
        !name.startsWith("__") &&
        !name.endsWith("Props")
      ) {
        exportedComponents.add(name);
        const source =
          exportKey === "."
            ? "@optiaxiom/react"
            : `@optiaxiom/react/${exportKey.slice(2)}`;
        // The narrowest entry that exports the component, for consumers who
        // skip the barrel. `unstable` is the only entry for its components.
        if (exportKey !== "." && exportKey !== "./unstable") {
          entryPoints.set(name, source);
        }
        // Where the component is imported from by default: the barrel, else
        // `unstable`, else its own entry (`RichTextEditor` from `editor`).
        const current = sources.get(name);
        if (!current || rank(source) < rank(current)) {
          sources.set(name, source);
        }
      }
    });
  }

  return { entryPoints, exportedComponents, sources };
}

/**
 * A docgen prop or field's documentation, with documented types in its raw
 * type string spelled out.
 *
 * @param {PropItem} prop
 * @param {Record<string, string>} expansions
 * @returns {Field}
 */
function toField({ defaultValue, description, required, type }, expansions) {
  return {
    ...(defaultValue && { defaultValue }),
    ...(description && { description }),
    ...(required && { required }),
    type: {
      ...type,
      ...(type.raw && { raw: expandTypeReferences(type.raw, expansions) }),
      ...(type.value && { value: sortUnionValues(type.value) }),
    },
  };
}

const sizes = [
  "3xs",
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
  "full",
];

/**
 * TypeScript 7 prints union members in string order (`"lg" | "md" | "sm"`).
 * Docs list literals as a scale: numbers by value, then sizes from small to
 * large, then other words alphabetically. Members that are not literals keep
 * their place after them: `Scale` drops the last two of a responsive prop.
 *
 * @param {NonNullable<PropItem["type"]["value"]>} values
 */
function sortUnionValues(values) {
  /** @param {string} value */
  const rank = (value) => {
    const literal = value.replace(/^"(.*)"$/, "$1");
    const [numerator, denominator = "1"] = literal.split("/");
    const number = Number(numerator) / Number(denominator);
    if (literal !== "" && !Number.isNaN(number)) {
      return [0, number];
    }
    const size = sizes.indexOf(literal);
    return size === -1 ? [2, literal] : [1, size];
  };
  const isLiteral = (/** @type {{ value: string }} */ { value }) =>
    /^"/.test(value) || !Number.isNaN(Number(value));
  return [
    ...values.filter(isLiteral).sort((a, b) => {
      const [groupA, keyA] = rank(a.value);
      const [groupB, keyB] = rank(b.value);
      return groupA !== groupB
        ? Number(groupA) - Number(groupB)
        : typeof keyA === "number"
          ? keyA - Number(keyB)
          : String(keyA).localeCompare(String(keyB));
    }),
    ...values.filter((member) => !isLiteral(member)),
  ];
}

// Generate and write to file
const docs = generateDocs();
const outputDir = path.join(__dirname, "../data");
const outputPath = path.join(outputDir, "docs.json");

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(docs, null, 2));

console.log(`Generated docs.json with ${docs.length} components`);
