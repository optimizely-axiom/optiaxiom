# @optiaxiom/react

## 3.9.0

### Minor Changes

- e207c91: added `tabs` to `Menu` and `Spotlight` with option `tab`

### Patch Changes

- 1d98ee1: softened purple avatar colors, mainly in dark theme
- ef8a049: restyled `Code` as a tinted chip without backticks
- 2c0ac34: moved `DateInput` calendar into a dialog on small screens
- 4031bce: fixed `DateInput` field to follow the `AxiomProvider` locale
- 2122610: updated dependencies to their latest compatible versions
- 6dffc92: updated dependencies to their latest compatible versions
- 3543b0b: hid the Menu and Select item focus ring on mouse move
- a78c6f1: fixed `Select` and `SearchInput` to follow form reset
- c3ad8aa: matched menu switch item click area to checkbox items
- 9bb041e: fixed a stray vertical scrollbar on scrolling `Tabs` rows
- 4e8d7a6: fixed overlays briefly reopening when closed while still opening
- 2909343: fixed virtualized lists losing the highlighted item on fast keyboard navigation
- Updated dependencies [1d98ee1]
  - @optiaxiom/globals@3.1.3

## 3.8.3

### Patch Changes

- bac0567: updated dependencies to their latest compatible versions
- b9ebd72: updated dependencies to their latest compatible versions
- 8ecc9ea: changed `Field` error icon to a solid circle
- 15d21ef: added `warning` and `success` messages to `Field`

## 3.8.2

### Patch Changes

- 73a2cf5: updated dependencies to their latest compatible versions
- 9be32ef: Keep the search input of `Menu` inside its popover when an option label is wider than the popover max width.

## 3.8.1

### Patch Changes

- 6796da1: updated dependencies to their latest compatible versions
- f667bba: named the `Pagination` `onPageChange` argument `page`
- Updated dependencies [b97fd9e]
  - @optiaxiom/icons@1.15.0

## 3.8.0

### Minor Changes

- 246fc29: added `presence` prop to `Avatar` for a status dot
- 707c241: added `CardRadio` for single-select card pickers inside `RadioGroup`

### Patch Changes

- 944aba9: ignore clicks on `Button` while `loading`
- c2ae779: fix `CardPreview` corners showing a sliver of card background
- c5380b9: fixed `CardPreview` bottom-only addons and addon `Cover` spanning the card
- 7c13a2c: updated dependencies to their latest compatible versions
- Updated dependencies [da1f971]
  - @optiaxiom/globals@3.1.2

## 3.7.4

### Patch Changes

- 9f3ec50: switched DataTable sort icons to thin chevrons

## 3.7.3

### Patch Changes

- b838384: updated dependencies to their latest compatible versions
- 66f93cf: showed `Tree` actions button on a selected item only when alone
- ec2ba54: fixed `Tree` groups snapping when reopened with expanded subgroups
- 4ca9019: slid `Tree` items out from under the parent on expand
- 2181017: aligned nested `Tree` item icons with their parent label
- 00b8e66: selected `Tree` item renders its `icon` filled

## 3.7.2

### Patch Changes

- 267b601: load component styles after the styles of their parts

## 3.7.1

### Patch Changes

- d3cbd17: documented `DataTable` v8 default sorting and column sizing
- e92f0f0: removed `pattern` from `DateInput`, where browsers ignore it
- f30b690: updated dependencies to their latest compatible versions
- d213a94: updated dependencies to their latest compatible versions
- 0a01bcf: updated dependencies to their latest compatible versions
- d4311fd: documented that `Heading` takes its size and weight from `level`
- 6764fe4: documented `inputMode` on `Input`, `SearchInput` and `Textarea`
- e92f0f0: documented `pattern` on `Input` and `SearchInput`
- b073f93: moved disabled item tooltips to the right of `Select`, `Menu` and `Tree` items
- 6ad78c1: active `NavItem` renders its `icon` filled
- 129406f: changed Pill text to regular small body typography
- 43aa16a: fixed Breadcrumb hiding items without `href` or `execute`
- 9e1b6ae: documented that `SearchInput` needs a `Field` label or `aria-label`
- 0b141ff: added `TooltipAnchor` to place tooltips against another element
- ecadfbc: added `addonAfter` to `Tree` options for status items
- 325bf0c: renamed `Tree` option `addon` to `icon`
- fac7fc6: removed `description` from `Tree` options
- 76de88a: show truncated `Tree` labels in full in a tooltip
- Updated dependencies [6ad78c1]
  - @optiaxiom/icons@1.14.0

## 3.7.0

### Minor Changes

- 26f39c5: added `rowHighlightingFeature` to highlight and scroll to a `DataTable` row
- ddcdd12: added `rowIntentFeature` to give `DataTable` rows the selected color
- d2eca69: added `selectionBehavior` to `DataTable` for row clicks that run actions
- 882b1b2: added TanStack Table v9 support to `DataTable`
- 302ba76: release dialogkit to stable
- db4dc05: added `mask` to `Listbox` to fade scrolled edges; on in `Menu` and `Select`

### Patch Changes

- 0b68233: fixed `AlertDialogHeader` crashing on React 16 and 17 without `addonBefore`
- a2121e2: fixed `Avatar` initials missing after quickly removing `src`
- 5dfe14b: kept the color of selected table rows on hover
- 4a9d271: fixed single click opening unselectable `DataTable` rows
- 60d2005: fixed `DataTable` with a TanStack Table v8 table not updating `DataTableBody` and other parts passed in as `children` from outside the component that calls `useReactTable`, such as after sorting
- 3875a70: updated dependencies to their latest compatible versions
- dd949be: updated dependencies to their latest compatible versions
- 1aea18f: updated dependencies to their latest compatible versions
- 9019f6c: resolve `dialogkit.confirm()` with `false` when its dialog is removed
- 9082d67: name `useDialogKit` in its error outside a managed dialog
- 1a3d9b3: added `collisionBoundary` prop to `PopoverContent`
- c1bff78: fixed option misuse errors missing from published builds
- 3483346: fixed `SortableItem` showing the grab cursor despite having a `SortableHandle`
- c9a7629: made labelled `Table` and `DataTableBody` a named region
- 7041e07: added unstable `Tree` with context menu actions
- Updated dependencies [3875a70]
- Updated dependencies [272e98f]
- Updated dependencies [fdad899]
  - @optiaxiom/globals@3.1.1
  - @optiaxiom/icons@1.13.0

## 3.6.1

### Patch Changes

- f26a4ce: documented that `Kbd` `mod` shows ⌘ on macOS, Ctrl elsewhere
- e6359c7: documented `Link asChild` with a `<button>` for non-navigating actions
- 85378f5: documented closing a controlled `Menu` from `execute` with `dismiss`
- 7a69e32: fixed Ctrl+click opening `Menu` links in a new tab
- f618400: documented how `Menu` links behave when `execute` is set
- 3a96676: documented keeping server-ranked `Menu` results in order
- a9830fc: documented passing `icon` to `MenuTrigger` for icon-only triggers
- 31caf2c: documented `Spotlight` for global search and Cmd/Ctrl+K palettes
- 496529a: fixed `Spotlight` calling `onOpenChange` once per trigger on Cmd/Ctrl+K
- a7d37b6: added `disableHotkey` prop to `Spotlight`
- 6358d9e: fixed `SpotlightTrigger` without children rendering an empty label
- b809072: fixed `SpotlightTrigger` ignoring `asChild` and `icon`

## 3.6.0

### Minor Changes

- 1c7f76c: added `empty` prop to `DataTableBody` for empty states
- d6996ee: added `showCount` to `Field` for a character count
- 277bb9e: added `Locale` dictionaries to `AxiomProvider` `locale` for built-in labels
- 733d03c: added `minH` prop for `0` and `auto` min-height
- 5378b83: added German, Spanish, French and Japanese `Locale` entry points

### Patch Changes

