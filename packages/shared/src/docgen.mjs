import { SyntaxKind } from "@typescript/native/ast";
import {
  isArrowFunction,
  isBindingElement,
  isCallExpression,
  isClassDeclaration,
  isExportAssignment,
  isExpressionStatement,
  isFunctionDeclaration,
  isFunctionExpression,
  isIdentifier,
  isImportSpecifier,
  isObjectBindingPattern,
  isPropertyAccessExpression,
  isPropertyAssignment,
  isPropertyDeclaration,
  isShorthandPropertyAssignment,
  isSpreadAssignment,
  isStringLiteral,
  isVariableStatement,
} from "@typescript/native/ast/is";
import { API, SymbolFlags } from "@typescript/native/sync";
import path from "node:path";

/**
 * @typedef {import("./docgen.d.mts").ComponentDoc} ComponentDoc
 * @typedef {import("./docgen.d.mts").ParserOptions} ParserOptions
 * @typedef {import("./docgen.d.mts").PropItem} PropItem
 * @typedef {import("./docgen.d.mts").PropItemType} PropItemType
 * @typedef {import("./docgen.d.mts").Props} Props
 * @typedef {import("@typescript/native/sync").Checker} Checker
 * @typedef {import("@typescript/native/sync").NodeHandle} NodeHandle
 * @typedef {import("@typescript/native/sync").Program} Program
 * @typedef {import("@typescript/native/sync").Symbol} Symbol
 * @typedef {import("@typescript/native/sync").Type} Type
 * @typedef {{ description: string; fullComment: string; tags: Record<string, string> }} JSDoc
 */

/**
 * Component type names whose comment and display name come from the
 * declaration the export aliases rather than from the type itself.
 */
const componentTypes = [
  "__function",
  "StatelessComponent",
  "Stateless",
  "StyledComponentClass",
  "StyledComponent",
  "FunctionComponent",
  "ForwardRefExoticComponent",
];

export class Parser {
  /** @type {API} */
  #api;
  /** @type {Checker} */
  #checker;
  /** @type {Map<string, PropItemType>} */
  #docgenTypes = new Map();
  /** @type {Map<string, Record<string, string>>} */
  #fileDefaults = new Map();
  /** @type {Map<string, JSDoc>} */
  #jsDocs = new Map();
  #options;
  /** @type {Program} */
  #program;
  /** @type {Map<string, import("@typescript/native/ast").Node>} */
  #resolved = new Map();

  /**
   * @param {{ api: API; checker: Checker; program: Program }} context
   * @param {ParserOptions} [options]
   */
  constructor({ api, checker, program }, options = {}) {
    this.#api = api;
    this.#checker = checker;
    this.#options = options;
    this.#program = program;
  }

