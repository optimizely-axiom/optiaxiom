import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

import pkg from "../package.json";
import {
  getAllComponents,
  getAllGuides,
  getAllIcons,
  getAllTests,
  getComponent,
  getGuide,
  getTokens,
} from "./loaders.js";
import {
  searchComponents,
  searchExamples,
  searchIcons,
  searchProps,
  searchTests,
} from "./search.js";

const propsNote = `Each prop definition uses JSON Schema keywords: \`type\`, \`enum\` for literal values, \`anyOf\` for unions, \`items\` for array elements, \`properties\` and \`required\` for the fields of object types like options, \`additionalProperties\` for the values of records keyed by any string, \`default\`, \`description\`. \`tsType\` holds the TypeScript type where JSON Schema can't express it (functions, ReactNode, generics).
Props marked \`responsive: true\` also accept per-breakpoint values: an object like \`{ base: "16", sm: "32" }\` or an array in \`[base, sm, md]\` order. Breakpoint widths come from get_tokens({ categories: ['breakpoints'] }).`;

const testHelperNote = `These tests use the repo's custom render helper, imported as \`../../vitest.rtl\` (packages/react/vitest.rtl.ts). It differs from stock @testing-library/react in two ways you must preserve when writing new tests:
1. \`render()\` automatically wraps the tree in \`AxiomProvider\` — Axiom components rely on this context, so never wrap them yourself.
2. \`render()\` returns \`{ user }\` (a configured \`userEvent\` instance) in addition to the usual RTL result — use \`const { user } = render(...)\` for interactions instead of calling \`userEvent.setup()\`.
Everything else (\`screen\`, \`waitFor\`, queries, matchers) is re-exported from @testing-library/react. Prefer role/name queries (getByRole("alert"), getByRole("button", { name: "close" })) to assert accessibility, mirroring these examples.
To set up tests in an app that uses Axiom (Jest or Vitest, jsdom or happy-dom), call get_guides({ names: "test-environments" }): it covers wrapping in AxiomProvider, turning off animations, \`cleanup\` from @optiaxiom/react/testing between tests, and the stubs jsdom needs. Don't mock Axiom components: render them and query by role as these tests do.`;

const reactVersion = process.env.REACT_VERSION;

const instructions = `Mandatory Axiom swaps (check every file before finishing): a heading (page, section, card or dialog title) -> Heading with level (plus asChild for a different tag), not bold Text; a bold label that is not a heading stays Text; bordered panel -> Card, not Box with border/rounded; row/column layout -> Group, not Box display="flex"; status pill -> Badge intent, not bg/color. Never write style={{}} or hex colors: use size, w, p, gap and color/bg token props. Behaviour: brief success confirmation -> toaster.create(); dates -> Time; don't repeat component defaults.

This MCP documents @optiaxiom/react ${reactVersion}. Most components list the release that added them as \`since\`.

Projects often resolve an older @optiaxiom/react. When the project's types reject a component or prop documented here, the project may be behind: check the version the package you're editing resolves (its lockfile, or node_modules/@optiaxiom/react/package.json), and if it's older, offer the user an upgrade before building a workaround. If its declared range already allows ${reactVersion}, refreshing the lockfile is enough (e.g. \`npm update @optiaxiom/react\`); otherwise raise the range.

If the project resolves a newer @optiaxiom/react than ${reactVersion}, APIs added since may be missing here. A newer @optiaxiom/mcp may document them: npx with @optiaxiom/mcp@latest picks it up on restart; a global or project install needs updating.`;

const tokenCategories = [
  "borderRadius",
  "breakpoints",
  "boxShadow",
  "colors",
  "duration",
  "fontFamily",
  "fontSize",
  "maxSize",
  "size",
  "zIndex",
] as const;

/**
 * Create an Axiom Design System MCP server with every tool registered.
 *
 * Each call returns an independent instance, so HTTP hosts can create one per
 * request: an `McpServer` only holds one transport at a time.
 */