- 7b0fd5d: documented accessibility of `Field` `info`, `VisuallyHidden`, `DataTableCheckbox`, `Button` `loading`
- e703522: bundled `@dnd-kit` so consumers no longer install it
- abadc11: threw a descriptive error for an unknown Button `appearance`
- d89a42e: set `aria-busy` on loading `Button`
- 7a677b6: stopped animation frame callbacks running after unmount
- 6990d34: named `CardCheckbox` and `DataTableCheckbox` from a consumer `aria-label`
- d44e445: stopped timeout callbacks running after unmount
- ba56e9e: fixed menu options with `visible: undefined` being hidden
- 94f2729: stopped `DataTable` arrow keys selecting unselectable rows
- 7295050: hid DataTable column resize handles from screen readers
- 446bed3: documented `DateInput` `min`/`max` format for each `type`
- 43a091e: stopped `DateInput` crashing on click or typing in jsdom
- 3463df8: capped year at 4 digits in `datetime-local` `DateInput`
- f45b404: documented that `Calendar` and `DateRangePicker` values use local time
- e7f0334: restored focus when a conditionally rendered Dialog or AlertDialog closes
- 683f82b: removed hidden empty title and description from `Dialog` and `Menu`
- 23a5c05: closed dismissed dialogs on a custom `dialog.kit`
- c3cd8cc: pointed Dialog at guidance for third-party overlays
- 237eede: renamed `Field` `info` button to "More information"
- 52f1c31: fit popover, menu and select content to narrow viewports
- 3e6da8e: lowered focused control z-index so it stays below app UI
- 87f6e42: documented `value` and `checked` props on form controls
- 164e9af: wired `InlineInput` to `Field` label, description and error
- 766de70: fixed `InlineInput` crashing under jsdom
- 21a0f29: threw a descriptive error for an unknown `Alert`, `Banner` or `Toast` `intent`
- a79be3c: fixed `Select` value changes throwing in jsdom tests
- 4d1c296: documented that `Menu` and `Select` groups are identified by `label`
- ae4224b: renamed the "Opal suggestion" label to "Mark suggestion"
- 75fea92: allow keyboard navigation to disabled `Menu` and `Select` items
- d3326be: warned on duplicate `Menu` option keys and stopped hover crash
- eadadc5: clarified that Menu `size` only applies from the `sm` breakpoint
- 6067c81: keep submenu filter text when options refresh
- a09a8d2: set `aria-current="page"` on active `NavItem`
- 9663963: restored focus to the opener of a dialog opened from another dialog
- da0ff08: fixed `Select`, `SearchInput` and `DateInput` missing react-hook-form defaults
- 550abae: treat `selected` and `checked` set to `undefined` as unset
- 1fc2f8d: clear Pagination's animation timer on unmount
- e96c406: rendered `Pill` label as a `span` instead of a `p`
- 6967129: removed 120px minimum width from `PopoverContent`
- 1dadf17: pinned Radix dependencies to their latest React 17-compatible release
- 472efe0: stopped components crashing without `scrollIntoView` or `ResizeObserver`
- 1896668: documented deselecting the active item in single `SegmentedControl`
- 21a1e5f: documented `Select` empty-value option as the "none" choice
- d7c5091: move focus to `SelectTrigger` on form validation and `ref.focus()`
- 601ec05: fixed `SelectTrigger` ignoring `aria-label` outside `Field`
- 425290b: focus `SelectTrigger asChild` from its `Field` label and on `defaultOpen`
- 45fb58a: forward `ref` on `SelectTrigger` to the trigger button
- 0206f4e: showed Select's required validation message at its trigger
- 9266661: `Sortable` announces items by name and position; items accept `{ id, label }`
- c7333c4: fixed `Sortable` crashing on React 16 and 17
- 6b005b8: noted how to align `TableHeaderCell` content
- 6c51162: fixed controlled `Tabs` calling `onValueChange` twice per click
- 733b5e9: pointed `Text` and `Heading` docs to `fontSize` for font size
- 3308a7b: keep toasts with an action open 1.5× longer
- 8175907: made new toasts clickable in tests without CSS
- b30cc09: document when not to use a toast
- 6e00ea4: let browser tests click `Checkbox`, `Radio` and `Switch` inputs directly
- c388672: noted scroll-container inset for `Checkbox` and `RadioGroup`
- 3d77c4d: noted that `Tooltip` triggers must be keyboard focusable
- a768918: noted when to use `Popover` over `Tooltip`
- 48fc607: fix visually hidden content stretching dialogs and scroll containers
- cf4efc4: warn in development when an option sets `disabled`
- Updated dependencies [9663963]
- Updated dependencies [1dadf17]
- Updated dependencies [87bfa90]
  - @optiaxiom/globals@3.1.0

## 3.5.1

### Patch Changes

- c1f6dfb: showed a focus ring on scrollable `Table`
- 7e8a5e2: made `Table` a Tab stop only when it scrolls

## 3.5.0

### Minor Changes

- 373b5ea: added `minW` prop for `0` and `auto` min-width
- 3e9ec7a: added per-component entry points like `@optiaxiom/react/button`
- 472f4c0: added `@optiaxiom/react/testing` entry point for `cleanup`
- 2d69894: added responsive values to padding and margin props
- cfe8e3e: made `textAlign`, `fontSize` and `rounded` responsive
- 2d69894: changed `sprinkles()` to return `className` and `style`

### Patch Changes

- c371ded: upgraded `react-day-picker` to v10 to stop loading all of `date-fns`
- 88e4cff: stopped loading every icon in components that render one
- Updated dependencies [1adf1e1]
  - @optiaxiom/icons@1.12.0

## 3.4.3

### Patch Changes

- 7a5b5ac: fixed `Menu` crashing on React 17 in dialog layout

## 3.4.2

### Patch Changes

- 79f6f37: expose virtualized DataTable row and column positions to screen readers
- b322d36: fixed virtualized DataTable columns drifting from their headers
- 33873a3: fixed DataTable keyboard focus lost after scrolling virtualized rows
- ae5e895: added pressed state color to `default-opal` button

## 3.4.1

### Patch Changes

- 80c6349: fallback to `1rem` when `--ax-styles-scale` is undefined

## 3.4.0

### Minor Changes

- 4ea92fb: added `sm` size to `Checkbox` via `size` prop

### Patch Changes

- 7f84fc2: upgrade `@dnd-kit` to 0.5.0
- 97fe107: center `Button` label by default when wider than content
- 2dddb22: start-align `DateRangePickerTrigger` content when wider than content
- 3d80b7d: reorder tall `SortableItem`s by overlap instead of pointer position

## 3.3.0

### Minor Changes

- d192300: added `--ax-styles-scale` to decouple sizing from root font size

### Patch Changes

- 3253285: fixed button, tabs and pill spacing at non-default root font sizes
- 1a12066: fixed form control sizing at non-default root font sizes
- a54951b: fix button border width for certain sm variants
- 3dd6bdc: fixed icon sizes at non-default root font sizes
- be6bc4f: fixed layout sizes at non-default root font sizes
- 85fee59: fixed textarea `maxRows` height with non-default root font size
- Updated dependencies [3dd6bdc]
  - @optiaxiom/icons@1.7.1

## 3.2.0

### Minor Changes

- a7e21ff: added open-state highlight to overlay trigger buttons

### Patch Changes

- fabf5f7: scaled input text with root font size

## 3.1.9

### Patch Changes

- 09a1726: marked `colorScheme` on `Avatar` as deprecated

## 3.1.8

### Patch Changes

- f751816: Fixed Arabic text rendering in the `mono` font stack.
- Updated dependencies [f751816]
  - @optiaxiom/globals@3.0.7

## 3.1.7

### Patch Changes

- 46f3c9a: `DialogHeader` and `DetailsPanelHeader` now vertically center their title against the close button and action addons (`alignItems: "center"`), fixing a latent misalignment that the tighter `Heading` line height made visible.
- c96065a: `Heading` now sets font size and a tighter line height together per level to match the Figma type styles (1: 50px/1.04, 2: 28px/1.04, 3: 20px/1.1, 4: 16px/1.3). To render a level's size under a different tag, use `level` with `asChild` instead of overriding `fontSize`.
- Updated dependencies [55f56fe]
  - @optiaxiom/icons@1.6.0

## 3.1.6

### Patch Changes

- e8fcf32: Added the `bg.message.neutral` color token (light `#F5F6F7` / dark `#3C3D40`), usable via the `bg` sprinkle prop as `bg="message.neutral"`.
- Updated dependencies [e8fcf32]
  - @optiaxiom/globals@3.0.6

## 3.1.5

### Patch Changes

- f211b2a: narrowed the `formatRange` prop type on `DateRangePickerTrigger` from `Intl.DateTimeFormat["formatRange"]` to `(startDate: Date, endDate: Date) => string`. The component only ever calls the formatter with two `Date` values, so the previous type exposed an unnecessarily wide surface (`number | bigint | Date | Temporal` inputs) that the component never uses.
- Updated dependencies [0b899f1]
  - @optiaxiom/icons@1.4.0

## 3.1.4

### Patch Changes

- f76edf6: Removed the internal `addon` prop from the public `Button` type. It is set internally based on leading/trailing content and was never meant for consumers.

## 3.1.3

### Patch Changes

- 3f28c49: fix font name in button

## 3.1.2

### Patch Changes

