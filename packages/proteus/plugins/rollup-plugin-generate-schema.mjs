import { getDocs } from "@optiaxiom/shared";
import fs from "fs";
import { format } from "oxfmt";
import path from "path";
import { fileURLToPath } from "url";

/**
 * @typedef {import('@optiaxiom/shared').ComponentDoc} ComponentDoc
 * @typedef {import('@optiaxiom/shared').Prop} Prop
 */

/**
 * @typedef {import('json-schema').JSONSchema7} JSONSchema7
 * @typedef {import('json-schema').JSONSchema7Definition} JSONSchema7Definition
 */

/**
 * @typedef {Object} ComponentConfig
 * @property {string[]} allowedProps - List of allowed prop names
 * @property {object} [example] - Example instance for tooling (e.g., designer insert templates)
 * @property {string} [extends] - Base Axiom component this extends (e.g., "Button", "Box")
 * @property {string[]} [requiredProps] - List of props that should be marked as required
 */

/**
 * @type {Record<string, ComponentConfig>}
 */
const PROTEUS_COMPONENT_CONFIG = {
  Action: {
    allowedProps: [
      "appearance",
      "aria-label",
      "children",
      "disabled",
      "icon",
      "onClick",
      "type",
    ],
    example: { appearance: "primary", children: "Action" },
    extends: "Button",
  },
  Alert: {
    allowedProps: ["children", "intent"],
    example: { children: "This is an alert", intent: "information" },
  },
  Avatar: {
    allowedProps: [
      "children",
      "colorScheme",
      "fallback",
      "name",
      "size",
      "src",
    ],
  },
  AvatarGroup: {
    allowedProps: ["children", "size"],
  },
  Badge: {
    allowedProps: ["children", "intent"],
    example: { children: "Badge", intent: "success" },
  },
  Bridge: {
    allowedProps: ["fallback", "height", "resource"],
    example: { height: 400, resource: "ui://sample-widget" },
    extends: "Fragment",
    requiredProps: ["resource"],
  },
  Button: {
    allowedProps: [
      "appearance",
      "aria-label",
      "children",
      "disabled",
      "icon",
      "onClick",
      "type",
    ],
    example: { appearance: "primary", children: "Action" },
  },
  Card: {
    allowedProps: ["children"],
    example: {
      children: [
        {
          $type: "CardHeader",
          children: "Card title",
          description: "Card description",
        },
      ],
    },
  },
  CardHeader: {
    allowedProps: [
      "addonAfter",
      "addonBefore",
      "children",
      "description",
      "lineClamp",
    ],
    example: { children: "Header", description: "Subtitle" },
  },
  CardLink: {
    allowedProps: ["children", "href", "onClick"],
    example: { children: "Link text", href: "https://example.com" },
    extends: "Link",
  },
  Chart: {
    allowedProps: ["data", "layout", "series", "type", "xAxisKey"],
    example: {
      data: [
        { name: "Jan", revenue: 4000 },
        { name: "Feb", revenue: 3000 },
      ],
      series: [{ dataKey: "revenue", name: "Revenue" }],
      type: "bar",
      xAxisKey: "name",
    },
    extends: "Fragment",
  },
  Checkbox: {
    allowedProps: ["children", "description", "name", "required"],
    example: { children: "I agree", name: "field_name" },
  },
  Concat: {
    allowedProps: ["children"],
    extends: "Fragment",
  },
  DataTable: {
    allowedProps: ["columns", "data", "rowSelection"],
    example: {
      columns: [{ accessorKey: "name", header: "Name" }],
      data: [{ name: "Alice" }],
    },
    extends: "Fragment",
  },
  DataTableRow: {
    allowedProps: ["path"],
    example: { path: "status" },
    extends: "Fragment",
  },
  DateInput: {
    allowedProps: [
      "name",
      "placeholder",
      "required",
      "type",
      "validationMessage",
    ],
    example: { name: "date_field", type: "date" },
  },
  Disclosure: {
    allowedProps: ["children", "defaultOpen"],
    example: {
      children: [
        { $type: "DisclosureTrigger", children: "Show details" },
        { $type: "DisclosureContent", children: "Hidden content" },
      ],
    },
  },
  DisclosureContent: {
    allowedProps: ["children"],
  },
  DisclosureTrigger: {
    allowedProps: ["children", "chevronPosition"],
  },
  Federated: {
    allowedProps: ["entry", "exposeKey", "fallback"],
    example: { entry: "https://widgets.example.com/remoteEntry.js" },
    extends: "Fragment",
    requiredProps: ["entry"],
  },
  Field: {
    allowedProps: ["children", "description", "info", "label", "required"],
    example: {
      children: { $type: "Input", name: "field_name" },
      label: "Field Label",
    },
  },
  FileIcon: {
    allowedProps: ["mimeType"],
    example: { mimeType: "application/pdf" },
    extends: "Box",
  },
  FileUpload: {
    allowedProps: ["accept", "maxFiles", "minFiles", "name"],
    example: { name: "value" },
    extends: "Fragment",
  },
  Group: {
    allowedProps: ["alignItems", "children", "flexDirection"],
    example: { children: [], flexDirection: "column", gap: "16" },
  },
  Heading: {
    allowedProps: ["children", "level"],
    example: { children: "New heading", level: "2" },
  },
  Icon: {
    allowedProps: ["name"],
    example: { name: "Calendar" },
    extends: "Box",
    requiredProps: ["name"],
  },
  Image: {
    allowedProps: ["alt", "src"],
    example: { alt: "Placeholder", src: "https://placehold.co/600x400" },
    extends: "Box",
  },
  ImageCarousel: {
    allowedProps: ["images", "title"],
    example: {
      images: [
        { alt: "Image 1", src: "https://placehold.co/600x400" },
        { alt: "Image 2", src: "https://placehold.co/600x400" },
      ],
    },
    extends: "Fragment",
    requiredProps: ["images"],
  },
  Input: {
    allowedProps: [
      "addonAfter",
      "addonBefore",
      "appearance",
      "autoFocus",
      "inputMode",
      "name",
      "pattern",
      "placeholder",
      "required",
      "type",
      "validationMessage",
    ],
    example: { name: "field_name", placeholder: "Enter value" },
  },
  Length: {
    allowedProps: ["path"],
    example: { path: "/items" },
    extends: "Fragment",
    requiredProps: ["path"],
  },
  Link: {
    allowedProps: ["children", "href"],
    example: { children: "Link text", href: "https://example.com" },
  },
  Map: {
    allowedProps: ["path", "children", "flat", "separator"],
    example: {
      children: { $type: "Text", children: "Item" },
      path: "/items",
    },
    extends: "Fragment",
    requiredProps: ["path"],
  },
  MapIndex: {
    allowedProps: [],
    example: {},
    extends: "Fragment",
  },
  Markdown: {
    allowedProps: ["children"],
    example: {
      children: "## Summary\n\nRevenue grew **12%** this quarter.",
    },
    extends: "Box",
  },
  PillMenu: {
    allowedProps: ["inputName", "name", "onInputValueChange", "options"],
    example: {
      name: "selected_items",
      options: [
        { label: "Option 1", value: "option1" },
        { label: "Option 2", value: "option2" },
      ],
    },
    extends: "Fragment",
  },
  Question: {
    allowedProps: ["interaction", "questions"],
    extends: "Fragment",
    requiredProps: ["questions"],
  },
  Range: {
    allowedProps: ["marks", "max", "min", "step"],
    example: { max: 100, min: 0, step: 1 },
  },
  RichTextEditor: {
    allowedProps: ["name", "placeholder", "readOnly"],
    example: { name: "field_name", placeholder: "Write here..." },
  },
  Select: {
    allowedProps: ["children", "name", "required", "options"],
    example: {
      children: [
        { $type: "SelectTrigger", w: "full" },
        { $type: "SelectContent" },
      ],
      name: "select_field",
      options: [
        { label: "Option 1", value: "option1" },
        { label: "Option 2", value: "option2" },
      ],
    },
  },
  SelectContent: {
    allowedProps: [],
  },
  SelectTrigger: {
    allowedProps: ["children"],
  },
  Separator: {
    allowedProps: [],
  },
  Show: {
    allowedProps: ["when", "children", "else"],
    example: {
      children: { $type: "Text", children: "Shown conditionally" },
      when: { "!!": { $type: "Value", path: "/field_name" } },
    },
    extends: "Fragment",
  },
  Switch: {
    allowedProps: ["children", "description", "name", "required"],
    example: { name: "field_name" },
  },
  Text: {
    allowedProps: ["children", "lineClamp", "truncate"],
    example: { children: "New text" },
  },
  Textarea: {
    allowedProps: [
      "maxRows",
      "name",
      "placeholder",
      "resize",
      "required",
      "rows",
      "validationMessage",
    ],
    example: { name: "field_name", placeholder: "Enter text" },
  },
  Time: {
    allowedProps: ["date", "showDate", "showTime"],
    example: { date: "2025-01-22T14:30:00Z" },
  },
  Value: {
    allowedProps: ["formatter", "path"],
    example: { path: "/field_name" },
    extends: "Fragment",
    requiredProps: ["path"],
  },
};