  /**
   * @param {string[]} filePaths
   * @returns {ComponentDoc[]}
   */
  parse(filePaths) {
    /** @type {ComponentDoc[]} */
    const docs = [];
    for (const filePath of filePaths) {
      const source = this.#program.getSourceFile(filePath);
      const moduleSymbol = source && this.#checker.getSymbolAtLocation(source);
      if (!source || !moduleSymbol) {
        continue;
      }
      const exports = this.#checker.getExportsOfModule(moduleSymbol);
      const staticMembers = this.#batch(
        exports.map((exp) => exp.getExports.gen()),
      );
      /** @type {ComponentDoc[]} */
      const componentDocs = [];
      exports.forEach((exp, index) => {
        const doc = this.#getComponentInfo(exp, source);
        if (doc) {
          componentDocs.push(doc);
        }
        // Static sub-components such as `Foo.Bar`.
        for (const symbol of staticMembers[index]?.values() ?? []) {
          if (symbol.flags & SymbolFlags.Prototype) {
            continue;
          }
          if (symbol.flags & SymbolFlags.Method) {
            const signature = this.#getCallSignature(symbol);
            if (
              !signature ||
              this.#checker.typeToString(signature.getReturnType()) !==
                "Element"
            ) {
              continue;
            }
          }
          const subDoc = this.#getComponentInfo(symbol, source);
          if (subDoc) {
            componentDocs.push({
              ...subDoc,
              displayName: `${exp.escapedName}.${symbol.escapedName}`,
            });
          }
        }
      });
      // A HOC can export the same name twice: keep the first.
      const seen = new Set();
      for (const doc of componentDocs) {
        if (!seen.has(doc.displayName)) {
          seen.add(doc.displayName);
          docs.push(doc);
        }
      }
    }
    return docs;
  }

  /**
   * The docgen type of a prop: its type string, and for a union, its members.
   *
   * @param {Type} type
   * @param {boolean} required
   * @returns {PropItemType}
   */
  getDocgenType(type, required) {
    this.#loadDocgenTypes([type]);
    return structuredClone(
      /** @type {PropItemType} */ (
        this.#docgenTypes.get(this.#docgenTypeKey(type, required))
      ),
    );
  }

  /**
   * A symbol's JSDoc. A member the checker synthesized (mapped, instantiated
   * or intersected) carries the JSDoc of the declarations it came from.
   *
   * @param {Symbol} symbol
   * @returns {JSDoc}
   */
  findDocComment(symbol) {
    return /** @type {JSDoc} */ (this.#getFullJsDocComments([symbol])[0]);
  }

  /**
   * Run the requests of several API calls in one round trip.
   *
   * @template {Generator[]} T
   * @param {T} generators
   * @returns {{ [K in keyof T]: T[K] extends Generator<unknown, infer R> ? R : never }}
   */
  #batch(generators) {
    return /** @type {never} */ (
      generators.length ? this.#api.batch(...generators) : []
    );
  }

  /**
   * The JSDoc comment of each symbol, put back together from the description
   * and tags the API returns separately.
   *
   * @param {Symbol[]} symbols
   * @returns {JSDoc[]}
   */
  #getFullJsDocComments(symbols) {
    const uncached = [
      ...new Map(
        symbols
          .filter((symbol) => !this.#jsDocs.has(`${symbol.id}`))
          .map((symbol) => [symbol.id, symbol]),
      ).values(),
    ];
    const results = this.#batch(
      uncached.flatMap((symbol) => [
        symbol.getDocumentationComment.gen(this.#checker),
        symbol.getJsDocTags.gen(this.#checker),
      ]),
    );
    uncached.forEach((symbol, index) => {
      const description = (
        this.#getLinkedDescription(symbol) ??
        /** @type {string} */ (results[index * 2] ?? "")
      ).replace(/\r\n/g, "\n");
      const tags =
        /** @type {readonly import("@typescript/native/sync").JSDocTagInfo[]} */ (
          results[index * 2 + 1] ?? []
        );
      /** @type {string[]} */
      const tagComments = [];
      /** @type {Record<string, string>} */
      const tagMap = {};
      for (const tag of tags) {
        const text = (tag.text ?? "").trim();
        const current = tagMap[tag.name];
        tagMap[tag.name] = current ? `${current}\n${text}` : text;
        if (tag.name !== "default" && tag.name !== "type") {
          tagComments.push(`@${tag.name}${tag.text ? ` ${tag.text}` : ""}`);
        }
      }
      this.#jsDocs.set(`${symbol.id}`, {
        description,
        fullComment: `${description}\n${tagComments.join("\n")}`.trim(),
        tags: tagMap,
      });
    });
    return symbols.map(
      (symbol) => /** @type {JSDoc} */ (this.#jsDocs.get(`${symbol.id}`)),
    );
  }

  /**
   * A description with its `{@link}` tags as written, or `undefined` when it
   * has none. The API renders `{@link url text}` as `text (url)`, which the
   * docs site can no longer turn into a link.
   *
   * @param {Symbol} symbol
   */
  #getLinkedDescription(symbol) {
    /** @type {string[]} */
    const comments = [];
    let linked = false;
    for (const handle of symbol.declarations) {
      const declaration = this.resolve(handle);
      // A variable's JSDoc sits on its statement.
      const owner =
        declaration.kind === SyntaxKind.VariableDeclaration
          ? declaration.parent.parent
          : declaration;
      const parts = owner.jsDoc?.at(-1)?.comment ?? [];
      linked ||= parts.some((part) => part.kind !== SyntaxKind.JSDocText);
      const comment = parts
        .map((part) =>
          part.kind === SyntaxKind.JSDocText ? part.text : part.getText(),
        )
        .join("");
      if (comment && !comments.includes(comment)) {
        comments.push(comment);
      }
    }
    return linked ? comments.join("\n") : undefined;
  }

  /**
   * @param {Symbol} exp
   * @param {import("@typescript/native/ast").SourceFile} source
   * @returns {ComponentDoc | null}
   */
  #getComponentInfo(exp, source) {
    if (exp.declarations.length === 0) {
      return null;
    }
    let rootExp = this.#getComponentFromExpression(exp);
    const declaration = this.resolve(
      rootExp.valueDeclaration ??
        /** @type {NodeHandle} */ (rootExp.declarations[0]),
    );
    const type = this.#checker.getTypeOfSymbolAtLocation(rootExp, declaration);
    const symbol = type.getSymbol();
    const typeSymbol = symbol ?? type.getAliasSymbol();
    const originalName = rootExp.name;
    let commentSource = rootExp;
    if (!rootExp.valueDeclaration) {
      if (!typeSymbol && rootExp.flags & SymbolFlags.Alias) {
        commentSource = this.#checker.getAliasedSymbol(commentSource);
      } else if (!typeSymbol) {
        return null;
      } else {
        rootExp = typeSymbol;
        commentSource = componentTypes.includes(rootExp.name)
          ? this.#checker.getAliasedSymbol(commentSource)
          : rootExp;
      }
    } else if (
      symbol &&
      (isPropertyAccessExpression(declaration) ||
        isPropertyDeclaration(declaration))
    ) {
      commentSource = symbol;
    }
    // Skip exported PropTypes.
    if (
      typeSymbol &&
      (typeSymbol.escapedName === "Requireable" ||
        typeSymbol.escapedName === "Validator")
    ) {
      return null;
    }

    const propsSymbol =
      this.#getStatelessProps(type) ?? this.#getStatefulProps(type);
    const nameSource = originalName === "default" ? rootExp : commentSource;
    const { description, tags } = this.findDocComment(commentSource);
    const displayName =
      tags.visibleName || this.#getComponentName(nameSource, source);
    if (propsSymbol) {
      if (!commentSource.valueDeclaration) {
        return null;
      }
      const defaultProps = this.#getDefaultProps(
        commentSource,
        this.resolve(commentSource.valueDeclaration).getSourceFile(),
      );
      const props = this.#getPropsInfo(propsSymbol, defaultProps);
      for (const [name, prop] of Object.entries(props)) {
        if (!this.#keepProp(prop)) {
          delete props[name];
        }
      }
      return {
        description,
        displayName,
        filePath: source.fileName,
        props,
        tags,
      };
    }
    return description && displayName
      ? { description, displayName, filePath: source.fileName, props: {}, tags }
      : null;
  }

  /**
   * `export default memo(Foo)` documents `Foo`.
   *
   * @param {Symbol} exp
   * @returns {Symbol}
   */
  #getComponentFromExpression(exp) {
    if (!exp.valueDeclaration) {
      return exp;
    }
    const declaration = this.resolve(exp.valueDeclaration);
    if (
      !isExportAssignment(declaration) ||
      !isCallExpression(declaration.expression)
    ) {
      return exp;
    }
    const type = this.#checker.getTypeOfSymbolAtLocation(exp, declaration);
    const typeSymbol = type.getSymbol() ?? type.getAliasSymbol();
    if (
      typeSymbol?.name !== "MemoExoticComponent" &&
      typeSymbol?.name !== "ForwardRefExoticComponent"
    ) {
      return exp;
    }
    const [argument] = declaration.expression.arguments;
    return (argument && this.#checker.getSymbolAtLocation(argument)) || exp;
  }

  /** @param {Type} type */
  #getStatelessProps(type) {
    for (const signature of type.getCallSignatures()) {
      const params = signature.getParameters();
      const [props] = params;
      if (props && (props.name === "props" || params.length === 1)) {
        return props;
      }
    }
    return undefined;
  }

  /** @param {Type} type */
  #getStatefulProps(type) {
    for (const signature of type.getConstructSignatures()) {
      const props = signature.getReturnType().getProperty("props");
      if (props) {
        return props;
      }
    }
    return undefined;
  }

  /** @param {Symbol} symbol */
  #getCallSignature(symbol) {
    if (!symbol.valueDeclaration) {
      return undefined;
    }
    return this.#checker
      .getTypeOfSymbolAtLocation(symbol, this.resolve(symbol.valueDeclaration))
      .getCallSignatures()[0];
  }

  /**
   * @param {Symbol} exp
   * @param {import("@typescript/native/ast").SourceFile} source
   */
  #getComponentName(exp, source) {
    const displayName =
      getDisplayNameAssignment(source) ||
      (exp.valueDeclaration &&
        getClassDisplayName(this.resolve(exp.valueDeclaration)));
    if (displayName) {
      return displayName;
    }
    return ["default", ...componentTypes].includes(exp.name)
      ? getDefaultExportForFile(source)
      : exp.name;
  }

  /**
   * Prop defaults written as destructuring defaults: in the component's own
   * declaration, and in every function or `forwardRef` call a variable
   * statement of its file holds.
   *
   * @param {Symbol} symbol
   * @param {import("@typescript/native/ast").SourceFile} source
   * @returns {Record<string, string>}
   */
  #getDefaultProps(symbol, source) {
    const named = source.statements.filter(
      (statement) => !!(/** @type {{ name?: unknown }} */ (statement).name),
    );
    const symbols = /** @type {(Symbol | undefined)[]} */ (
      named.length
        ? this.#checker.getSymbolAtLocation(
            named.map(
              (statement) =>
                /** @type {import("@typescript/native/ast").Node} */ (
                  /** @type {{ name: unknown }} */ (statement).name
                ),
            ),
          )
        : []
    );
    const own = named.filter((_, index) => symbols[index]?.id === symbol.id);
    return {
      ...Object.assign(
        {},
        ...own.map((statement) => this.#getDestructuringDefaults(statement)),
      ),
      ...this.#getFileDefaults(source),
    };
  }

  /** @param {import("@typescript/native/ast").SourceFile} source */
  #getFileDefaults(source) {
    let defaults = this.#fileDefaults.get(source.fileName);
    if (!defaults) {
      defaults = Object.assign(
        {},
        ...source.statements
          .filter(
            (statement) =>
              isExpressionStatement(statement) ||
              isVariableStatement(statement),
          )
          .map((statement) => this.#getDestructuringDefaults(statement)),
      );
      this.#fileDefaults.set(
        source.fileName,
        /** @type {Record<string, string>} */ (defaults),
      );
    }
    return /** @type {Record<string, string>} */ (defaults);
  }

  /** @param {import("@typescript/native/ast").Statement} statement */
  #getDestructuringDefaults(statement) {
    const fn = this.#getFunctionStatement(statement);
    const name = fn?.parameters[0]?.name;
    return name && isObjectBindingPattern(name)
      ? this.#getPropMap(name.elements)
      : {};
  }

  /** @param {import("@typescript/native/ast").Statement} statement */
  #getFunctionStatement(statement) {
    if (isFunctionDeclaration(statement)) {
      return statement;
    }
    if (!isVariableStatement(statement)) {
      return undefined;
    }
    let initializer = statement.declarationList.declarations[0]?.initializer;
    if (initializer && isCallExpression(initializer)) {
      if (
        this.#checker.getSymbolAtLocation(initializer.expression)?.name !==
        "forwardRef"
      ) {
        return undefined;
      }
      initializer = initializer.arguments[0];
    }
    return initializer &&
      (isArrowFunction(initializer) || isFunctionExpression(initializer))
      ? initializer
      : undefined;
  }

  /**
   * @param {readonly import("@typescript/native/ast").Node[]} properties
   * @returns {Record<string, string>}
   */
  #getPropMap(properties) {
    /** @type {Record<string, string>} */
    const map = {};
    for (const property of properties) {
      const name =
        /** @type {{ name?: import("@typescript/native/ast").Node }} */ (
          property
        ).name;
      if (isSpreadAssignment(property) || !name) {
        continue;
      }
      const value = this.#getLiteralValue(property);
      const propertyName = getPropertyName(name);
      if (
        (typeof value === "string" || value === null) &&
        propertyName !== null
      ) {
        map[propertyName] = /** @type {string} */ (value);
      }
    }
    return map;
  }

  /**
   * A default value as written, following identifiers to the literal they
   * hold.
   *
   * @param {import("@typescript/native/ast").Node} property
   * @returns {null | string | undefined}
   */
  #getLiteralValue(property) {
    let initializer =
      /** @type {{ initializer?: import("@typescript/native/ast").Expression }} */ (
        property
      ).initializer;
    if (!initializer && isShorthandPropertyAssignment(property)) {
      const decl =
        this.#checker.getShorthandAssignmentValueSymbol(
          property,
        )?.valueDeclaration;
      initializer =
        decl &&
        /** @type {{ initializer?: import("@typescript/native/ast").Expression }} */ (
          this.resolve(decl)
        ).initializer;
    }
    if (!initializer) {
      return undefined;
    }
    switch (initializer.kind) {
      case SyntaxKind.FalseKeyword:
        return "false";
      case SyntaxKind.Identifier: {
        if (
          /** @type {import("@typescript/native/ast").Identifier} */ (
            initializer
          ).text === "undefined"
        ) {
          return "undefined";
        }
        const [handle] =
          this.#checker.getSymbolAtLocation(initializer)?.declarations ?? [];
        if (!handle) {
          return null;
        }
        const declaration = this.resolve(handle);
        return isImportSpecifier(declaration)
          ? this.#getImportedLiteralValue(declaration)
          : this.#getLiteralValue(declaration);
      }
      case SyntaxKind.NullKeyword:
        return "null";
      case SyntaxKind.NumericLiteral:
        return `${/** @type {import("@typescript/native/ast").NumericLiteral} */ (initializer).text}`;
      case SyntaxKind.PrefixUnaryExpression:
        return initializer.getFullText().trim();
      case SyntaxKind.PropertyAccessExpression: {
        const [handle] =
          this.#checker.getSymbolAtLocation(initializer)?.declarations ?? [];
        const declaration = handle && this.resolve(handle);
        if (
          declaration &&
          (isBindingElement(declaration) || isPropertyAssignment(declaration))
        ) {
          return this.#getLiteralValue(declaration);
        }
        return initializer.getText();
      }
      case SyntaxKind.StringLiteral:
        return /** @type {import("@typescript/native/ast").StringLiteral} */ (
          initializer
        ).text.trim();
      case SyntaxKind.TrueKeyword:
        return "true";
      default:
        return initializer.getText();
    }
  }

  /** @param {import("@typescript/native/ast").ImportSpecifier} specifier */
  #getImportedLiteralValue(specifier) {
    const symbol = this.#checker.getSymbolAtLocation(specifier.name);
    if (!symbol) {
      return null;
    }
    const [handle] = this.#checker.getAliasedSymbol(symbol).declarations;
    return handle ? this.#getLiteralValue(this.resolve(handle)) : null;
  }

  /**
   * @param {Symbol} propsSymbol
   * @param {Record<string, string>} defaultProps
   * @returns {Props}
   */
  #getPropsInfo(propsSymbol, defaultProps) {
    if (!propsSymbol.valueDeclaration) {
      return {};
    }
    const location = this.resolve(propsSymbol.valueDeclaration);
    const propsType = this.#checker.getTypeOfSymbolAtLocation(
      propsSymbol,
      location,
    );
    const baseProps = propsType.getApparentProperties();
    const properties = this.#getAllPossibleProperties(propsType, baseProps);

    const types = this.#batch(
      properties.map((prop) =>
        this.#checker.getTypeOfSymbolAtLocation.gen(prop, location),
      ),
    );
    const comments = this.#getFullJsDocComments(properties);
    /** @type {Map<string, Symbol>} */
    const basePropsByName = new Map();
    for (const prop of baseProps) {
      if (!basePropsByName.has(prop.name)) {
        basePropsByName.set(prop.name, prop);
      }
    }

    const items = properties.map((prop, index) => {
      const comment = /** @type {JSDoc} */ (comments[index]);
      const codeDefault = defaultProps[prop.name];
      const declarations = prop.declarations.map((handle) =>
        this.resolve(handle),
      );
      const baseProp = basePropsByName.get(prop.name);
      const required =
        !isOptional(prop) &&
        codeDefault === undefined &&
        declarations.every(
          (decl) =>
            !(/** @type {{ questionToken?: unknown }} */ (decl).questionToken),
        ) &&
        (!baseProp || !isOptional(baseProp));
      return {
        codeDefault,
        comment,
        declarations,
        prop,
        required,
        type: /** @type {Type} */ (types[index]),
      };
    });
    this.#loadDocgenTypes(
      items.filter((item) => !item.comment.tags.type).map((item) => item.type),
    );

    /** @type {Props} */
    const result = {};
    for (const {
      codeDefault,
      comment,
      declarations,
      prop,
      required,
      type,
    } of items) {
      const defaultValue =
        codeDefault !== undefined
          ? { value: codeDefault }
          : comment.tags.default
            ? { value: comment.tags.default }
            : null;
      result[prop.name] = {
        declarations: getDeclarations(declarations),
        defaultValue,
        description: comment.fullComment.replace(/\r\n/g, "\n"),
        name: prop.name,
        parent: getParentType(declarations),
        required,
        type: comment.tags.type
          ? { name: comment.tags.type }
          : this.getDocgenType(type, required),
      };
    }
    return result;
  }

  /**
   * The props of each member of a union or intersection props type, then its
   * own: a union documents props only some members have, and the props
   * object keeps the order the members list them in.
   *
   * @param {Type} type
   * @param {readonly Symbol[]} baseProps
   * @returns {Symbol[]}
   */
  #getAllPossibleProperties(type, baseProps) {
    if (!type.isUnionType() && !type.isIntersectionType()) {
      return [...baseProps];
    }
    const members = type.getTypes();
    let possible = this.#getPropertiesOfTypes(members);
    if (!possible.length) {
      const nested = members.flatMap((member) =>
        member.isUnionType() || member.isIntersectionType()
          ? member.getTypes()
          : [],
      );
      possible = this.#getPropertiesOfTypes(nested);
    }
    return [...possible, ...baseProps];
  }

  /**
   * The first property of each name across `types`, in the order they list
   * them.
   *
   * @param {readonly Type[]} types
   */
  #getPropertiesOfTypes(types) {
    /** @type {Map<string, Symbol>} */
    const props = new Map();
    for (const list of this.#batch(
      types.map((member) => member.getApparentProperties.gen()),
    )) {
      for (const prop of list) {
        if (!props.has(prop.name)) {
          props.set(prop.name, prop);
        }
      }
    }
    return [...props.values()];
  }

  /**
   * Compute the docgen type of each type in as few round trips as possible:
   * one for constraints, one for type strings, then one each for union
   * members and their comments.
   *
   * @param {Type[]} types
   */
  #loadDocgenTypes(types) {
    const pending = [
      ...new Map(
        types
          .filter(
            (type) =>
              !this.#docgenTypes.has(this.#docgenTypeKey(type, true)) ||
              !this.#docgenTypes.has(this.#docgenTypeKey(type, false)),
          )
          .map((type) => [type.id, type]),
      ).values(),
    ];
    if (!pending.length) {
      return;
    }
    // A generic prop is documented by its constraint.
    const effective = this.#batch(
      pending.map((type) => this.#checker.getBaseConstraintOfType.gen(type)),
    ).map(
      (constraint, index) => constraint ?? /** @type {Type} */ (pending[index]),
    );
    const strings = this.#batch(
      effective.map((type) => this.#checker.typeToString.gen(type)),
    );
    const unions = effective.filter((type) => type.isUnionType());
    const memberLists = this.#batch(
      unions.map((type) =>
        /** @type {import("@typescript/native/sync").UnionType} */ (
          type
        ).getTypes.gen(),
      ),
    );
    const members = memberLists.flat();
    const symbols = this.#batch(
      members.map((member) => member.getSymbol.gen()),
    );
    const isLiteral = (/** @type {Type} */ member) =>
      member.isStringLiteralType() || member.isNumberLiteralType();
    const nonLiterals = members.filter((member) => !isLiteral(member));
    const nonLiteralStrings = this.#batch(
      nonLiterals.map((member) => this.#checker.typeToString.gen(member)),
    );
    /** @type {Map<Type, string>} */
    const memberStrings = new Map(
      nonLiterals.map((member, index) => [
        member,
        /** @type {string} */ (nonLiteralStrings[index]),
      ]),
    );
    const memberComments = this.#getFullJsDocComments(
      /** @type {Symbol[]} */ (symbols.filter(Boolean)),
    );
    /** @type {Map<number, { value: string }[]>} */
    const unionValues = new Map();
    let offset = 0;
    let commentIndex = 0;
    unions.forEach((union, unionIndex) => {
      const list = /** @type {readonly Type[]} */ (memberLists[unionIndex]);
      unionValues.set(
        union.id,
        list.map((member, index) => {
          const symbol = symbols[offset + index];
          const value = member.isStringLiteralType()
            ? `"${member.value}"`
            : member.isNumberLiteralType()
              ? `${member.value}`
              : /** @type {string} */ (memberStrings.get(member));
          return symbol
            ? {
                value,
                .../** @type {JSDoc} */ (memberComments[commentIndex++]),
              }
            : { value };
        }),
      );
      offset += list.length;
    });

    pending.forEach((type, index) => {
      const target = /** @type {Type} */ (effective[index]);
      const typeString = /** @type {string} */ (strings[index]);
      for (const required of [true, false]) {
        const removeUndefined =
          !!this.#options.shouldRemoveUndefinedFromOptional && !required;
        const raw = removeUndefined
          ? typeString.replace(" | undefined", "")
          : typeString;
        const values = unionValues.get(target.id);
        this.#docgenTypes.set(
          this.#docgenTypeKey(type, required),
          values
            ? {
                name: "enum",
                raw,
                value: removeUndefined
                  ? values.filter((option) => option.value != "undefined")
                  : values,
              }
            : { name: removeUndefined ? raw.replace(" | undefined", "") : raw },
        );
      }
    });
  }

  /**
   * @param {Type} type
   * @param {boolean} required
   */
  #docgenTypeKey(type, required) {
    return `${type.id}:${required}`;
  }

  /** @param {PropItem} prop */
  #keepProp(prop) {
    if (
      prop.name === "children" &&
      prop.description.length === 0 &&
      this.#options.skipChildrenPropWithoutDoc !== false
    ) {
      return false;
    }
    return this.#options.propFilter ? this.#options.propFilter(prop) : true;
  }

  /**
   * The declaration a handle points to, parsed once per file.
   *
   * @template {import("@typescript/native/ast").Node} T
   * @param {NodeHandle<T>} handle
   * @returns {T}
   */
  resolve(handle) {
    const key = `${handle.sourceFileId}:${handle.index}`;
    let node = this.#resolved.get(key);
    if (!node) {
      node = handle.resolve();
      if (!node) {
        throw new Error(`Cannot resolve the declaration at ${handle.path}`);
      }
      this.#resolved.set(key, node);
    }
    return /** @type {T} */ (node);
  }
}