- 01df15a: Added a `locale` prop to `AxiomProvider` (a BCP-47 language tag, e.g. `"fr-FR"`) to override the locale used by date/time components. Previously `Calendar`, `DateRangePicker`, `Clock`, and `Time` always localized to the browser locale with no way to configure it; now their captions, weekday headers, month/year grids, week start, range text, AM/PM labels, digit numbering system, and timezone label follow the provided locale. When omitted, behavior is unchanged and still follows the browser locale.
- 13068ed: Fixed large primary `Button` reserving extra left padding when it has no leading icon. The tightened left padding now only applies when an icon or addon precedes the label.
- 89a3864: remove the unused root CommonJS shims (`@optiaxiom/globals/fonts.js` and `@optiaxiom/react/unstable.js`) — these subpaths resolve through the package `exports` map, which every supported bundler and Node version honors
- bb2c17e: fix large primary button padding
- e323505: move `RichTextEditor` to its own entrypoint so importing from the main barrel no longer pulls in `@tiptap/*`. Consumers who don't use the editor no longer need the tiptap peer dependencies (now marked optional). Import the editor via `import { RichTextEditor } from "@optiaxiom/react/editor"`. Also corrected the `@optiaxiom/react/css-runtime` CommonJS export to point at the file that is actually built.

  `ax-rich-text-editor` is removed from `@optiaxiom/web-components` for now while the editor lives behind the dedicated entrypoint.

- 4497398: fix `Time` crash when `date` is `undefined`, `null`, or an unparseable string — these now render nothing instead of throwing
- Updated dependencies [89a3864]
  - @optiaxiom/globals@3.0.5

## 3.1.1

### Patch Changes

- 99e3026: update heading styles to match figma

## 3.1.0

### Minor Changes

- d315b08: localize `Calendar`, `DateRangePicker`, and `Clock` to the browser locale (via `navigator.language`) instead of always rendering in English

### Patch Changes

- 93803f0: render the inverted icon box for `primary-opal` Button with a start-positioned icon, matching `primary`; end-positioned icons no longer render the inverted box
- 36db22c: fix `Button` loading spinner being invisible on `primary` buttons in dark mode by inheriting the button text color, and add a `current` appearance to `Spinner` that follows `currentColor`
- f85648a: `Kbd`: allow inheriting text color so keys can stay readable on colored button backgrounds.
- Updated dependencies [7ea057e]
  - @optiaxiom/globals@3.0.4

## 3.0.7

### Patch Changes

- 911943d: fix padding/radius for large primary button
- a09a06d: Make the `primary-opal` button appearance render identically to `primary` for backward compatibility.
- 39c5233: Make the `Progress` `intent="opal"` render identically to `intent="primary"` for backward compatibility.
- b7ac0ae: update alert opal gradient
- 5979389: fix range fill color
- aa1d14d: Update the inlined Opal icon image (used by the `Alert` opal intent and the `fallback="opal"` avatar) to the current Opal orb artwork.

## 3.0.6

### Patch Changes

- 4ae4453: add z-index for opal ring to show up properly

## 3.0.5

### Patch Changes

- b34b30c: fix outline-opal padding
- 5d8c33b: fix heading weights
- e378608: fix toggle button default pressed state text color
- d53eb35: add contrast outline around primary controls
- 3df4ade: use static colors for hover/pressed state of calendar day buttons
- Updated dependencies [301ce17]
- Updated dependencies [d53eb35]
  - @optiaxiom/icons@1.2.0
  - @optiaxiom/globals@3.0.2

## 3.0.4

### Patch Changes

- 4dcd9c5: Refine the opal `Button` variants. The `outline-opal` ring is now an animated
  holographic texture rendered on a pseudo-element so it can grow outward on hover
  without layout shift, and small non-icon opal buttons use a full (pill) radius.
  Separately, loading buttons now keep the standard offset focus ring instead of
  falling back to the browser default.
- 7d5c873: Debounce `onInputValueChange` on `PillMenu` by 300ms.
- 5208f93: Improve `RichTextEditor` content styling to match the rest of the design
  system. Headings, body text, lists, blockquotes, and code now follow the
  same typography, color, and vertical rhythm as `ProteusMarkdown`, and
  tables render as a bordered, rounded block with row dividers (the table
  extensions are now enabled). Paragraph and list-item spacing is also
  fixed so blocks no longer collapse together.
- 8cf18e7: Fix `RichTextEditor` overflow when a constrained height is set. The outer
  container is now a flex column with `overflow: hidden`, and the inner
  content area scrolls on its own — so the toolbar stays pinned at the top
  while the editable region scrolls inside.

## 3.0.3

### Patch Changes

- 14c481e: add RichTextEditor component (Tiptap-based WYSIWYG editor) to @optiaxiom/react
- 1ce9d81: update table header font size
- d642d44: add ProteusRichTextEditor wrapper that binds the RichTextEditor into the Proteus document form-data context, renderable via `$type: "RichTextEditor"`
- fe13695: update badge padding
- 56497cc: fix primary disabled button icon color
- fbf4855: update browserslist db
- 992917f: update browserslist db
- fa0e6f0: Respect the `disabled` prop on `Input` and `Textarea` for the AI suggestion
  manual trigger. When the field is disabled, the Opal suggestion button is now
  disabled too instead of remaining clickable.
- Updated dependencies [fbf4855]
- Updated dependencies [992917f]
  - @optiaxiom/globals@3.0.1

## 3.0.2

### Patch Changes

- 9625e6f: Clarify in `Menu`'s documentation that it is not a form control (no `value`/`onChange` or `Field` integration) and that there is currently no built-in filterable single-select form input. This helps when choosing between `Menu` (filterable) and `Select` (form control) for a single-select field.
- bc01b23: Clarify the descriptions of the `flex`, `gridTemplateColumns`, `gridColumn`, `gridAutoRows`, and `transition` style props, where the accepted value does not obviously map to its CSS intent. For example, `flex="none"` now documents that it neither grows nor shrinks (the replacement for `flex-shrink: 0`), and `gridTemplateColumns` documents that the value is the number of equal columns. These flow to IDE hovers, generated docs, and the MCP.

## 3.0.1

### Patch Changes

- 5a2c623: default input to always be visible for PillMenu

## 3.0.0

### Major Changes

- 9657e42: Migrate component styles to v3: button, input controls, typography, calendar, tab, badge, sidebar, table, headings, and layout. Alpha components now use warning badges.
- ee1ccc2: Update design tokens to v3 for the rebrand — colors, border radius, fonts, and pill tokens.

### Minor Changes

- f597c7d: Replace icon usage with Material/Google icons; support Font Awesome icons in Button.

### Patch Changes

- Updated dependencies [ee1ccc2]
  - @optiaxiom/globals@3.0.0

## 1.9.37

### Patch Changes

- 36e49a8: add value prop to PillMenu for independent control of selected pills

## 1.9.36

### Patch Changes

- ba73551: add present_files story for proteus

## 1.9.35

### Patch Changes

- d6cf2ba: Add multi-file upload support to the file upload component, replace the required flag with minimum and maximum file count, let map flatten nested results, and have the file list remove handler pass the file item instead of its index.
- 2c372f4: Add `manualSuggestion` flag to `unstable_SurfaceProvider`. When set, `Input` and `Textarea` skip the keystroke-debounced `track({ changed })` and instead render an Opal trigger button that fires `track({ requested, value })` on click and shows a loading spinner while pending. The next value-suggestion that arrives is auto-accepted silently.
- Updated dependencies [2c372f4]
  - @optiaxiom/globals@1.1.12

## 1.9.34

### Patch Changes

- 68388a3: fix auto menu alignment limit

## 1.9.33

### Patch Changes

- 73bf7d0: more intelligent default menu alignment
- 3bae10a: only show search by default if more than 6 selectable items

## 1.9.32

### Patch Changes

- a9357b8: add package.json self-reference exports to packages
- Updated dependencies [a9357b8]
  - @optiaxiom/globals@1.1.11

## 1.9.31

### Patch Changes

- 8aa5788: fix button type for file upload button

## 1.9.30

### Patch Changes

- df00f36: add file list component to FileUpload

## 1.9.29

### Patch Changes

- b459535: truncate long toast title text to 2 lines

## 1.9.28

### Patch Changes

- bf96c0a: fix react-table peer deps version

## 1.9.27

### Patch Changes

- 7c51620: fix data table scroll indicator on element resize
- babaea0: fix Select and Menu downshift getItemProps usage

## 1.9.26

### Patch Changes

- ff7bdef: use css custom property to set icon size
- 4de6dc5: update dependencies
- e5340fe: inline material icon logic in icons package
- Updated dependencies [4de6dc5]
  - @optiaxiom/globals@1.1.10

## 1.9.25

### Patch Changes

- 0fd224c: expand and include exact shape of select/menu options
- c04d42e: document required sub-components for Menu and Select

