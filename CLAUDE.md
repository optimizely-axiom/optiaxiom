# CLAUDE.md

Guidance for AI agents working in this repo. See [PHILOSOPHY.md](./PHILOSOPHY.md) for design
principles. For the full review reasoning, examples, and long-tail conventions, use the
`optiaxiom-review` skill — this file is the condensed, enforceable subset.

> Before citing an exact prop name, token, sprinkle value, or import path, verify it against the
> current codebase (`packages/react/src/sprinkles/properties.css.ts`, the component source,
> `package.json`). The rules below are stable; specific names and values change.

## Before changing a package

Always read the `README.md` in the specific package or app directory you're working in for
package-specific setup, testing, and conventions.

- `apps/docs/` — documentation site (see `apps/docs/README.md` for doc writing guidelines)
- `packages/react/` — React component library
- `packages/icons/` — Material Symbols kit; add icons via `icons.json` + `npm run build` (see `packages/icons/README.md`)
- `packages/proteus/` — JSON-document renderer + generated JSON Schema (see `packages/proteus/README.md`)
- `packages/mcp/` — MCP server for AI assistants (see `packages/mcp/README.md`)

Some packages commit **generated** files that CI re-runs and `git diff --exit-code`s — if you touch
their inputs, rebuild and commit the output or CI fails: `packages/mcp/src/data.json` (from
react source and `*.spec.tsx` files, globals and icons — see `packages/mcp/README.md`) and
`packages/proteus/src/schema/*.json`.

## Changesets (REQUIRED for every user-facing change)

Any change that affects a published package's consumers **must** include a changeset, or the PR is
incomplete. This is the most commonly missed step — check for it on every review.

- Add one with `pnpm changeset` (or create a file under `.changeset/`).
- Published packages that need changesets: `@optiaxiom/react`, `@optiaxiom/web-components`,
  `@optiaxiom/globals`, `@optiaxiom/icons`, `@optiaxiom/proteus`, `@optiaxiom/mcp`,
  `@optiaxiom/codemod`. (`@optiaxiom/shared` is private — no changeset.)
- A change to a component often needs entries for **both** `react` and `web-components`.
- A change to `packages/mcp/src/data.json` needs an `@optiaxiom/mcp` changeset in the same commit:
  the MCP does not depend on `react`, so nothing else republishes it.
- Semver (the repo is past v1): `patch` = fixes, `minor` = backwards-compatible features,
  `major` = breaking changes.
- Write the summary for **consumers**, present tense and specific ("added `X` to `Y` via `prop`"),
  not a description of the code change.
- **Hard limit: ~8–10 words, one line.** A changeset is a release-note headline, not an
  explanation — "added `mode` to interaction handler", not a paragraph. Rationale, caveats, usage
  examples, and migration notes belong in the commit message or PR description instead. Never pad
  with restated context or defensive "this is non-breaking" prose.
- A follow-up to a feature that hasn't been released yet may not need its own changeset.

## Testing changes

Stories are the test for visual behavior. Chromatic snapshots every Storybook story
(`.github/workflows/visual.yml` — runs on push, or on a PR labeled `visual`), so a layout, spacing,
alignment, or color fix needs a story that shows it, not a unit test pinning class names. Add a
`*.spec.tsx` only for logic Chromatic can't see: behavior, state, accessibility, interactions.

`*.spec.tsx` files ship in `@optiaxiom/mcp` as the canonical examples of how consumers test a
component, so a spec must read as one: realistic usage through the public API, queried by role and
name. Don't add a spec only to pin a bug fix; check the fix with a temporary spec or a story and list
the before/after runs under the PR's `## Testing` section.

## Decide the commit structure BEFORE writing code

Before starting any work, decide how it will be committed — the commit boundaries are part of the
plan, not an afterthought at `git add` time. State the intended commits up front (as you would the
API surface) so the work is shaped to land as clean, reviewable units.

The unit is **one revertable concern per commit**. A reviewer reading `git log --oneline` should see
the shape of the change; a bisect should land on a single coherent cause; a revert should undo
exactly one thing without dragging unrelated changes with it.

- **Each commit builds and passes on its own** (`pnpm lint`, which type-checks too). A story or test
  goes in the SAME commit as the behavior it covers, and a change to a generated file's input goes
  in the same commit as the regenerated output — splitting either leaves a commit red.
- **Group by cause, not by file or by layer.** A component change spanning the `.tsx`, its
  `.css.ts`, the story, and its changeset is ONE commit; a mechanical rename riding alongside it is
  a SEPARATE commit even if it touches the same files.
- **Conventional-commit prefixes** (`feat:`/`fix:`/`refactor:`/`docs:`/`chore:`), scope in parens
  (`feat(proteus): …`), imperative subject. Order commits so each rests on the last (foundational
  refactor first, then the feature that uses it).
- **One PR unless asked otherwise** — the commits are the structure WITHIN that PR. Confirm the
  split with the user when several defensible groupings exist; then don't re-litigate it.

## Component conventions

**API & props**

- Native HTML attribute names: `disabled` not `isDisabled`, `error` not `isInvalid`.
- `intent` (color) + `variant` (fill: `strong`/`subtle`/`outline`) are the styling axes — not
  `colorScheme`. `appearance` is a preset shortcut only for fixed-combo components (Button).