/** @returns {import('rollup').Plugin} */
export function generateSpecPlugin() {
  const schemaDir = path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    "../src/schema/",
  );

  return {
    name: "proteus:generate-spec",

    async load(id) {
      if (!id.startsWith(schemaDir)) {
        return null;
      }

      // Generate the public schema (no additionalProperties)
      // or generate the runtime schema (with additionalProperties) and write to file
      const schema = generateSpec(path.basename(id) === "runtime-schema.json");
      const code = (
        await format(id, JSON.stringify(schema), { printWidth: 80 })
      ).code;
      fs.writeFileSync(id, code);

      return code;
    },
  };
}

/**
 * Main function to generate the complete Adaptive Proteus document spec
 * @param {boolean} [additionalProperties=false] - Whether to allow additional properties in the schema
 * @returns {JSONSchema7} Complete JSON Schema for Proteus documents
 */
function generateSpec(additionalProperties = false) {
  const docs = getDocs();

  // Extract all sprinkle props once to create a shared definition
  const sprinkleProps = new Map();
  for (const doc of docs) {
    for (const prop of doc.props) {
      if (prop.sprinkle && !sprinkleProps.has(prop.name)) {
        sprinkleProps.set(prop.name, parsePropTypeToJsonSchema(prop));
      }
    }
  }

  const PROP_TYPE_OVERRIDES = getPropTypeOverrides(additionalProperties);

  return {
    $schema: "http://json-schema.org/draft-07/schema#",
    definitions: Object.entries(PROTEUS_COMPONENT_CONFIG).reduce(
      (
        /** @type {Record<string, JSONSchema7Definition>} */ definitions,
        [
          componentName,
          {
            allowedProps,
            example,
            extends: extendsComponent,
            requiredProps = [],
          },
        ],
      ) => {
        // For components that extend another component, find the base component docs
        const baseComponentName = extendsComponent || componentName;
        const doc =
          baseComponentName === "Fragment"
            ? { props: [] }
            : docs.find(
                (doc) =>
                  doc.displayName === `@optiaxiom/react/${baseComponentName}`,
              );
        if (!doc) {
          throw new Error(
            `Could not find documentation for component "${baseComponentName}"${extendsComponent ? ` (extended by "${componentName}")` : ""}`,
          );
        }

        /** @type {Record<string, JSONSchema7Definition>} */
        const properties = {
          $type: {
            const: componentName,
          },
        };
        const required = ["$type"];

        for (const prop of doc.props) {
          if (!(allowedProps.includes(prop.name) || prop.sprinkle)) {
            continue;
          }

          if (prop.sprinkle) {
            // Reference the shared sprinkle prop definition
            properties[prop.name] = {
              $ref: `#/definitions/SprinkleProp_${prop.name}`,
            };
          } else {
            properties[prop.name] = parsePropTypeToJsonSchema(prop);
          }
          if (prop.required) {
            required.push(prop.name);
          }
        }

        if (componentName in PROP_TYPE_OVERRIDES) {
          for (const [propName, propSchema] of Object.entries(
            PROP_TYPE_OVERRIDES[componentName],
          )) {
            if (allowedProps.includes(propName)) {
              properties[propName] = propSchema;
            }
          }
        }

        // Mark props as required if specified in config
        if (requiredProps) {
          for (const propName of requiredProps) {
            if (!required.includes(propName)) {
              required.push(propName);
            }
          }
        }

        for (const prop of allowedProps) {
          if (!(prop in properties)) {
            throw new Error(
              `Could not find prop "${prop}" for component "${componentName}"`,
            );
          }
        }

        const proteusComponentRef = {
          $ref: `#/definitions/Proteus${componentName}`,
        };

        definitions[`Proteus${componentName}`] = {
          ...(additionalProperties ? {} : { additionalProperties: false }),
          ...(example
            ? { examples: [{ $type: componentName, ...example }] }
            : {}),
          properties,
          required,
          type: "object",
        };

        const proteusElement = definitions["ProteusElement"];
        if (
          proteusElement &&
          typeof proteusElement === "object" &&
          Array.isArray(proteusElement.anyOf)
        ) {
          proteusElement.anyOf.push(proteusComponentRef);
        }

        return definitions;
      },
      {
        // Add shared sprinkle prop definitions
        ...Object.fromEntries(
          Array.from(sprinkleProps.entries()).map(([name, schema]) => [
            `SprinkleProp_${name}`,
            schema,
          ]),
        ),
        ProteusCondition: (() => {
          const comparisonValueTypes = [
            { type: "string" },
            { type: "number" },
            { type: "boolean" },
            { type: "null" },
            { $ref: "#/definitions/ProteusDataTableRow" },
            { $ref: "#/definitions/ProteusLength" },
            { $ref: "#/definitions/ProteusMapIndex" },
            { $ref: "#/definitions/ProteusValue" },
          ];
          const binaryOp = (op, description) => ({
            ...(additionalProperties ? {} : { additionalProperties: false }),
            properties: {
              [op]: {
                description,
                items: { anyOf: comparisonValueTypes },
                maxFiles: 2,
                minFiles: 2,
                type: "array",
              },
            },
            required: [op],
            type: "object",
          });
          const unaryOp = (op, description) => ({
            ...(additionalProperties ? {} : { additionalProperties: false }),
            properties: {
              [op]: {
                anyOf: comparisonValueTypes,
                description,
              },
            },
            required: [op],
            type: "object",
          });
          return {
            anyOf: [
              binaryOp("!=", "Inequality comparison"),
              binaryOp("<", "Less than comparison"),
              binaryOp("<=", "Less than or equal comparison"),
              binaryOp("==", "Equality comparison"),
              binaryOp(">", "Greater than comparison"),
              binaryOp(">=", "Greater than or equal comparison"),
              unaryOp(
                "!!",
                "Truthy check - returns true if value is truthy (not null, undefined, false, 0, or empty string)",
              ),
              unaryOp(
                "!",
                "Falsy check - returns true if value is falsy (null, undefined, false, 0, or empty string)",
              ),
              {
                ...(additionalProperties
                  ? {}
                  : { additionalProperties: false }),
                properties: {
                  and: {
                    description:
                      "Logical AND - returns true if all conditions are true",
                    items: {
                      $ref: "#/definitions/ProteusCondition",
                    },
                    minFiles: 1,
                    type: "array",
                  },
                },
                required: ["and"],
                type: "object",
              },
              {
                ...(additionalProperties
                  ? {}
                  : { additionalProperties: false }),
                properties: {
                  or: {
                    description:
                      "Logical OR - returns true if any condition is true",
                    items: {
                      anyOf: [{ $ref: "#/definitions/ProteusCondition" }],
                    },
                    minFiles: 1,
                    type: "array",
                  },
                },
                required: ["or"],
                type: "object",
              },
            ],
            description:
              "Condition for Show component. Can be a comparison operator, logical AND, or logical OR. Supports nesting.",
          };
        })(),
        ProteusDocument: {
          ...(additionalProperties ? {} : { additionalProperties: false }),
          examples: [
            {
              $type: "Document",
              appName: "Opal",
              body: [],
              title: "New Document",
            },
            {
              $type: "Document",
              actions: [
                {
                  $type: "Action",
                  appearance: "primary",
                  children: "Submit",
                  onClick: { interaction: "submit_feedback" },
                },
              ],
              appName: "Opal",
              body: [
                {
                  $type: "Group",
                  children: [
                    {
                      $type: "Field",
                      children: {
                        $type: "Input",
                        name: "name",
                        placeholder: "Enter your name",
                      },
                      label: "Your Name",
                    },
                    {
                      $type: "Field",
                      children: {
                        $type: "Textarea",
                        name: "feedback",
                        placeholder: "What's on your mind?",
                        rows: 4,
                      },
                      label: "Feedback",
                    },
                  ],
                  flexDirection: "column",
                  gap: "16",
                },
              ],
              subtitle: "We'd love to hear from you",
              title: "Submit Feedback",
            },
            {
              $type: "Document",
              actions: [
                {
                  $type: "Action",
                  appearance: "primary",
                  children: "Create Test Plan",
                  onClick: { interaction: "create_test_plan" },
                },
              ],
              appName: "Opal",
              body: [
                {
                  $type: "Group",
                  children: [
                    {
                      $type: "Heading",
                      children: "1. Configure your test",
                      fontSize: "md",
                      fontWeight: "600",
                      level: "2",
                    },
                    {
                      $type: "Field",
                      children: {
                        $type: "Select",
                        children: [
                          { $type: "SelectTrigger", w: "full" },
                          { $type: "SelectContent" },
                        ],
                        name: "target_by",
                        options: [
                          { label: "URL", value: "url" },
                          { label: "CSS Selector", value: "selector" },
                        ],
                      },
                      label: "Target by",
                    },
                    {
                      $type: "Show",
                      children: {
                        $type: "Field",
                        children: {
                          $type: "Input",
                          name: "url",
                          placeholder: "https://example.com",
                        },
                        label: "URL",
                      },
                      when: {
                        "==": [{ $type: "Value", path: "/target_by" }, "url"],
                      },
                    },
                    {
                      $type: "Show",
                      children: {
                        $type: "Field",
                        children: {
                          $type: "Input",
                          name: "selector",
                          placeholder: "#main-content",
                        },
                        label: "CSS Selector",
                      },
                      when: {
                        "==": [
                          { $type: "Value", path: "/target_by" },
                          "selector",
                        ],
                      },
                    },
                  ],
                  flexDirection: "column",
                  gap: "16",
                },
              ],
              title: "Create Test Plan",
            },
            {
              $type: "Document",
              actions: [
                {
                  $type: "Action",
                  appearance: "primary",
                  children: "Greet",
                  onClick: {
                    params: { name: { $type: "Value", path: "/name" } },
                    script: "main:greet",
                  },
                },
              ],
              appName: "Opal",
              body: [
                {
                  $type: "Field",
                  children: { $type: "Input", name: "name" },
                  label: "Your name",
                },
              ],
              scripts: {
                main: "register('greet', (ctx) => ctx.emit({ message: `Hello, ${ctx.params.name}!` }))",
              },
              title: "Scripted Greeting",
            },
          ],
          properties: {
            $type: { const: "Document" },
            actions: {
              $ref: "#/definitions/ProteusNode",
              description: "Actions available for this document",
            },
            appearance: {
              anyOf: [
                { const: "default" },
                { const: "inline" },
                { $ref: "#/definitions/ProteusExpression" },
              ],
              description:
                "Visual treatment of the document shell. 'default' renders the document as a card with background, border, and padding. 'inline' strips the surrounding chrome so the document blends into its host container.",
            },
            appIcon: {
              description:
                "URL or data URI for the application icon (e.g., 'https://example.com/icon.png' or 'data:image/svg+xml,...'). Rendered as an <img> element.",
              type: "string",
            },
            appName: {
              description: "The official name of the application",
              type: "string",
            },
            blocking: {
              description:
                "If true, hides chat prompt and forces user interaction with document. User can press ESC or close to abandon.",
              type: "boolean",
            },
            body: {
              $ref: "#/definitions/ProteusNode",
              description: "The main content of the document.",
            },
            compact: {
              description:
                "If true, constrains the body to a max height and makes it scrollable when content overflows.",
              type: "boolean",
            },
            data: {
              additionalProperties: {},
              description:
                "Initial data for the document. Not used by the renderer directly — intended for the outer component managing state to use as the starting data.",
              type: "object",
            },
            meta: {
              description:
                "Additional metadata not directly consumed by Proteus. Use this to pass along any extra data.",
            },
            scripts: {
              additionalProperties: { type: "string" },
              description:
                "Map of module name to JavaScript source. Each module runs in a sandboxed Web Worker and registers named handlers via `register(name, fn)`. Trigger a handler from any event source with `{ script: 'module:handler', params }`; handlers receive a single `ctx` ({ emit, getValue, params }) and can only affect the document by emitting the existing Proteus events through `ctx.emit`.",
              type: "object",
            },
            subtitle: {
              $ref: "#/definitions/ProteusNode",
              description:
                "A brief description or tagline that provides additional context about the Proteus document's purpose.",
            },
            title: {
              $ref: "#/definitions/ProteusNode",
              description:
                "A concise heading that encapsulates the essence of the Proteus document's content or intended action.",
            },
            titleIcon: {
              description:
                "URL or data URI for an icon displayed alongside the title in a block-style header.",
              type: "string",
            },
          },
          required: ["$type", "body"],
          type: "object",
        },
        ProteusElement: {
          anyOf: [],
          description:
            "A single Proteus UI component element identified by its $type discriminator",
        },
        ProteusEventHandler: {
          anyOf: [
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description: "Server-side interaction call",
              properties: {
                interaction: {
                  description: "Name of registered interaction to call",
                  type: "string",
                },
                mode: {
                  description:
                    "Who owns the state after the call. `update` (default) tells the host to persist the response as the document's new state and handle the bookkeeping. `read` tells the host the interaction only reads — the guest decides itself when, or whether, to write state back (concurrent calls, ephemeral data).",
                  enum: ["read", "update"],
                  type: "string",
                },
                params: {
                  additionalProperties: {},
                  description:
                    "Parameters to pass to the interaction handler. Values can be ProteusExpressions that resolve at call time.",
                  type: "object",
                },
              },
              required: ["interaction"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Scripted action - runs a named handler from the document's `scripts` map in a sandboxed Web Worker. The handler can emit the other Proteus events via `ctx.emit`.",
              properties: {
                params: {
                  additionalProperties: {},
                  description:
                    "Parameters passed to the handler as `ctx.params`. Values can be ProteusExpressions that resolve at call time.",
                  type: "object",
                },
                script: {
                  description:
                    "Handler to run, addressed as `module:handler` (the module key comes from the document's `scripts` map).",
                  type: "string",
                },
              },
              required: ["script"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description: "Client-side message action",
              properties: {
                message: {
                  anyOf: [
                    { $ref: "#/definitions/ProteusExpression" },
                    { type: "string" },
                    { $ref: "#/definitions/ProteusStructuredMessage" },
                  ],
                  description:
                    "Message to send to LLM via sendNewMessage(). Can be a string, a Value reference, a Map expression, or a structured payload with parts and files.",
                },
              },
              required: ["message"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Client-side component action - for downloading a URL",
              properties: {
                action: {
                  const: "download",
                  description: "The action type",
                  type: "string",
                },
                url: {
                  anyOf: [
                    { $ref: "#/definitions/ProteusExpression" },
                    { type: "string" },
                  ],
                  description:
                    "URL to download, or a Map expression resolving to multiple URLs",
                },
              },
              required: ["action", "url"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Client-side component action - for opening a link in a new tab",
              properties: {
                action: {
                  const: "openLink",
                  description: "The action type",
                  type: "string",
                },
                url: {
                  anyOf: [
                    { $ref: "#/definitions/ProteusExpression" },
                    { type: "string" },
                  ],
                  description: "URL to open in a new tab",
                },
              },
              required: ["action", "url"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Client-side component action - for opening a file in the host's editor",
              properties: {
                action: {
                  const: "editFile",
                  description: "The action type",
                  type: "string",
                },
                file: {
                  anyOf: [
                    { $ref: "#/definitions/ProteusExpression" },
                    { type: "object" },
                    { type: "string" },
                  ],
                  description: "The file object to edit",
                },
              },
              required: ["action", "file"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Client-side component action - for previewing a file inline",
              properties: {
                action: {
                  const: "preview",
                  description: "The action type",
                  type: "string",
                },
                file: {
                  anyOf: [
                    { $ref: "#/definitions/ProteusExpression" },
                    { type: "object" },
                    { type: "string" },
                  ],
                  description: "The file object to preview",
                },
              },
              required: ["action", "file"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Client-side component action - asks the host to close the modal opened by `requestModal` that renders this document. Hosts without a modal ignore it.",
              properties: {
                action: {
                  const: "closeModal",
                  description: "The action type",
                  type: "string",
                },
              },
              required: ["action"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Client-side component action - opens a canvas-style modal on the host that renders a named UI resource of the same tool provider. The host derives the fetch URL from the current card's resource URL; `params` is the render data context passed to the resource template (not forwarded to the provider).",
              properties: {
                action: {
                  const: "requestModal",
                  description: "The action type",
                  type: "string",
                },
                params: {
                  additionalProperties: {},
                  description:
                    "Render data context passed to the resource template (opaque to the provider).",
                  type: "object",
                },
                resource: {
                  description:
                    "Bare `ui://...` URI of a named resource of the same tool provider.",
                  type: "string",
                },
              },
              required: ["action", "resource"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Runtime data operation - appends `value` to the array at `path` in form data. Path resolves like `Value` (absolute `/x`, relative to current parentPath, or `''` for parentPath itself).",
              properties: {
                action: {
                  const: "pushValue",
                  description: "The action type",
                  type: "string",
                },
                path: {
                  description: "JSON pointer path to the array to push onto",
                  type: "string",
                },
                value: {
                  description: "The value to append; primitives or objects",
                },
              },
              required: ["action", "path"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Runtime data operation - removes the array element at `path` in form data. `path` must resolve to an array index (e.g. `/urls/2`, or `''` inside a `Map` row).",
              properties: {
                action: {
                  const: "removeValue",
                  description: "The action type",
                  type: "string",
                },
                path: {
                  description:
                    "JSON pointer path to the array element to remove",
                  type: "string",
                },
              },
              required: ["action", "path"],
              type: "object",
            },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Runtime data operation - writes `value` at `path` in form data, replacing any existing value (e.g. `/tags/2`). Path resolves like `Value` (absolute `/x`, relative to current parentPath, or `''` for parentPath itself).",
              properties: {
                action: {
                  const: "setValue",
                  description: "The action type",
                  type: "string",
                },
                path: {
                  description: "JSON pointer path to write to",
                  type: "string",
                },
                value: {
                  description: "The value to write; primitives or objects",
                },
              },
              required: ["action", "path"],
              type: "object",
            },
          ],
          description:
            "Handler for user interactions - a server-side interaction call, client-side message, or client-side component action",
        },
        ProteusExpression: {
          anyOf: [
            { $ref: "#/definitions/ProteusDataTableRow" },
            { $ref: "#/definitions/ProteusLength" },
            { $ref: "#/definitions/ProteusMap" },
            { $ref: "#/definitions/ProteusMapIndex" },
            { $ref: "#/definitions/ProteusShow" },
            { $ref: "#/definitions/ProteusValue" },
          ],
          description:
            "A dynamic Proteus expression that resolves to a value at render time.",
        },
        ProteusNode: {
          anyOf: [
            {
              items: {
                anyOf: [
                  { type: "string" },
                  { type: "number" },
                  { type: "boolean" },
                  { type: "null" },
                  { $ref: "#/definitions/ProteusElement" },
                ],
              },
              type: "array",
            },
            { type: "string" },
            { type: "number" },
            { type: "boolean" },
            { type: "null" },
            { $ref: "#/definitions/ProteusElement" },
          ],
          description:
            "A Proteus node can be a string, number, boolean, null, a single element, or an array of these types (similar to ReactNode)",
        },
        ProteusStructuredMessage: {
          ...(additionalProperties ? {} : { additionalProperties: false }),
          description:
            "Structured message payload that lets file metadata travel as a typed list alongside the text parts, instead of being joined into the text.",
          properties: {
            files: {
              anyOf: [
                {
                  items: {
                    properties: {
                      link: { type: "string" },
                      name: { type: "string" },
                    },
                    required: ["name", "link"],
                    type: "object",
                  },
                  type: "array",
                },
                { $ref: "#/definitions/ProteusExpression" },
              ],
              description:
                "List of uploaded file metadata objects (typically the host's onUpload return value). Hosts may attach additional fields beyond `name` and `link`.",
            },
            parts: {
              items: {
                ...(additionalProperties
                  ? {}
                  : { additionalProperties: false }),
                properties: {
                  content: {
                    anyOf: [
                      { type: "string" },
                      { $ref: "#/definitions/ProteusExpression" },
                    ],
                  },
                  type: { const: "text" },
                },
                required: ["type", "content"],
                type: "object",
              },
              type: "array",
            },
          },
          required: ["parts"],
          type: "object",
        },
        ProteusZip: {
          ...(additionalProperties ? {} : { additionalProperties: false }),
          description:
            "Zips multiple parallel arrays into an array of objects. Each key in 'sources' becomes a property in the resulting row objects.",
          examples: [
            {
              $type: "Zip",
              sources: {
                date: { $type: "Value", path: "/upserts/0/i" },
                measure0: { $type: "Value", path: "/upserts/1/i" },
              },
            },
          ],
          properties: {
            $type: { const: "Zip" },
            sources: {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              description:
                "Map of output property names to array sources. Each source should resolve to an array of the same length.",
              patternProperties: {
                ".*": {
                  anyOf: [
                    { $ref: "#/definitions/ProteusExpression" },
                    { items: {}, type: "array" },
                  ],
                },
              },
              type: "object",
            },
          },
          required: ["$type", "sources"],
          type: "object",
        },
      },
    ),
    title: "Opal Proteus Document Specification",
  };
}

/**
 * @returns {Record<string, Record<string, JSONSchema7Definition>>}
 */
function getPropTypeOverrides(additionalProperties = false) {
  const validationMessage = {
    anyOf: [
      { type: "string" },
      {
        ...(additionalProperties ? {} : { additionalProperties: false }),
        properties: Object.fromEntries(
          [
            "badInput",
            "patternMismatch",
            "rangeOverflow",
            "rangeUnderflow",
            "stepMismatch",
            "tooLong",
            "tooShort",
            "typeMismatch",
            "valueMissing",
          ].map((flag) => [flag, { type: "string" }]),
        ),
        type: "object",
      },
      { $ref: "#/definitions/ProteusExpression" },
    ],
    description:
      "Replace the browser's validation message. A string applies to any failure; an object maps `ValidityState` flags (e.g. `valueMissing`, `typeMismatch`) to messages, and unmapped flags keep the browser's text.",
  };

  return {
    Action: {
      "aria-label": {
        description:
          "Accessible label for screen readers. Required when the button renders an icon with no text children.",
        type: "string",
      },
      onClick: {
        $ref: "#/definitions/ProteusEventHandler",
        description: "Action triggered when button is clicked",
      },
    },
    Bridge: {
      fallback: {
        $ref: "#/definitions/ProteusNode",
        description:
          "Content rendered on platforms without iframe support (Teams, Slack, mobile). If omitted, a default 'View in Opal web' message is shown.",
      },
      height: {
        description: "Height of the iframe in pixels",
        type: "number",
      },
      resource: {
        description:
          "Resource URI identifying the MCP app to render (e.g., 'ui://sample-widget')",
        type: "string",
      },
    },
    Button: {
      "aria-label": {
        description:
          "Accessible label for screen readers. Required when the button renders an icon with no text children.",
        type: "string",
      },
      onClick: {
        $ref: "#/definitions/ProteusEventHandler",
        description: "Action triggered when button is clicked",
      },
    },
    CardLink: {
      onClick: {
        $ref: "#/definitions/ProteusEventHandler",
        description: "Action triggered when link is clicked",
      },
    },
    Chart: {
      data: {
        anyOf: [
          {
            description: "Inline data records array",
            items: { type: "object" },
            type: "array",
          },
          { $ref: "#/definitions/ProteusExpression" },
          { $ref: "#/definitions/ProteusZip" },
        ],
        description:
          "Chart data records, either inline, a ProteusExpression, or a ProteusZip transformation",
      },
      layout: {
        anyOf: [{ const: "horizontal" }, { const: "vertical" }],
        description: "Chart layout direction",
      },
      series: {
        anyOf: [
          {
            description: "Data series configuration",
            items: {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              properties: {
                dataKey: {
                  description: "Key in data records for this series",
                  type: "string",
                },
                name: {
                  description: "Display name for legend",
                  type: "string",
                },
              },
              required: ["dataKey"],
              type: "object",
            },
            type: "array",
          },
          { $ref: "#/definitions/ProteusExpression" },
        ],
      },
      type: {
        anyOf: [{ const: "bar" }, { const: "line" }],
        description: "Chart type",
      },
      xAxisKey: {
        description: "Key in data records for x-axis labels",
        type: "string",
      },
    },
    Concat: {
      children: {
        description:
          "Array of values to concatenate into a single string. Each item is resolved and joined together.",
        items: {
          anyOf: [{ $ref: "#/definitions/ProteusNode" }, { type: "string" }],
        },
        type: "array",
      },
    },
    DataTable: {
      columns: {
        anyOf: [
          {
            description: "Column definitions",
            items: {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              properties: {
                accessorKey: {
                  description: "Key in data objects",
                  type: "string",
                },
                cell: {
                  $ref: "#/definitions/ProteusNode",
                  description:
                    "A Proteus node template rendered for each cell in this column. Read the current row with DataTableRow (e.g. { $type: 'DataTableRow', path: 'status' } reads the row's 'status', or omit 'path' for the whole row). Can be a single element or an array — use Show elements to conditionally render (e.g. a Badge whose intent depends on the row value). When set, takes precedence over 'format'.",
                },
                format: {
                  anyOf: [
                    {
                      description: "Formatter name",
                      type: "string",
                    },
                    {
                      description: "Formatter with options",
                      properties: {
                        options: { type: "object" },
                        type: { type: "string" },
                      },
                      required: ["type"],
                      type: "object",
                    },
                  ],
                  description:
                    "Format to apply to cell values (e.g. 'Number', 'DateTime')",
                },
                header: {
                  description: "Column header text",
                  type: "string",
                },
                size: {
                  description: "Column size",
                  type: "number",
                },
              },
              required: ["accessorKey", "header"],
              type: "object",
            },
            type: "array",
          },
          { $ref: "#/definitions/ProteusExpression" },
        ],
      },
      data: {
        anyOf: [
          {
            description: "Inline data array",
            items: { type: "object" },
            type: "array",
          },
          { $ref: "#/definitions/ProteusExpression" },
          { $ref: "#/definitions/ProteusZip" },
        ],
      },
      rowSelection: {
        description:
          "JSON pointer where the selected rows are stored (e.g. '/selection'). When set, the table renders a select-all header checkbox and a per-row checkbox column, and writes the selected row objects as an array to this pointer so an action can read them via Value.",
        type: "string",
      },
    },
    DataTableRow: {
      path: {
        description:
          "JSON pointer path to a field within the current row (e.g. 'status' or '/status'). When omitted, resolves to the whole row object. Only meaningful inside a DataTable column's `cell`.",
        type: "string",
      },
    },
    DateInput: { validationMessage },
    Federated: {
      entry: {
        description:
          "URL to the remote application's remoteEntry.js or mf-manifest.json",
        type: "string",
      },
      exposeKey: {
        default: ".",
        description:
          "The key from the remote's ModuleFederationPlugin exposes config (e.g. './App'). Defaults to '.' (root export)",
        type: "string",
      },
      fallback: {
        $ref: "#/definitions/ProteusNode",
        description:
          "Content rendered when the federated component fails to load",
      },
    },
    FileIcon: {
      mimeType: {
        anyOf: [
          { type: "string" },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description: "MIME type of the file to determine which icon to display",
      },
    },
    FileUpload: {
      accept: {
        description: "File types to accept; array of MIME types or extensions.",
        items: { type: "string" },
        type: "array",
      },
      maxFiles: {
        anyOf: [
          { type: "number" },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description:
          "Maximum number of files allowed. When set to 1 the field is in single-file mode; any other value (or omitted) allows multiple uploads.",
      },
      minFiles: {
        anyOf: [
          { type: "number" },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description: "Minimum number of files required.",
      },
      name: {
        anyOf: [
          { type: "string" },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description:
          "The name of the form control element. The resolved metadata array is written at parentPath/name in form data.",
      },
    },
    Icon: {
      name: {
        description:
          "Name of the icon to render. Must match a key in the icons map passed to ProteusDocumentRenderer.",
        type: "string",
      },
    },
    Image: {
      alt: {
        anyOf: [
          { $ref: "#/definitions/ProteusExpression" },
          { type: "string" },
        ],
        description: "Alternative text for the image",
      },
      src: {
        anyOf: [
          { $ref: "#/definitions/ProteusExpression" },
          { type: "string" },
        ],
        description: "The image source URL",
      },
    },
    ImageCarousel: {
      downloadAll: {
        anyOf: [
          { $ref: "#/definitions/ProteusExpression" },
          { type: "string" },
        ],
        description:
          "URL to download all images (e.g. as a zip file). Falls back to downloading each image individually.",
      },
      images: {
        anyOf: [
          {
            description: "Inline array of image objects",
            items: {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              properties: {
                alt: {
                  description: "Alternative text for the image",
                  type: "string",
                },
                src: {
                  description: "The image source URL",
                  type: "string",
                },
                thumb: {
                  description:
                    "The URL to the image thumbnail. Falls back to src if not provided.",
                  type: "string",
                },
              },
              required: ["src"],
              type: "object",
            },
            type: "array",
          },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description: "Array of image data to display in the carousel",
      },
      title: {
        anyOf: [
          { $ref: "#/definitions/ProteusExpression" },
          { type: "string" },
        ],
        description: "Accessible label for the carousel region.",
      },
    },
    Input: { validationMessage },
    Length: {
      path: {
        description:
          "JSON pointer path to the array whose length should be returned (e.g. '/urls'). Resolves to 0 when the value is missing or not an array.",
        type: "string",
      },
    },
    Map: {
      children: {
        $ref: "#/definitions/ProteusNode",
        description:
          "Template object to render for each item in the array. Value paths inside this template are relative to the current item (e.g., path='title' resolves to each item's 'title' field). Use a leading '/' to reference top-level data (e.g., path='/title' resolves to the root data's 'title').",
      },
      flat: {
        description:
          "When true, flattens the result array by one level. Useful when each mapped item resolves to an array and you want a single flat list.",
        type: "boolean",
      },
      path: {
        description:
          "JSON pointer path to the source array in the data (e.g., '/results')",
        type: "string",
      },
      separator: {
        $ref: "#/definitions/ProteusNode",
        description:
          "Optional separator to render between items. Can be a string or a ProteusNode for more complex separators.",
      },
    },
    Markdown: {
      children: {
        anyOf: [
          { type: "string" },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description:
          "Markdown source string to render (e.g. headings, paragraphs, lists, links, emphasis, code). Can be a literal string or a ProteusExpression that resolves to a string.",
      },
    },
    PillMenu: {
      inputName: {
        description:
          "The data binding name for the search input value. Written to data on each keystroke.",
        type: "string",
      },
      name: {
        description:
          "The data binding name for this pill menu's selected values. Stored as a string array in the data.",
        type: "string",
      },
      onInputValueChange: {
        $ref: "#/definitions/ProteusEventHandler",
        description:
          "Event handler triggered when the search input value changes. Use with inputName to pass the current query via params.",
      },
      options: {
        anyOf: [
          {
            description: "Inline array of options",
            items: {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              properties: {
                label: {
                  description: "Display label for the option",
                  type: "string",
                },
                value: {
                  description: "Unique value for the option",
                  type: "string",
                },
              },
              required: ["label", "value"],
              type: "object",
            },
            type: "array",
          },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description:
          "The available options to select from. Can be an inline array or a ProteusExpression.",
      },
    },
    Question: {
      interaction: {
        anyOf: [
          { type: "string" },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description:
          "Name of the interaction to fire when the user finishes or cancels. When set, submit and cancel send a structured `{ questions, answers }` payload via the named interaction so a calling tool can read the answers programmatically. When omitted, a human-readable transcript is sent via the `message` event instead.",
      },
      questions: {
        $ref: "#/definitions/ProteusExpression",
        description: "Array of questions data",
      },
    },
    Range: {
      marks: {
        description: "The marks to display on the range steps.",
        items: {
          anyOf: [
            { type: "number" },
            {
              ...(additionalProperties ? {} : { additionalProperties: false }),
              properties: {
                label: {
                  description: "The label for the mark",
                  type: "string",
                },
                value: {
                  description: "The value for the mark",
                  type: "number",
                },
              },
              required: ["label", "value"],
              type: "object",
            },
          ],
        },
        type: "array",
      },
    },
    Select: {
      options: {
        description: "The select items/options we want to render.",
        items: {
          ...(additionalProperties ? {} : { additionalProperties: false }),
          properties: {
            label: {
              description: "String representation of items",
              type: "string",
            },
            value: {
              description: "Return a unique key for each item",
              type: "string",
            },
          },
          required: ["label", "value"],
          type: "object",
        },
        type: "array",
      },
    },
    SelectContent: {
      children: {
        $ref: "#/definitions/ProteusNode",
      },
    },
    Show: {
      children: {
        $ref: "#/definitions/ProteusNode",
        description: "Content to show when condition is true",
      },
      else: {
        $ref: "#/definitions/ProteusNode",
        description:
          "Content to render when the condition is false. Omitting it renders nothing. Chain nested Show/else to express multi-way choices (e.g. mapping a value to one of several outputs).",
      },
      when: {
        anyOf: [
          { $ref: "#/definitions/ProteusCondition" },
          {
            items: { $ref: "#/definitions/ProteusCondition" },
            type: "array",
          },
        ],
        description:
          "Single condition or array of conditions (AND logic). Each condition is an object with one operator key.",
      },
    },
    Textarea: { validationMessage },
    Value: {
      formatter: {
        anyOf: [
          {
            description:
              "Shorthand formatter name. 'DateTime' formats timestamps using Intl.DateTimeFormat (default: month short, day numeric). 'Number' formats numbers using Intl.NumberFormat.",
            enum: ["DateTime", "Number"],
            type: "string",
          },
          {
            ...(additionalProperties ? {} : { additionalProperties: false }),
            description:
              "Formatter with custom Intl options. 'type' selects the formatter, 'options' are passed to the Intl constructor.",
            properties: {
              options: {
                description:
                  "Options passed to the Intl formatter constructor (e.g., Intl.DateTimeFormatOptions or Intl.NumberFormatOptions)",
                type: "object",
              },
              type: {
                description: "Formatter type",
                enum: ["DateTime", "Number"],
                type: "string",
              },
            },
            required: ["type"],
            type: "object",
          },
        ],
        description:
          "Optional formatter to apply to the resolved value. Can be a string shorthand or an object with type and options for Intl formatters.",
      },
      path: {
        description:
          "Path to a value in the data. Absolute paths start with '/' and resolve from the root (e.g., '/title', '/options/0/label'). Inside a Map template, paths without a leading '/' are relative to the current item (e.g., 'title' resolves to each item's 'title' field).",
        type: "string",
      },
    },
  };
}

/**
 * Convert TypeScript type info to JSON Schema type definition
 * @param {Prop} prop - The prop from react-docgen-typescript
 * @returns {JSONSchema7Definition} JSON Schema property definition
 */
function parsePropTypeToJsonSchema({ description, name, type }) {
  if (type.raw === "ReactNode") {
    return {
      $ref: "#/definitions/ProteusNode",
      description: description,
    };
  } else if (type.name === "enum") {
    if (type.raw === "number") {
      return {
        anyOf: [
          { type: /** @type {const} */ ("number") },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description: description,
      };
    } else if (
      type.raw === "string" ||
      type.raw === "string | Date" ||
      type.raw === "string | number | readonly string[]" // Handle value prop for inputs
    ) {
      return {
        anyOf: [
          { type: /** @type {const} */ ("string") },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description: description,
      };
    } else if (type.raw === "boolean") {
      return {
        anyOf: [
          { type: /** @type {const} */ ("boolean") },
          { $ref: "#/definitions/ProteusExpression" },
        ],
        description: description,
      };
    } else if (
      !type.raw?.startsWith("ConditionalStyleWithResponsiveArray<") &&
      type.raw?.includes("[]")
    ) {
      return {
        description: description,
        type: "array",
      };
    }

    // Check if any value is the TypeScript "string & {}" trick
    const hasStringFallback = type.value.some(
      /** @param {{ value: string }} v */
      (v) => v.value === "string & {}",
    );

    const values = /** @type {Array<{ value: string }>} */ (type.value)
      .filter((v) => !("description" in v) && v.value !== "string & {}") // Skip values with descriptions and the string fallback
      .map((v) => {
        return JSON.parse(v.value);
      })
      .filter(Boolean);

    return {
      anyOf: [
        ...values.map((value) => ({
          const: value,
        })),
        ...(hasStringFallback
          ? [{ type: /** @type {const} */ ("string") }]
          : []),
        { $ref: "#/definitions/ProteusExpression" },
      ],
      description: description,
    };
  }

  if (type.name === "string") {
    return {
      anyOf: [
        { type: /** @type {const} */ ("string") },
        { $ref: "#/definitions/ProteusExpression" },
      ],
      description: description,
    };
  }

  if (["boolean", "number"].includes(type.name)) {
    return {
      anyOf: [
        { type: /** @type {"boolean" | "number"} */ (type.name) },
        { $ref: "#/definitions/ProteusExpression" },
      ],
      description: description,
    };
  }

  throw new Error(
    `Unsupported prop type: ${name} with type ${type.name || type.raw}`,
  );
}