## 1.9.24

### Patch Changes

- 83105d7: fix icon swipe animation

## 1.9.23

### Patch Changes

- 29f5e2a: fix icon size and fetch icons directly

## 1.9.22

### Patch Changes

- 2721b28: fix select focus visible state detection

## 1.9.21

### Patch Changes

- 1c8a580: allow setting max-height on image

## 1.9.20

### Patch Changes

- 1d45d77: add AskAgentInput story

## 1.9.19

### Patch Changes

- 52c9599: replace input with inline input

## 1.9.18

### Patch Changes

- 3faa23b: split proteus into separate package
- c2e3650: export a css entry point

## 1.9.17

### Patch Changes

- 440c848: allow lineClamp on CardHeader
- 5f2ee1e: add Choice/ChoiceGroup components
- 1d23b19: add Avatar and IconCalendar
- 4c02bb6: add getter and formatter to chart and table
- 29fba58: add separator to Map
- 950059e: add cards to proteus

## 1.9.16

### Patch Changes

- 6ae0521: design feedback for proteus image

## 1.9.15

### Patch Changes

- 782c1d2: allow lineClamp support on DialogHeader
- 9aa36e6: contain scrolling within listboxes
- 6c92108: add support for line charts
- 517da0b: restrict height of sub menus
- b90a6e6: design feedback for proteus image
- 3cbd2cc: export internal proteus components
- b162371: match chart design with figma
- 8b1ada3: allow formatting ProteusValue results
- a96f6b9: add ProteusZip to merge arrays

## 1.9.14

### Patch Changes

- e238236: fix resolving nested props for Action

## 1.9.13

### Patch Changes

- d00d3b3: fix resolving props for time component

## 1.9.12

### Patch Changes

- 342150d: fix allowing dynamic values for download action

## 1.9.11

### Patch Changes

- ba50ffb: add download action to proteus spec
- 70f5ab8: allow arbitrary values for any props
- f605a85: add experimental Time component
- 095e212: clamp proteus title
- b20303f: manually handle image download

## 1.9.10

### Patch Changes

- 8b91bab: show loading spinner for proteus image

## 1.9.9

### Patch Changes

- 6ee2850: allow omitting appName from proteus document

## 1.9.8

### Patch Changes

- ce28a38: fix Box passing style={undefined} via Slot when asChild is used

## 1.9.7

### Patch Changes

- 2295835: Add ProteusDataTable and ProteusChart components for rendering data tables and charts in Proteus documents
- b5b9d5b: add badge and allow nodes in title for proteus

## 1.9.6

### Patch Changes

- ab3c6b1: allow handling nested data change in proteus

## 1.9.5

### Patch Changes

- 257ad48: replace zod with @cfworker/json-schema in proteus
- de98c09: remove Proteus prefix from component names

## 1.9.4

### Patch Changes

- def4427: revert border radius and spinning gradient for primary opal button
- fdc8cc5: Add declarative conditional rendering with Proteus.Show and Proteus.Value
- cf8e510: Support both 12-hour and 24-hour time formats based on locale
- 1d09b9b: Rename Block Document to Proteus Document

  All Block-related components, types, and discriminator values have been renamed to Proteus:

  - `BlockDocumentRenderer` → `ProteusDocumentRenderer`
  - `BlockAction`, `BlockField`, `BlockGroup`, `BlockHeading`, `BlockImage`, `BlockInput`, `BlockLink`, `BlockRange`, `BlockSelect`, `BlockSelectContent`, `BlockSelectTrigger`, `BlockSeparator`, `BlockText`, `BlockTextarea`, `BlockCancelAction` → `ProteusAction`, `ProteusField`, `ProteusGroup`, `ProteusHeading`, `ProteusImage`, `ProteusInput`, `ProteusLink`, `ProteusRange`, `ProteusSelect`, `ProteusSelectContent`, `ProteusSelectTrigger`, `ProteusSeparator`, `ProteusText`, `ProteusTextarea`, `ProteusCancelAction`
  - Discriminator values: `"Block.Document"` → `"Proteus.Document"`, `"Block.Action"` → `"Proteus.Action"`, etc.
  - Types: `BlockDocument`, `BlockElement`, `BlockNode`, etc. → `ProteusDocument`, `ProteusElement`, `ProteusNode`, etc.

  This is an unstable API exported from `@optiaxiom/react/unstable`.

- f191003: Add support for rendering images in block documents.

## 1.9.3

### Patch Changes

- 4f5c164: add new xl box shadow token
- f64af15: add focus-visible visual indicator to highlighted menu/select items
- 80d8175: set calendar week start based on user locale
- Updated dependencies [4f5c164]
  - @optiaxiom/globals@1.1.9

## 1.9.2

### Patch Changes

- 1fe0a39: add app icon, name, title to block document

## 1.9.1

### Patch Changes

- e03dc3a: allow passthrough of additional properties in block schemas
- 1383009: allow single-click to trigger primary action on non-selectable rows
- 5212103: fix disclosure chevron direction

## 1.9.0

### Minor Changes

- 15a57c3: Rename Flow Document to Block Document

  All Flow-related components, types, and discriminator values have been renamed to Block:

  - `FlowDocumentRenderer` → `BlockDocumentRenderer`
  - `FlowAction`, `FlowField`, `FlowGroup`, `FlowHeading`, `FlowInput`, `FlowText`, `FlowTextarea`, `FlowCancelAction` → `BlockAction`, `BlockField`, `BlockGroup`, `BlockHeading`, `BlockInput`, `BlockText`, `BlockTextarea`, `BlockCancelAction`
  - Discriminator values: `"Flow.Document"` → `"Block.Document"`, `"Flow.Action"` → `"Block.Action"`, etc.
  - Types: `FlowDocumentElement`, `FlowElement`, `FlowNode`, etc. → `BlockDocumentElement`, `BlockElement`, `BlockNode`, etc.

  The `BlockDocumentRenderer` component supports:

  - Layout with Block.Group (flexDirection, gap)
  - Typography with Block.Heading and Block.Text
  - Form inputs with Block.Field, Block.Input, Block.Textarea
  - Actions with Block.Action and Block.CancelAction
  - Blocking and readonly modes
  - Controlled component pattern with external state management
  - Runtime validation with Zod schemas and graceful degradation

  This is an unstable API exported from `@optiaxiom/react/unstable`.

## 1.8.8

### Patch Changes

- b1b8372: show field info tooltips immediately without delay

## 1.8.7

### Patch Changes

- 437d1da: clear surface context inside menu filter
- 219adb9: rename collection surface to group and only track property surfaces
- 06e97ce: remove pinned column borders
- Updated dependencies [437d1da]
- Updated dependencies [219adb9]
  - @optiaxiom/globals@1.1.8

## 1.8.6

### Patch Changes

- db27dd2: track previous value for changed interactions
- 4a53fac: sync fg.disabled color token with figma
- Updated dependencies [db27dd2]
- Updated dependencies [4a53fac]
  - @optiaxiom/globals@1.1.7

## 1.8.5

### Patch Changes

- c1d106a: allow storing value with surfaces
- 30c5639: send list of surfaces in track call
- Updated dependencies [c1d106a]
- Updated dependencies [30c5639]
  - @optiaxiom/globals@1.1.6

## 1.8.4

### Patch Changes

- de98adf: allow dismissing a suggestion toast
- Updated dependencies [de98adf]
  - @optiaxiom/globals@1.1.5

## 1.8.3

### Patch Changes

- 040b277: fix slider cursor when scrubbing
- 6e437d4: ability to show suggestions in a toast
- Updated dependencies [6e437d4]
  - @optiaxiom/globals@1.1.4

## 1.8.2

### Patch Changes

- 4e5bd25: rename SuggestionAlert component and export them
- Updated dependencies [924c0d2]
  - @optiaxiom/globals@1.1.2

## 1.8.1

### Patch Changes

- 9d17d05: fix double onValueChange trigger in Select
- abe4a56: allow details on select options
- 13d584c: allow priority on select option groups
- 055f753: integrate app companion
- 97d1477: refactor PillMenu design to match figma
- Updated dependencies [055f753]
  - @optiaxiom/globals@1.1.1

## 1.8.0

### Minor Changes

- 9e29cf8: add Group component and deprecate Flex

### Patch Changes

- ef81815: allow height changes in virtualized datatable row
- ae51b5d: Add disabled pill support to PillMenu
- b386822: fix extracting style prop in extractBoxProps
- 46a92b2: handle cases where field info is present on grey bg
- 9bc57a6: allow fixed column sizes in DataTable
- 59e2832: fix textarea resize in safari
- 50eea00: add shadows to scrollable tables

## 1.7.13

### Patch Changes