- Dash-case prop values (`"danger-outline"`). Don't initialize falsy defaults. Aim for ~5 props max —
  break into composable sub-components beyond that.
- Extend `BoxProps`/`TextProps<...>`; don't re-declare props the base already supplies. Pick specific
  props from primitives (`Pick<…, "open">`) rather than spreading a whole Root. Reuse upstream types;
  don't re-export them. Prefer a generic `Item` over `unknown` casts.
- Support controlled + uncontrolled where applicable (`defaultX`/`x`/`onXChange`, or
  `useControllableState`). Don't add props for things CSS/media queries handle, or expose internal
  toggles consumers shouldn't touch.
- Name after the primitive / ecosystem (`Progress` not `ProgressBar`; `Field` not `FormField`).
  Icons get an `Icon` prefix.

**Composition**

- Spread `{...props}` onto the outer `Box`/`Text`; only `ref` + element-specific props (`disabled`,
  `id`) go on the inner primitive. Don't reintroduce a manual sprinkle-extraction split.
- Put `{...styles.x()}` / `data-*` **before** `{...props}` so consumers can override.
- Don't wrap virtual Radix elements (`Portal`/`Root`) in a `Box`; `Root` can't take a `ref`.
- Reuse existing components over raw styles (`<Heading level>`, `<Paper>`, `<Button>`).
- Use **context** to pass state to children, not `Children.map`/`cloneElement`.
- Name the forwarded ref `outerRef` and compose it into `ref`:
  `const ref = useComposedRefs(innerRef, outerRef)`.
- Write handlers inline in JSX. When the receiver needs a stable identity (an effect dependency, a
  context value), wrap the inline handler at the call site: `onX={useEvent((v) => …)}`.
- `asChild`/`Slot` only when consumers will realistically swap the element.

**Styling (vanilla-extract / sprinkles)**

- Tokens come through `theme` (from `@optiaxiom/globals`) inside `.css.ts` — never a bare token string
  in `style()`. In `.tsx`, use native sprinkle props, not `sprinkles()` + `className`.
- If styles are just sprinkles, inline them in the `.tsx` — no `.css.ts` file.
- A component's styles live in its own `.css.ts`, named after it (`TreeItem.tsx` → `TreeItem.css.ts`).
  A `.tsx` never imports another component's stylesheet; its own `.css.ts` imports the markers or
  vars it needs. The one exception is `DialogContentImpl`, an implementation detail of `DialogContent`.
- **Spacing** (`gap`/`p*`/`m*`) uses numeric pixel tokens (`gap="8"`), NOT t-shirt names.
  **Dimensions** (`size`/`w`/`h`) and `borderRadius` use t-shirt tokens. No hard-coded numbers/colors;
  use `surface` not `white`; `z` from the token scale.
- Empty variant branches are `{}`, not `style({})`. Don't mix `style()` and sprinkle props in one
  recipe entry. CSS vars get a `Var` suffix; cross-component selectors use a scoped marker class.
- Generate custom property and `--` names with `createVar()`, never a hand-written `"--name"`; where
  a bare name is needed (`anchor-name`), use `getVarName(createVar())`. Only names another library
  owns stay literal.
- A new sprinkle prop in `properties.css.ts` also goes in the static lists in
  `packages/shared/.eslintplugin/consistent-recipe-sprinkles.js` and `no-sprinkles-style-conflict.js`,
  and gets a docs props page (`apps/docs/props.config.mjs`, `apps/docs/app/_meta.global.tsx`).

**Stories**

- First/default story is named `Basic`. Use `args`, not `render`, where possible. One concern per
  story. Don't hand-specify what Storybook auto-detects (`component`/`title`/`argTypes`/`layout`).
  In-development components import from `@optiaxiom/react/unstable`.

**Accessibility**

- Real `<button>` for any interactive trigger (keyboard/focus/SR) — don't style a `div`.
- `fill="currentColor"` on icon SVGs; meaningful `aria-label`s. Generate `id` with `useId` — never
  require an `id` prop. Style off `data-*` attributes; `aria-*` expresses intent.
- Text a component renders on its own (labels, placeholders, screen reader text) comes from
  `useMessages()`, keyed by its English text (`messages["Next page"]`). Add a new string to every
  catalog in `packages/react/src/locale/`; TypeScript fails if one misses a key.
- Before opening a PR that adds or rewords translations, have a fresh subagent review them. Give it
  the catalogs, where each string shows up (on screen, or only spoken by a screen reader) and the
  catalog's existing phrasing to match, not your reasoning for the translations.

**Housekeeping**

- No `eslint-disable` unless unavoidable. Components/types `PascalCase`, everything else `camelCase`
  (ideally one word), directories `kebab-case`.
- One component per file, internal ones included: a helper component gets its own `.tsx` beside
  the component that uses it, not a second function in that component's file.
- One thing per PR — drop unrelated commits/changes; keep the diff minimal.
- Dependencies go in the owning workspace's `package.json`, not the root.
- New components must be wired into `index.ts`/`unstable.ts` **and** `packages/web-components/package.json`.
