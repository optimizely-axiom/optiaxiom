# @optiaxiom/globals

## 3.1.3

### Patch Changes

- 1d98ee1: softened purple avatar colors, mainly in dark theme

## 3.1.2

### Patch Changes

- da1f971: updated dependencies to their latest compatible versions

## 3.1.1

### Patch Changes

- 3875a70: updated dependencies to their latest compatible versions

## 3.1.0

### Minor Changes

- 9663963: added `focusBookmarks` registry shared across library copies

### Patch Changes

- 1dadf17: pinned Radix dependencies to their latest React 17-compatible release
- 87bfa90: showed toasts created together at once on React 16/17

## 3.0.7

### Patch Changes

- f751816: Fixed Arabic text rendering in the `mono` font stack.

## 3.0.6

### Patch Changes

- e8fcf32: Added the `bg.message.neutral` color token (light `#F5F6F7` / dark `#3C3D40`), usable via the `bg` sprinkle prop as `bg="message.neutral"`.

## 3.0.5

### Patch Changes

- 89a3864: remove the unused root CommonJS shims (`@optiaxiom/globals/fonts.js` and `@optiaxiom/react/unstable.js`) — these subpaths resolve through the package `exports` map, which every supported bundler and Node version honors

## 3.0.4

### Patch Changes

- 7ea057e: fix font name typo

## 3.0.3

### Patch Changes

- 08119b6: update contrast stroke color

## 3.0.2

### Patch Changes

- d53eb35: add contrast outline around primary controls

## 3.0.1

### Patch Changes

- fbf4855: update browserslist db
- 992917f: update browserslist db

## 3.0.0

### Major Changes

- ee1ccc2: Update design tokens to v3 for the rebrand — colors, border radius, fonts, and pill tokens.

## 1.1.12

### Patch Changes

- 2c372f4: Add `manualSuggestion` flag to `unstable_SurfaceProvider`. When set, `Input` and `Textarea` skip the keystroke-debounced `track({ changed })` and instead render an Opal trigger button that fires `track({ requested, value })` on click and shows a loading spinner while pending. The next value-suggestion that arrives is auto-accepted silently.

## 1.1.11

### Patch Changes

- a9357b8: add package.json self-reference exports to packages

## 1.1.10

### Patch Changes

- 4de6dc5: update dependencies

## 1.1.9

### Patch Changes

- 4f5c164: add new xl box shadow token

## 1.1.8

### Patch Changes

- 437d1da: clear surface context inside menu filter
- 219adb9: rename collection surface to group and only track property surfaces

## 1.1.7

### Patch Changes

- db27dd2: track previous value for changed interactions
- 4a53fac: sync fg.disabled color token with figma

## 1.1.6

### Patch Changes

- c1d106a: allow storing value with surfaces
- 30c5639: send list of surfaces in track call

## 1.1.5

### Patch Changes

- de98adf: allow dismissing a suggestion toast

## 1.1.4

### Patch Changes

- 6e437d4: ability to show suggestions in a toast

## 1.1.3

### Patch Changes

- 148677f: add page segment to suggestion

## 1.1.2

### Patch Changes

- 924c0d2: add dialog surface

## 1.1.1

### Patch Changes

- 055f753: integrate app companion

## 1.1.0

### Minor Changes

- a3d4c65: move modal context to globals package

## 1.0.10

### Patch Changes

- c148884: add AuthProvider and fetch file in FileUpload

## 1.0.9

### Patch Changes

- 7ed9442: update dependencies

## 1.0.8

### Patch Changes

- a6afa73: rename toast "type" property to "intent"

## 1.0.7

### Patch Changes

- eb9f70a: update dependencies

## 1.0.6

### Patch Changes

- dc144d1: fix module federation usage for AxiomProvider

## 1.0.5

### Patch Changes

- e1da995: update dependencies
- 9cb019b: allow packages to work in legacy CJS environments

## 1.0.4

### Patch Changes

- abaf1fd: update dependencies

## 1.0.3

### Patch Changes

- 3533644: update dependencies

## 1.0.2

### Patch Changes

- 0323fb3: use full component name in context providers and consumers

## 1.0.1

### Patch Changes

- e48e274: skip waiting for animation in toaster queue

## 1.0.0

### Major Changes

- b95fcaa: initial release

### Patch Changes

- f6e25e1: remove invalid align-items values

## 0.7.5

### Patch Changes

- 6b0470d: add xl size borderRadius token

## 0.7.4

### Patch Changes

- f4ce497: tokenize transition durations

## 0.7.3

### Patch Changes

- a18bc51: fix generated types
- 9598d35: update dependencies
- 27f3acd: update font-size tokens
- ce6a82d: swap border.tertiary and border.default

## 0.7.2

### Patch Changes

- 38a3b62: create cjs distribution in addition to esm

## 0.7.1

### Patch Changes

- 53cfc13: add 'use client' banner for globals package prod build

## 0.7.0

### Minor Changes

- e2534f9: rename border.active to border.control

### Patch Changes

- 8d1ef5a: swap border.default and border.tertiary

## 0.6.0

### Minor Changes

- 1105257: use light-dark() instead of custom dark mode selector

### Patch Changes

- 9754969: calculate actual offset based on exiting toasts

## 0.5.1

### Patch Changes

- bb62c91: simplify toaster alternative api signature
- 4c41023: update dependencies

## 0.5.0

### Minor Changes

- 9422670: remove unused design tokens
- 83938c5: remove so many size tokens
- 6ac4c72: remove named spacing scale
- 219c092: move primitive values to sprinkles only
- d06ae5b: rename 5xl size token to 3xl

## 0.4.4

### Patch Changes

- 87999df: use semi-transparent colors for subtle button hovered/pressed states
- ab999a5: add avatar fallback icons

## 0.4.3

### Patch Changes

- 6ad0db8: update dependencies

## 0.4.2

### Patch Changes

- c5c7c2f: add react 19 to peer deps

## 0.4.1

### Patch Changes

- 30e738c: sync color tokens with figma

## 0.4.0

### Minor Changes

- c38fa7e: share toast-context from globals package

## 0.3.0

### Minor Changes

- a711427: remove primitive color tokens from theme

## 0.2.2

### Patch Changes

- 912af85: revert removing color palette from tokens

## 0.2.1

### Patch Changes

- 45392b5: add Support for 2xs size

## 0.2.0

### Minor Changes

- b9a9ea2: allow module federation in axiom

### Patch Changes

- 1055c78: load tokens and fonts once
- fe9557e: move theme/tokens to globals

## 0.2.0-next.2

### Patch Changes

- fe9557e: move theme/tokens to globals

## 0.2.0-next.1

### Patch Changes

- 1055c78: load tokens and fonts once

## 0.2.0-next.0

### Minor Changes

- b9a9ea2: allow module federation in axiom