- 75b4e29: add metadata to components and improve the docs

## 1.7.12

### Patch Changes

- ddaad2c: add range component
- d953f11: handle scroll locking when menu is used within a modal
- 2fd2dac: allow disableHoverableContent prop on Tooltip

## 1.7.11

### Patch Changes

- f89c0c2: update readonly and disabled input colors to match figma

## 1.7.10

### Patch Changes

- a5ae472: fix overflow scroll issue with visually hidden elements

## 1.7.9

### Patch Changes

- 5cd6d9d: set maxW on TooltipContent itself
- e407698: allow selecting text in menu filter
- b18c6f9: date input improve invalid date handling

## 1.7.8

### Patch Changes

- 520c3a8: optimize table rendering when switching to virtualization
- 83e6cd8: use row and column ID for virtualization item keys

## 1.7.7

### Patch Changes

- fbf8bdc: fix detecting sortable/resizable columns
- 787b947: show tooltips on calendar nav buttons

## 1.7.6

### Patch Changes

- 6848710: add HoverCard component

## 1.7.5

### Patch Changes

- 6c7df42: allow setting placeholder date/time for DateInput

## 1.7.4

### Patch Changes

- 757c438: support expandable rows in DataTable
- debea5c: allow asChild composition of DisclosureTrigger
- c84cdf0: add flex none in avatar to avoid shrinking in flex layouts

## 1.7.3

### Patch Changes

- ea1b90f: fix focus scope to not auto focus on mount/unmount

## 1.7.2

### Patch Changes

- 3815ff9: add flex none in badge to avoid shrinking in flex layouts
- 45ded70: handle focus trap via FocusScope in ModalLayer

## 1.7.1

### Patch Changes

- ac74aed: animate primary opal button bg

## 1.7.0

### Minor Changes

- a3d4c65: move modal context to globals package

### Patch Changes

- 8c676a2: enable asChild by default in TableAction and DataTableAction
- 2ad1d52: add cleanup method for globally managed elements
- Updated dependencies [a3d4c65]
  - @optiaxiom/globals@1.1.0

## 1.6.9

### Patch Changes

- 100491d: allow simpler API for dialogkit.confirm method
- 74979dd: allow light dismiss of spotlight and menu dialog
- bdb3768: use top row alignment for listbox item

## 1.6.8

### Patch Changes

- 39a0139: allow configuring dialogkit store

## 1.6.7

### Patch Changes

- 73b542a: update dependencies
- c684075: add a modal manager
- 4ed6b33: fix detail grow/shrink for menu items
- 6eb3aa8: add secondary opal button appearance
- 5f27edb: allow external links in menu items
- f70f6a2: fix gap for tanstack virtual
- 200282d: disable light dismiss of dialogs by default

## 1.6.6

### Patch Changes

- 842dd28: use stable useControllableState setter in date range picker

## 1.6.5

### Patch Changes

- 166b18e: better detection of valid drag sources

## 1.6.4

### Patch Changes

- 0f59865: allow easily selecting month/year from calendar picker
- 138dc95: fix handling space to select for links
- 267cb13: add mod modifier to kbd component

## 1.6.3

### Patch Changes

- 1574d8f: handle readOnly state of DateInput
- b321bba: allow react node in menu item detail
- 0d99111: fix pinned cell background of selected rows

## 1.6.2

### Patch Changes

- 6d894e0: sticky dropzone overlay position
- 5326a90: allow url dropping and sticky dropzone in FileUpload
- 1434017: update PillMenu icon
- c148884: add AuthProvider and fetch file in FileUpload
- Updated dependencies [c148884]
  - @optiaxiom/globals@1.0.10

## 1.6.1

### Patch Changes

- 8ba9cbe: easily allow selecting single date range
- 88f5a36: restrict badge width to fix shape for narrow content
- 7ed9442: update dependencies
- Updated dependencies [7ed9442]
  - @optiaxiom/globals@1.0.9

## 1.6.0

### Minor Changes

- c6885f2: release Card to stable
- 29936a1: release Menu component
- 0097e73: truncate button label
- fa02fbf: release Breadcrumb to stable

### Patch Changes

- 5c62008: hard-code dark mode colors for opal gradient
- 07ddded: rename Aside to DetailsPanel
- c629797: always show tooltip trigger
- 9ed0238: remove default alert icon from AlertDialog
- 1071abf: allow dropzone overlay
- 75189c3: add PillMenu component for showing selected items as pills

## 1.5.12

### Patch Changes

- 248edc5: fix textarea scrollbar for manual resize

## 1.5.11

### Patch Changes

- d2ae123: improve menu open performance
- a0996f4: allow disclosure to always be present in DOM
- 4e6b3e0: directly render PopperAnchor
- a45b96a: shake alert dialog when trying to dismiss with overlay

## 1.5.10

### Patch Changes

- b29374e: ability to skip ranking menu items by search score
- 8c2a990: provide inputValue context to item addons and description
- ef1260f: fix command scroll into view behavior
- 097f483: allow breadcrumb buttons
- 64815f7: fix menu item selection

## 1.5.9

### Patch Changes

- dd91307: fix sidebar non-collapsible group label alignment
- 49bcc16: do not highlight selected item in Menu
- 5fc6839: allow minW on MenuContent
- c2df343: keep toasts positioned correctly on scroll lock
- 988276e: add FileUpload component
- 499c1d1: fix overflow for maxRows and auto sizing textarea
- 0d10b31: allow loading spinner inside menu input
- 8a15bf0: implement scoring for menu filter
- 43a55fd: fix default spinner vertical alignment
- 11045dd: fix DialogForm scrolling

## 1.5.8

### Patch Changes

- 1b15ce5: remove default justify-content from Flex
- 5bdbc83: apply autoprefixer postcss plugin
- fa12c0e: disable selection of text inside badges
- 85d7236: allow switch toggle inside menu items
- 6878839: fix moving focus while popover is closing

## 1.5.7

### Patch Changes

- 45a597b: fix switch hover color

## 1.5.6

### Patch Changes

- 5f1462b: simplify Sortable API
- a6afa73: rename toast "type" property to "intent"
- fdeaaad: fix menu dialog aria-labels
- fd5c164: a11y fixes
- c6f3e31: add opal variants to components
- 7150d90: fix nested TransitionGroup closing
- 511d99c: manually scroll selected item into view after mount
- Updated dependencies [a6afa73]
  - @optiaxiom/globals@1.0.8

## 1.5.5

### Patch Changes

- 292edd1: simply remove TooltipTrigger when tooltip is disabled or empty
- fa86de1: allow composing tabs trigger using asChild
- eb9f70a: update dependencies
- 3a6bd09: improve focus bookmark managing via focusin events
- 4383f8a: add SortableList component for multiple lists
- Updated dependencies [eb9f70a]
  - @optiaxiom/globals@1.0.7

## 1.5.4

### Patch Changes

- dc144d1: fix module federation usage for AxiomProvider
- Updated dependencies [dc144d1]
  - @optiaxiom/globals@1.0.6

## 1.5.3

### Patch Changes

- d227776: improve link handling in menu
- a69ba32: fix breadcrumb item rendering

## 1.5.2

### Patch Changes

- bf7deca: revert breadcrumb to more structured/configurable API
- ddd25e3: restrict min-height of calendar when inside popover placed on top
- 55fe331: rename menu link prop to href
- d0004a1: use onPointerMove to disable tooltip trigger
- bfd8dca: fix table action focus on initial render

## 1.5.1

### Patch Changes

- ee1b30f: remove minW from submenu popover
- 0c2e4d5: remove minW=trigger from all popovers except Select
- b14e956: freeze children when closing TransitionGroup
- 7a6ca33: automatically restore focus back to menu from nested dialog

## 1.5.0

### Minor Changes

- b56b4cb: add basic Sortable component
- 9ce9ed9: refactor Card to simplify API

### Patch Changes

- 95ffd99: add DataTableAction for primary/secondary actions
- 68adb62: rename Link overlay prop to cover
- 5bf9b5d: add priority to menu items
- e1da995: update dependencies
- 48373ac: bump down indicator size for today on calendar
- d9ea02b: forward non style/sprinkle props to inner table instance
- 9cb019b: allow packages to work in legacy CJS environments
- f0eeb7a: add DataTableLabel to label rows for a11y
- d22bb5a: allow whole row to be selectable in DataTable
- 4e1ffa0: handle line-clamp for tooltip clipping detection
- ffde537: rename inputVisible prop to make intent clearer
- 6f7f5aa: allow generating sub options based on context
- 61af1a9: add onValueChange prop to input
- 0fca0f9: simplify transition types
- Updated dependencies [e1da995]
- Updated dependencies [9cb019b]
  - @optiaxiom/globals@1.0.5