/**
 * Open a TypeScript 7 program over `rootFiles`. The compiler runs in a child
 * process: call `close()` when done, or the Node process stays alive.
 *
 * @param {string[]} rootFiles
 * @param {{ compilerOptions?: Record<string, unknown>; tsconfig?: string }} config
 */
export function createProgram(rootFiles, { compilerOptions, tsconfig }) {
  const api = new API({ cwd: process.cwd() });
  let options = compilerOptions ?? {};
  if (tsconfig) {
    const parsed = api.parseConfigFile(path.resolve(tsconfig));
    const [error] = parsed.errors;
    if (error) {
      api.close();
      throw new Error(`Cannot load ${tsconfig}: ${JSON.stringify(error)}`);
    }
    options = { ...parsed.options, ...options };
  }
  const program = api.createProgram(rootFiles, options);
  return {
    api,
    checker: program.getProject().checker,
    close: () => api.close(),
    program,
  };
}

/**
 * Document the React components exported from `filePaths`, reading their
 * props through the TypeScript 7 API.
 *
 * @param {string[]} filePaths
 * @param {{ compilerOptions?: Record<string, unknown>; tsconfig?: string }} config
 * @param {ParserOptions} [options]
 * @returns {ComponentDoc[]}
 */
export function parse(filePaths, config, options) {
  const context = createProgram(filePaths, config);
  try {
    return new Parser(context, options).parse(filePaths);
  } finally {
    context.close();
  }
}