export function createServer() {
  const server = new McpServer(
    {
      name: pkg.name,
      version: pkg.version,
    },
    { instructions },
  );

  // Tool: get_component
  server.registerTool(
    "get_component",
    {
      description: `Get information about an Axiom component. Returns the component's description, import statement, sub-components, and accessibility notes (keyboard interactions, and what the consumer must provide such as labels) by default — no props.

Use the \`import\` statement. \`entryPoint\` names the component's own entry point; use it instead only when the project imports from entry points (e.g. a lint rule bans the \`@optiaxiom/react\` barrel). Never mix both styles in one project.

Use the optional "props" parameter to search for specific props by name or description. Searches both component-specific props and style props — you don't need to know shorthand names, just describe what you want (e.g., "padding" finds the "p" prop). Every prop the query names exactly is returned; other matches fill up to 5. \`moreProps\` lists the other matching props; ask for any of them by name. \`required\` lists every prop that must be passed, whether or not the props query matched it.

Examples:
  get_component({ name: "Dialog" }) → description, import, sub-components, accessibility, prop names, required props
  get_component({ name: "Box", props: "padding background" }) → + p and bg prop definitions
  get_component({ name: "Select", props: "value onValueChange options disabled name required" }) → all six named props, past the usual 5`,
      inputSchema: {
        name: z
          .string()
          .describe('Component name (e.g., "Badge", "Button", "Alert")'),
        props: z
          .string()
          .optional()
          .describe(
            "Props to return definitions for, by name or description (e.g., 'loading', 'padding background'). Omit for prop names only.",
          ),
      },
      title: "Get Component",
    },
    async ({ name, props: propsQuery }) => {
      const component = getComponent(name);

      if (!component) {
        return {
          content: [
            {
              text: `Component "${name}" not found in Axiom Design System.\n\nUse the search_components tool to find available components.`,
              type: "text" as const,
            },
          ],
        };
      }

      const matches = propsQuery
        ? searchProps({ props: component.props, query: propsQuery })
        : undefined;
      const props = matches?.props;

      return {
        content: [
          {
            text: JSON.stringify({
              accessibility: component.accessibility,
              components: component.components,
              deprecated: component.deprecated,
              description: component.description,
              entryPoint: component.entryPoint,
              examples: component.examples?.map((e) => e.title),
              import: component.import,
              moreProps: matches?.more.length ? matches.more : undefined,
              name: component.name,
              note: props ? propsNote : undefined,
              props: props ?? Object.keys(component.props),
              required: component.required?.length
                ? component.required
                : undefined,
              since: component.since,
            }),
            type: "text" as const,
          },
        ],
      };
    },
  );

  // Tool: search_components
  server.registerTool(
    "search_components",
    {
      description: `Search Axiom components by name, description, or keywords. Returns matching components. Use get_component() to read full details and get_patterns() to see composition examples.`,
      inputSchema: {
        category: z
          .string()
          .optional()
          .describe(
            "Filter by category (e.g., 'form', 'layout', 'navigation', 'feedback', 'overlay', 'data-display', 'actions', 'typography')",
          ),
        limit: z
          .number()
          .optional()
          .default(5)
          .describe("Maximum results to return"),
        query: z
          .string()
          .optional()
          .default("")
          .describe(
            "Search query (component name, keyword, or description). Leave empty to browse all components or all components in a category.",
          ),
      },
      title: "Search Components",
    },
    async ({ category, limit, query }) => {
      return {
        content: [
          {
            text: JSON.stringify(
              searchComponents({
                category,
                components: getAllComponents().filter(
                  (c) => !c.group || c.name === c.group,
                ),
                limit,
                query,
              }).map((result) => ({
                ...(result.deprecated ? { deprecated: result.deprecated } : {}),
                description: result.description,
                import: result.import,
                name: result.name,
              })),
            ),
            type: "text" as const,
          },
        ],
      };
    },
  );

  // Tool: get_patterns
  server.registerTool(
    "get_patterns",
    {
      description: `Find usage examples showing how Axiom components work together. When you are about to write or compose JSX that uses one or more Axiom components together, refer to this to follow real, working patterns from the docs instead of guessing the API.

Returns real examples that demonstrate component composition (which sub-components to use, required props, and how pieces wire together).

Examples:
  get_patterns({ components: "Field Input Button" }) → examples showing forms with fields and buttons
  get_patterns({ components: "Input", query: "addon" }) → examples showing Input with addons`,
      inputSchema: {
        components: z
          .string()
          .describe(
            'Space-separated component names to find patterns for (e.g., "Field Input Button"). Returns examples that use these components together.',
          ),
        limit: z
          .number()
          .min(1)
          .max(10)
          .optional()
          .default(5)
          .describe("Maximum number of examples to return."),
        query: z
          .string()
          .optional()
          .describe(
            "Search example titles and the docs headings and prose that introduce them (e.g., 'addon', 'filter', 'empty').",
          ),
      },
      title: "Get Patterns",
    },
    async ({ components, limit, query }) => {
      return {
        content: [
          {
            text: JSON.stringify(
              searchExamples({
                components,
                data: getAllComponents(),
                limit,
                query,
              }),
            ),
            type: "text" as const,
          },
        ],
      };
    },
  );

  // Tool: get_tests
  server.registerTool(
    "get_tests",
    {
      description: `Get vetted reference test files for Axiom components. When the user asks to write, generate, add, or fix a test / spec / *.spec.tsx / *.test.tsx for any Axiom component, refer to this to follow the repo's established conventions instead of generic React Testing Library habits.

These reference tests show how this repo renders components, queries them by role and accessible name, and asserts accessibility (ARIA roles, labels) and interactions. The response also includes a note explaining the custom \`vitest.rtl\` render helper the tests rely on (auto-wraps in AxiomProvider and returns a \`user\` for interactions) — match it when writing new tests. For test setup in an app (providers, animations, cleanup, jsdom stubs) or locating components in Playwright tests, use get_guides({ names: "test-environments" }).

Examples:
  get_tests({ components: "Menu" }) → the Menu spec: open, pick by click or keyboard, filter
  get_tests() → list all available reference test files (and the helper note)`,
      inputSchema: {
        components: z
          .string()
          .optional()
          .describe(
            'Space-separated component names to find reference tests for (e.g., "Alert Button"). Returns tests that use these components. Omit to list all available reference tests.',
          ),
        limit: z
          .number()
          .min(1)
          .max(10)
          .optional()
          .default(5)
          .describe(
            "Maximum number of reference tests to return when searching by component. Ignored when listing all tests.",
          ),
      },
      title: "Get Tests",
    },
    async ({ components, limit }) => {
      // Listing all tests is a discovery call — omit source to keep it light.
      const listing = !components?.trim();
      return {
        content: [
          {
            text: JSON.stringify({
              helper: testHelperNote,
              tests: searchTests({
                components,
                data: getAllTests(),
                limit,
              }).map((test) =>
                listing
                  ? { components: test.components, name: test.name }
                  : test,
              ),
            }),
            type: "text" as const,
          },
        ],
      };
    },
  );

  // Tool: get_tokens
  server.registerTool(
    "get_tokens",
    {
      description: `Get design token mappings for the Axiom Design System. Returns token-to-value mappings for colors, sizes, borderRadius, fontSize, boxShadow, duration, fontFamily, zIndex, and breakpoints (the min-widths responsive props switch at). Use this to convert hardcoded values to semantic tokens (e.g., #4F576E → fg.secondary, 32px height → h='md'). Spacing is not a token: spacing props take the pixel count (16px padding → p='16') and have no CSS variable or \`theme\` entry. Size props don't take pixel counts: \`w\`, \`h\` and \`size\` take the \`size\` tokens and a few fixed steps, and a fixed container width or height goes through \`maxW\`/\`maxH\` with the \`maxSize\` tokens (a 448px panel → maxW='md'). For how to consume these tokens in code (style props, CSS variables, or the \`theme\` object), call get_guides({ names: 'design-tokens' }). Where Axiom's CSS variables aren't loaded (e.g. an iframe stylesheet), import the values from \`tokens\` in \`@optiaxiom/react\` (e.g. \`tokens.fontFamily.sans\`) instead of copying them; color values there are \`light-dark()\` CSS strings.`,
      inputSchema: {
        categories: z
          .array(z.enum(tokenCategories))
          .optional()
          .describe(
            "Filter to specific token categories (e.g., ['colors', 'boxShadow']). Returns all categories if omitted.",
          ),
      },
      title: "Get Design Tokens",
    },
    async ({ categories }) => {
      const tokens = getTokens();
      const result = categories
        ? Object.fromEntries(categories.map((cat) => [cat, tokens[cat]]))
        : tokens;

      return {
        content: [
          {
            text: JSON.stringify(result),
            type: "text" as const,
          },
        ],
      };
    },
  );

  // Tool: search_icons
  server.registerTool(
    "search_icons",
    {
      description: `Search for icons from the @optiaxiom/icons package. Returns matching icon component names. Search by keywords (e.g., 'message', 'arrow', 'user'). Use the \`import\` statement; use \`entryPoint\` instead only when the project imports icons from entry points.`,
      inputSchema: {
        limit: z
          .number()
          .optional()
          .default(10)
          .describe("Maximum results to return"),
        query: z
          .string()
          .describe(
            "Search query (icon keyword or name, e.g., 'message', 'arrow', 'user')",
          ),
      },
      title: "Search Icons",
    },
    async ({ limit, query }) => {
      return {
        content: [
          {
            text: JSON.stringify(
              searchIcons({
                icons: getAllIcons(),
                limit,
                query,
              }).map((icon) => ({
                entryPoint: icon.entryPoint,
                import: icon.import,
                name: icon.name,
              })),
            ),
            type: "text" as const,
          },
        ],
      };
    },
  );

  // Tool: get_guides
  server.registerTool(
    "get_guides",
    {
      description: `Get setup, configuration, and integration guides for the Axiom Design System. Refer to these when setting up Axiom, importing its CSS, configuring CSS layers, using icons, integrating Axiom into a host app, or setting up tests and locating components in them (unit or Playwright) — instead of guessing the setup steps.

Examples:
  get_guides({ names: "css-imports css-layers" }) → both CSS setup guides
  get_guides() → list all available guides (names + titles)`,
      inputSchema: {
        names: z
          .string()
          .optional()
          .describe(
            'Space-separated guide names to fetch (e.g., "css-imports css-layers"). Omit to list all available guides.',
          ),
      },
      title: "Get Guides",
    },
    async ({ names }) => {
      const requested = names?.trim().split(/\s+/);

      // Listing all guides is a discovery call — omit content to keep it light.
      if (!requested?.length) {
        return {
          content: [
            {
              text: JSON.stringify(
                getAllGuides().map((guide) => ({
                  name: guide.name,
                  title: guide.title,
                })),
              ),
              type: "text" as const,
            },
          ],
        };
      }

      const guides = requested.map((name) => {
        const guide = getGuide(name);
        return guide
          ? { content: guide.content, name: guide.name, title: guide.title }
          : { error: `Guide not found: ${name}`, name };
      });

      return {
        content: [
          {
            text: JSON.stringify({
              available: getAllGuides().map((guide) => guide.name),
              guides,
            }),
            type: "text" as const,
          },
        ],
      };
    },
  );

  return server;
}

/**
 * Shared Axiom Design System MCP server instance.
 */
export const server = createServer();