## 1.4.5

### Patch Changes

- f440bca: fix regression from portal refactor
- f04c828: allow configuring NavGroup to be collapsible
- 01ce4f5: remove max-height restriction from menu content
- 29a2bf1: handle SubNav item not having icon
- 51b6275: add danger intent to menu items

## 1.4.4

### Patch Changes

- e10b393: use resize observer to minimize layout shift
- 5185772: add aria attributes to support virtualized listbox

## 1.4.3

### Patch Changes

- caa7d34: fix detecting group/separator options in ListboxItemized

## 1.4.2

### Patch Changes

- 4e0c2cc: provide dismiss context to execute method
- 0116466: correctly override pointer props
- d680428: prevent command input from losing focus

## 1.4.1

### Patch Changes

- 1df8b2b: make portal context optional
- 4e64ba7: calculate correct flex ratio of columns
- 1bb3b18: use skeleton loader in menu and select

## 1.4.0

### Minor Changes

- 9b3d39b: move Select to stable
- 5b87c01: move DateInput and DateRangePicker to stable

### Patch Changes

- c2a4488: export Cover component
- b00fa51: gracefully handle rendering inside shadow DOM
- e7ceafb: remove DatePicker component
- be44c98: allow filtering submenus
- f1db7c0: use unique key for sub option in menu search result
- 9d6f0bf: move Table and DataTable out of alpha
- 913b147: fix initial highlight index
- 55ed612: fix downshift web-components exports
- c15a05b: hide nested menu on scroll
- d142cc5: improve detection of addon click in input

## 1.3.6

### Patch Changes

- 1641315: change initial input visible logic
- a5821cb: fix handling submenus
- fca0e16: show group separator for first and last item

## 1.3.5

### Patch Changes

- e7be803: do not reset highlight when mouse leaves menu

## 1.3.4

### Patch Changes

- 39ca264: do not remove UA buttons/icons from inputs by default
- 4905016: export DataTableHeaderCell for internal usage

## 1.3.3

### Patch Changes

- 52e9d6d: improve aria-label of select trigger
- 420cb2f: improve collapse/expand a11y for select and menu
- 4caba9c: fix native date picker for firefox
- abaf1fd: update dependencies
- 482601b: fix menu group handling
- 1904635: support truncation in breadcrumb items
- f309e9c: improve date range selection UX
- c448c2f: highlight first item when opening select
- b3db596: replace raw context with radix context util
- 15092c4: prevent nested p tag in tooltip content
- b619bdd: allow toggling select value using arrow right/left keys
- 137920f: do not consider multi select items for initial highlight
- b8fbfe1: improve slot display name
- 2b448c0: exclude disabled items from initial highlight
- 7bc280e: auto close date picker after selection
- Updated dependencies [abaf1fd]
  - @optiaxiom/globals@1.0.4

## 1.3.2

### Patch Changes

- 50fa0b2: fix regular cell width compared to fill cell
- dd4e0a7: fix converting plain min/max date to instant
- 4ab0ba1: disabled menu checkbox should also be disabled
- ca3df93: fix field content alignment
- 1e492ed: hide clear button in date input picker if required

## 1.3.1

### Patch Changes

- 6e2b529: support arbitrary nested menus

## 1.3.0

### Minor Changes

- 594898a: rename Combobox to Menu
- a6e4a2f: refactor Select component options

### Patch Changes

- 8cf742d: display fixed weeks and outside days for date range picker
- 393eab4: refactor combobox to support nested menus

## 1.2.5

### Patch Changes

- 42431fa: handle long text inside disclosure trigger

## 1.2.4

### Patch Changes

- 61afcf3: give avatar children priority as fallback over initials
- ba3f295: simplify setting empty message in combobox
- d6bc27a: add animation for single listbox indicator
- 8cfc861: remove placeholder and value rendering from combobox trigger
- 394b43a: add ability to customize filter for combobox defaultItems
- 754b8e2: set date range end date to end of day in DateRangePicker
- bc00de3: wait for enter animation end before scrolling in virtual list
- b992e6b: show empty state in virtualized combobox

## 1.2.3

### Patch Changes

- be16d0c: collapse portal and toast viewport element
- cd61f1d: fix nested dropdown open state
- b264fff: allow uncontrolled filtering of Command items
- 9a3fd88: rename ComboboxScrollArea to ComboboxListbox
- 4b488b7: observe value of DateInput and SearchInput
- 711d744: add nested dropdown combobox components

## 1.2.2

### Patch Changes

- dd09828: fix dropdown highlight

## 1.2.1

### Patch Changes

- d308d23: set select popover min-width to trigger

## 1.2.0

### Minor Changes

- 3e36dca: refactor item/value Select API
- 855de4a: refactor Combobox selection API
- 6fcd605: simplify Combobox virtualization and also enable in Select component

### Patch Changes

- 64a9519: populate combobox items by default
- eac251d: do not use controlled value for SearchInput
- df7a5cd: support form usage with hidden select
- c9fd619: populate select items by default

## 1.1.3

### Patch Changes

- 26288f8: highlight first selected item in combobox
- 33961d1: prevent selection on space if there is search value
- c3d12fe: close date range picker on selecting end date
- b253d3e: wait for DOM paint before setting presence to true
- 0d74a01: animate closing select popover

## 1.1.2

### Patch Changes

- b62ebc5: use DateTimeFormat to show time zone name
- 1e49827: Add `LabelMenuButton` component
- d7a8d50: allow deselecting values from Select component
- a54216f: fix height of virtualized combobox list

## 1.1.1

### Patch Changes

- 267d678: fix calendar button vertical gap

## 1.1.0

### Minor Changes

- ecd95b4: remove default font-size from Text component

### Patch Changes

- 3533644: update dependencies
- Updated dependencies [3533644]
  - @optiaxiom/globals@1.0.3

## 1.0.3

### Patch Changes

- e020c8f: allow dynamic virtual combobox item height
- 125e586: add time controls to DateInput component
- 9a6460e: use updated design for time controls
- d7fc0d0: incorporate clock into calendar component
- 711f62c: fix returning focus to date input on picker close
- 8e260b3: use correct index when scrolling inside combobox virtual list
- 0323fb3: use full component name in context providers and consumers
- Updated dependencies [0323fb3]
  - @optiaxiom/globals@1.0.2

## 1.0.2

### Patch Changes

- 27bcf70: fix date input date parsing
- e4337d3: fix disabled dates on calendar

## 1.0.1

### Patch Changes

- 2d1c5ad: more strict type check in calendar when setting default month
- Updated dependencies [e48e274]
  - @optiaxiom/globals@1.0.1

## 1.0.0

### Major Changes

- b95fcaa: initial release

### Patch Changes

- f6e25e1: remove invalid align-items values
- 66a3a34: fix sidebar nav group padding
- 47e36be: add flex-start/flex-end to justifyContent
- b03d0bf: remove unused empty sprinkle
- 1961b53: set font-family via css var
- Updated dependencies [f6e25e1]
- Updated dependencies [b95fcaa]
  - @optiaxiom/globals@1.0.0

## 0.13.11

### Patch Changes

- 4070e40: sync disclosure spec with figma
- c2bf8b6: fix button alignment
- ef5a627: fix table pagination layout shifting

## 0.13.10

### Patch Changes

- 38d8169: fix DataTable height and alignment
- 6dd8143: stretch table to fill container
- 576fdf4: add holiday and weekend support to calendar
- 0bf80fe: add DatePicker component
- 219b810: promote secondary nav components to stable
- e04d773: remove redundant Value component part
- d244eec: add DateRangePicker component

## 0.13.9

### Patch Changes

- 6b0470d: add xl size borderRadius token
- 54dae70: fix appending addonBefore in SearchInput
- Updated dependencies [6b0470d]
  - @optiaxiom/globals@0.7.5

## 0.13.8

### Patch Changes

- 873fc41: add page size options and row count
- d9ffa72: fix aria-labelledby overriding in SelectTrigger
- a4816b2: split DataTable into modular parts

## 0.13.7

### Patch Changes

- 0ba2ad8: fix nested ModalLayer usage

## 0.13.6

### Patch Changes

- 89b65db: remove Drawer component

## 0.13.5

### Patch Changes

- be08e41: fix disclosure trigger size
- 0936f3e: pass shard ref to scroll lock

## 0.13.4

### Patch Changes

- 64ef870: fallback to static alt if name is missing
- 83d37e6: add table column resize handle
- 399ce88: fix command placed callback
- 6e292f9: add width constraint for combobox popover
- df58ff5: add stable scrollbar to dialog body
- 343e444: add row selection

## 0.13.3

### Patch Changes

- a2e5ec7: use context to conditionally enable modal layer