/** @param {Symbol} symbol */
const isOptional = (symbol) => (symbol.flags & SymbolFlags.Optional) !== 0;

/**
 * The component name for a default export: its file name, or its folder's
 * for an index file.
 *
 * @param {{ fileName: string }} source
 */
export function getDefaultExportForFile(source) {
  const name = path.basename(source.fileName, path.extname(source.fileName));
  const filename =
    name === "index" ? path.basename(path.dirname(source.fileName)) : name;
  const identifier = filename
    .replace(/^[^A-Z]*/gi, "")
    .replace(/[^A-Z0-9]*/gi, "");
  return identifier.length ? identifier : "DefaultName";
}

/** @param {import("@typescript/native/ast").Node} declaration */
function getClassDisplayName(declaration) {
  if (!isClassDeclaration(declaration)) {
    return "";
  }
  for (const member of declaration.members) {
    if (
      isPropertyDeclaration(member) &&
      isIdentifier(member.name) &&
      member.name.text === "displayName"
    ) {
      return (
        /** @type {{ text?: string } | undefined} */ (member.initializer)
          ?.text || ""
      );
    }
  }
  return "";
}

/**
 * The first string assigned to a `.displayName` in the file.
 *
 * @param {import("@typescript/native/ast").SourceFile} source
 */