## 0.13.2

### Patch Changes

- fc1836f: use before pseudo element in cover component
- 9568546: simplify drawer components
- e1eee45: refactor presence of popovers

## 0.13.1

### Patch Changes

- 9a2f375: allow combobox inputValue to be controlled
- 9b93961: remove Autocomplete component
- ca1124b: add DataTable column virtualization
- 2927b46: fix bg transition on pinned cell hover
- f42c67f: prevent interactions in dropdown while closing
- 4880293: remove duplicate size sprinkle
- f4ce497: tokenize transition durations
- 9e76f6f: set default toast position to top right corner
- 41338b0: add loading spinner to combobox scroll area
- 76f6a1b: reset combobox inputValue on open
- 0fe0c2a: add loading state for DataTable
- 5f6d146: use switch instead of checkbox in dropdown checkbox item
- e33bfa0: Allow clearing values in DateInput component
- a75c7da: add TableActions component for row actions
- e8ef65f: fix z-index containment within DataTable
- a081773: remove pointer events from toast viewport
- e00b0c7: fix ref for downshift items
- 863b3c0: add DataTable row virtualization
- 000d625: add combobox virtualized component
- 48405c3: add back lg size avatar
- Updated dependencies [f4ce497]
  - @optiaxiom/globals@0.7.4

## 0.13.0

### Minor Changes

- c4ecad3: rename variant prop values of Badge
- d6712dd: add 2xs & remove lg size for avatar

### Patch Changes

- 373849f: fix button size in dialog footers
- e937704: split NavGroupContent from NavList
- 544749b: add generic CardActions container
- 9598d35: update dependencies
- 158fad6: fix TransitionGroup return type
- 3dc9a1d: add Layout Component
- 6874fc2: fix setting href when using asChild
- 27f3acd: update font-size tokens
- 97885d5: refactor disclosure trigger implementation
- 4cbfdb2: fix alert/banner height
- 1d83eb0: rename NavGroupLabel to NavGroupTrigger
- 277fcdc: allow disclosure content transition to be configurable
- 9608cc4: remove aria-label as required prop from NavItem
- ce6a82d: swap border.tertiary and border.default
- eefcd44: add dedicated CardLink component
- Updated dependencies [a18bc51]
- Updated dependencies [9598d35]
- Updated dependencies [27f3acd]
- Updated dependencies [ce6a82d]
  - @optiaxiom/globals@0.7.3

## 0.12.3

### Patch Changes

- 38a3b62: create cjs distribution in addition to esm
- Updated dependencies [38a3b62]
  - @optiaxiom/globals@0.7.2

## 0.12.2

### Patch Changes

- 357c579: allow controlling Field label ID from outside
- bbe6784: improve sidebar toggle a11y
- af9edf7: use proper semantic lists in sidebar nav

## 0.12.1

### Patch Changes

- 2ec3675: rename iconOnly prop to square
- 4487b31: add calendar component
- 4d41aef: add ellipsis menu button
- 3cde382: Add `Card` component
- 3776778: use Transition component for disclosure animation
- 6f597ea: update dependencies
- b40b98b: Add `DateInput` component

## 0.12.0

### Minor Changes

- e7ee36c: Add `DropdownMenuCheckboxItem` component
- 24617af: **Breaking:** rename onClose to onDismiss
- 9f7f9cc: split Sidenav to Sidebar and Nav components
- 68dc5ba: remove support for icon prop in Tabs Trigger

### Patch Changes

- 4e0d75a: global font smoothing for code and related elements
- 833b09e: change default button justify to start
- 761d4cd: remove default transition from spinner
- a0c01dd: fix pointer source for command toggle button
- 4f430bf: grab theme layer name from layers object
- 53cfc13: improve filter for client directive files
- 75136da: improve downshift portal patch hook
- Updated dependencies [53cfc13]
  - @optiaxiom/globals@0.7.1

## 0.11.1

### Patch Changes

- c465c02: fix nested dialog backdrop

## 0.11.0

### Minor Changes

- a89a1d0: simplify DialogHeader component

### Patch Changes

- bc60ff6: fix nested dialog scrolling

## 0.10.1

### Patch Changes

- c547001: fix excluding size prop from combobox content

## 0.10.0

### Minor Changes

- e2534f9: rename border.active to border.control
- 38d6abe: simplify Alert component by replacing Title and Description components with children prop

### Patch Changes

- 9cc5cf9: change dialog body to flex display
- 86f3b97: rename extractSprinkles to extractBoxProps and include className
- 8d1ef5a: swap border.default and border.tertiary
- f50650c: fix dialog cancel button default appearance
- a44c1c0: remove default subtle appearance on ToggleButton
- Updated dependencies [e2534f9]
- Updated dependencies [8d1ef5a]
  - @optiaxiom/globals@0.7.0

## 0.9.0

### Minor Changes

- e999878: rename AlertDialogTitle to AlertDialogHeader
- 1105257: use light-dark() instead of custom dark mode selector

### Patch Changes

- 52bae9a: disable hoverable content for all tooltips
- 5948ae8: add virtualization support to autocomplete
- 96a11b5: pass src directly to SidenavAccountItem
- 69eb0c5: add loading state to dropdown menu content
- 9754969: calculate actual offset based on exiting toasts
- b56d9df: handle nested dialogs gracefully
- 5ec189c: bring back disclosure show/hide animation
- cbe5c2e: always include close button in dialog
- 34f791d: remove secondary tabs
- f14a014: replace framer-motion with native html getAnimations API
- Updated dependencies [9754969]
- Updated dependencies [1105257]
  - @optiaxiom/globals@0.6.0

## 0.8.2

### Patch Changes

- c37670a: use border in separator
- 31e70ed: add link overlay variant
- bb62c91: simplify toaster alternative api signature
- 3e21cd2: rename TableHead to TableHeader
- 2fd175f: replace HoverCard with Tooltip in field info
- 4c41023: update dependencies
- Updated dependencies [bb62c91]
- Updated dependencies [4c41023]
  - @optiaxiom/globals@0.5.1

## 0.8.1

### Patch Changes

- c9b39b9: fix disabled state for disclosure trigger
- 4ae62a7: use darker bg color for skeleton

## 0.8.0

### Minor Changes

- 9422670: remove unused design tokens
- 83938c5: remove so many size tokens
- 6ac4c72: remove named spacing scale
- 219c092: move primitive values to sprinkles only
- d06ae5b: rename 5xl size token to 3xl

### Patch Changes

- b282140: Add `FieldLabel` component
- c273c0f: fix container text colors
- Updated dependencies [9422670]
- Updated dependencies [83938c5]
- Updated dependencies [6ac4c72]
- Updated dependencies [219c092]
- Updated dependencies [d06ae5b]
  - @optiaxiom/globals@0.5.0

## 0.7.8

### Patch Changes

- 87999df: use semi-transparent colors for subtle button hovered/pressed states
- c085827: remove value prop type restriction
- b5be74b: inline packages with peer dependency mismatch
- eed6891: allow showing error outline on input without message
- f7e7c62: fix inline input by using innerText
- a376686: fix indicator prop/ref forwarding
- ab999a5: add avatar fallback icons
- 1278fb2: export re-usable modal component
- Updated dependencies [87999df]
- Updated dependencies [ab999a5]
  - @optiaxiom/globals@0.4.4

## 0.7.7

### Patch Changes

- 905dd68: fix scroll lock issue for combobox popover
- 5710f2b: replace tiptap with native contentEditable implementation
- 103a826: respect externals when bundling types
- 6ad0db8: update dependencies
- Updated dependencies [6ad0db8]
  - @optiaxiom/globals@0.4.3

## 0.7.6

### Patch Changes

- c5c7c2f: add react 19 to peer deps
- f7229d8: fix react server component rendering
- Updated dependencies [c5c7c2f]
  - @optiaxiom/globals@0.4.2

## 0.7.5

### Patch Changes

- d3e5ffc: Fix input focus ring issue in `DialogBody`
- 14e4b82: Fix children styling for `ListboxItem` component
- 9aadb2c: fix accessibility issue for `Breadcrumb` component
- b021488: Prevent user from toggling in `AutocompleteTrigger` disabled state
- 6f29cdd: Remove `BreadcrumbSeparator` component
- 41024af: fix scroll lock issue for custom downshift based popovers
- 8682bea: Add maxW for `TooltipContent`

## 0.7.4

### Patch Changes

- 4964984: remove disclosure show/hide animation
- 543e52e: fix rendering dropdown menu items as links
- da92cac: replace Slottable with decorateChildren util

## 0.7.3

### Patch Changes

- 06435c9: patch vanilla-extract sprinkles package

## 0.7.2

### Patch Changes