function getDisplayNameAssignment(source) {
  for (const statement of source.statements) {
    if (!isExpressionStatement(statement)) {
      continue;
    }
    const expression =
      /** @type {{ left?: { name?: { text?: string } }; right?: import("@typescript/native/ast").Node }} */ (
        statement.expression
      );
    if (
      expression.left?.name?.text === "displayName" &&
      expression.right &&
      isStringLiteral(expression.right)
    ) {
      return expression.right.text;
    }
  }
  return "";
}

/** @param {import("@typescript/native/ast").Node} name */
function getPropertyName(name) {
  switch (name.kind) {
    case SyntaxKind.ComputedPropertyName:
      return name.getText();
    case SyntaxKind.Identifier:
    case SyntaxKind.NumericLiteral:
    case SyntaxKind.StringLiteral:
      return /** @type {{ text: string }} */ (/** @type {unknown} */ (name))
        .text;
    default:
      return null;
  }
}

/** @param {import("@typescript/native/ast").Node} node */
const isTypeLiteral = (node) =>
  node.kind === SyntaxKind.TypeLiteral ||
  node.kind === SyntaxKind.ObjectLiteralExpression;

/** @param {import("@typescript/native/ast").Node} node */
const isInterfaceOrTypeAliasDeclaration = (node) =>
  node.kind === SyntaxKind.InterfaceDeclaration ||
  node.kind === SyntaxKind.TypeAliasDeclaration;

/**
 * @param {import("@typescript/native/ast").Node} node
 * @returns {string}
 */
const nameOf = (node) =>
  /** @type {{ name: { text: string } }} */ (/** @type {unknown} */ (node)).name
    .text;

/**
 * The type literals, interfaces and type aliases that declare a prop.
 *
 * @param {import("@typescript/native/ast").Node[]} declarations
 */
function getDeclarations(declarations) {
  if (declarations.length === 0) {
    return undefined;
  }
  return declarations.flatMap(({ parent }) =>
    isTypeLiteral(parent) || isInterfaceOrTypeAliasDeclaration(parent)
      ? [
          {
            fileName: trimFileName(parent.getSourceFile().fileName),
            name: /** @type {{ name?: unknown }} */ (parent).name
              ? nameOf(parent)
              : "TypeLiteral",
          },
        ]
      : [],
  );
}

/**
 * The interface or type alias that declares a prop.
 *
 * @param {import("@typescript/native/ast").Node[]} declarations
 */
function getParentType(declarations) {
  const parent = declarations[0]?.parent;
  if (!parent || !isInterfaceOrTypeAliasDeclaration(parent)) {
    return undefined;
  }
  return {
    fileName: trimFileName(parent.getSourceFile().fileName),
    name: nameOf(parent),
  };
}

/** @type {Map<string, string>} */
const trimmedFileNames = new Map();

/**
 * A file name relative to the parent of the closest ancestor of the working
 * directory that contains it: `react/src/box/Box.tsx` from `packages/react`.
 *
 * @param {string} fileName
 */
function trimFileName(fileName) {
  const cwd = process.cwd();
  const key = `${fileName}\0${cwd}`;
  let trimmed = trimmedFileNames.get(key);
  if (trimmed === undefined) {
    trimmed = fileName;
    const normalized = path.normalize(fileName);
    const { root } = path.parse(cwd);
    for (let parent = cwd; parent !== root; parent = path.dirname(parent)) {
      if (normalized.startsWith(parent)) {
        trimmed = path.relative(path.dirname(parent), normalized);
        break;
      }
    }
    trimmedFileNames.set(key, trimmed);
  }
  return trimmed;
}