- 8189ca0: add missing tiptap pm dependency
- 6549588: close tooltips when opening select menu with keyboard

## 0.7.1

### Patch Changes

- 30e738c: sync color tokens with figma
- Updated dependencies [30e738c]
  - @optiaxiom/globals@0.4.1

## 0.7.0

### Minor Changes

- d1aa0a5: consistent Header/Body/Footer component part names

## 0.6.0

### Minor Changes

- 62c2cd7: introduce DialogActions component
- 1ba61e8: introduce DialogHeader component
- 98a24a1: add inline input component

### Patch Changes

- 174d990: fix framer-motion to work with react 17
- 3e97741: refactor drawer components to match dialog anatomy
- 7f0bec1: set default minW to trigger for `Combobox`

## 0.5.4

### Patch Changes

- 6feacb1: fix focus guard for AutocompleteContent
- 56be68c: add `ComboboxGroup`, `ComboboxLabel` component
- 1931c26: re-use framer-motion for animating presence
- 4bf0d74: make SegmentedControl type prop optional
- 3653876: support `intent` in `Progress` component
- fb445c3: remove appearance prop from Heading
- ad90a2e: use cursor pattern in pagination to highlight active item
- c85dfda: fix focus guard for SelectContent
- 74dc8ca: split input component into modular components
- 84e97da: by default pass thru all indicator props to anchor

## 0.5.3

### Patch Changes

- 179132c: keep cloneElement in toast provider for backwards compatibility

## 0.5.2

### Patch Changes

- Updated dependencies [c38fa7e]
  - @optiaxiom/globals@0.4.0

## 0.5.1

### Patch Changes

- ac6d0c0: fix textarea autosize in controlled usage

## 0.5.0

### Minor Changes

- 6422ae2: rename colorScheme to intent across components
- fcc3470: rename colorScheme to appearance in spinner

### Patch Changes

- 0d9918e: allow composition of link component
- f5214c0: set value on top level combobox/command component
- 37de96e: use correct key for pagination items
- 16ecdb9: changed ellipsis color for disabled state in `Pagination`
- 2fcd385: add spotlight component
- f79bf56: do not show disabled styles when in loading state
- 7ac4390: replace sidebar addons with modular components
- fd9a018: add `SelectGroup` component

## 0.4.2

### Patch Changes

- febca30: revert sprinkles merge order fix

## 0.4.1

### Patch Changes

- 485608a: fix checkbox/radio/switch gap and vertical alignment when no labels
- b0b00f2: contain visually hidden inputs within label using relative position

## 0.4.0

### Minor Changes

- 21e0e25: rename SideNav to Sidenav

### Patch Changes

- dced7e7: extract command component from combobox

## 0.3.5

### Patch Changes

- 1f6e128: replace cmdk with downshift in Combobox component
- 165f4ec: fix button group styles to handle nested elements
- 97ca195: fix disabled state for `DropdownMenuTrigger` and `PopoverTrigger`
- 2b9ce89: add support for fullscreen `dialog`
- 3dffd88: fix sprinkles merge order
- 2ec17b8: change default icon for `AlertDialogTitle` component
- 424600b: added `DropdownMenuGroup` component
- b519f32: use context to pass handlers to toasts

## 0.3.4

### Patch Changes

- a0d811a: add `iconAutosize` prop to buttons for removing icon size in icon only buttons

## 0.3.3

### Patch Changes

- cb71846: do not use flex for alert/banner descriptions

## 0.3.2

### Patch Changes

- 63427e0: move react-table to peer dependencies

## 0.3.1

### Patch Changes

- 13e0fe0: bump down react-table version constraint

## 0.3.0

### Minor Changes

- a711427: remove primitive color tokens from theme

### Patch Changes

- f2b2930: add pointerEvents sprinkle props
- 18a2dae: fix indicator z-index on focus
- 282bddb: improve alert component a11y
- 09f4057: remove `boundaries` and `siblings` props from `Pagination`
- 08138a5: added `disabled` prop for `Tooltip`
- b307bf9: fix focus ring, remove horizontal scrollbar for sidenav
- Updated dependencies [a711427]
  - @optiaxiom/globals@0.3.0

## 0.2.1

### Patch Changes

- Updated dependencies [912af85]
  - @optiaxiom/globals@0.2.2

## 0.2.0

### Minor Changes

- f944028: rename RadioGroupItem to Radio
- 5fa1f68: replace brand avatar color with cyan
- 43f2670: replace radix checkbox/radio/switch with native input

### Patch Changes

- f641f6e: improve a11y of field component
- dccb30a: added customizable icon to alert dialog title via `addonBefore` prop
- bf04a2c: fix button icon size for square icons
- 4f306d5: Allow consumers to control height of dialog content box
- c9dbb8c: add support for orientation prop in RadioGroup component
- 71d18d4: add default appearance support for toggle button
- 0a378a0: support ReactNode in `label`, `description`, `error`, `info` props for `Field` component
- 55d9d4c: Added toggle button to autocomplete trigger
- Updated dependencies [45392b5]
  - @optiaxiom/globals@0.2.1

## 0.1.0

### Minor Changes

- 045f84b: release latest components
- b9a9ea2: allow module federation in axiom
- b7277df: rename secondary button to subtle
- 0f172bc: rename Toggle to ToggleButton

### Patch Changes

- de49878: fix tooltip z-index
- fe9557e: rename decorators to addons
- 1055c78: load tokens and fonts once
- a91dcdf: safely handle undefined variant selection in recipes
- 50a4805: fix button outline
- 61a8dac: refactored button appearance and icon props
- 9215e9c: add optiaxiom.base layer for controlling cascade
- 9b4f9d4: use custom solution for autosizing textarea
- eac1b2f: fixed menu z-index
- 53cae4b: support react <18 and vanilla-extract consumers
- 6e2bf14: add root AxiomProvider component
- 08b8821: add loading spinner to buttons
- 8e4c821: use sprinkles, recipes, and style from vanilla-extract #64
- 18338c9: restrict AlertDialog to only danger appearance
- b46befd: add changesets to manage versioning #7
- eb586da: only apply fallback delay if no image is present
- 80902ae: release controls and dialog components
- fe9557e: move theme/tokens to globals
- 8cdccc5: fix font size reset
- 904ddff: make DropdownMenuContent minWidth configurable
- 50a4805: rename input decorator prop
- Updated dependencies [b9a9ea2]
- Updated dependencies [1055c78]
- Updated dependencies [fe9557e]
  - @optiaxiom/globals@0.2.0

## 0.1.0-next.19

### Patch Changes

- 9b4f9d4: use custom solution for autosizing textarea

## 0.1.0-next.18

### Patch Changes

- fe9557e: rename decorators to addons
- fe9557e: move theme/tokens to globals
- Updated dependencies [fe9557e]
  - @optiaxiom/globals@0.2.0-next.2

## 0.1.0-next.17

### Patch Changes

- 1055c78: load tokens and fonts once
- Updated dependencies [1055c78]
  - @optiaxiom/globals@0.2.0-next.1

## 0.1.0-next.16

### Minor Changes

- b9a9ea2: allow module federation in axiom

### Patch Changes

- Updated dependencies [b9a9ea2]
  - @optiaxiom/globals@0.2.0-next.0

## 0.1.0-next.15

### Patch Changes

- 18338c9: restrict AlertDialog to only danger appearance

## 0.1.0-next.14

### Patch Changes

- 08b8821: add loading spinner to buttons

## 0.1.0-next.13

### Patch Changes

- 6e2bf14: add root AxiomProvider component

## 0.1.0-next.12

### Patch Changes

- a91dcdf: safely handle undefined variant selection in recipes

## 0.1.0-next.11

### Patch Changes

- eac1b2f: fixed menu z-index

## 0.1.0-next.10

### Minor Changes

- 045f84b: release latest components

## 0.1.0-next.9

### Patch Changes

- 80902ae: release controls and dialog components

## 0.1.0-next.8

### Patch Changes

- 50a4805: fix button outline
- 50a4805: rename input decorator prop

## 0.1.0-next.7

### Patch Changes

- 61a8dac: refactored button appearance and icon props

## 0.1.0-next.6

### Patch Changes

- de49878: fix tooltip z-index

## 0.1.0-next.5

### Patch Changes

- 9215e9c: add optiaxiom.base layer for controlling cascade

## 0.1.0-next.4

### Patch Changes

- 8cdccc5: fix font size reset

## 0.1.0-next.3

### Patch Changes

- 53cae4b: support react <18 and vanilla-extract consumers

## 0.1.0-next.2

### Patch Changes

- 8e4c821: use sprinkles, recipes, and style from vanilla-extract #64
- b46befd: add changesets to manage versioning #7
