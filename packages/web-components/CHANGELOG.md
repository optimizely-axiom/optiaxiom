# @optiaxiom/web-components

## 3.8.0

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

## 3.7.3

### Patch Changes

- bac0567: updated dependencies to their latest compatible versions
- b9ebd72: updated dependencies to their latest compatible versions
- 8ecc9ea: changed `Field` error icon to a solid circle
- 15d21ef: added `warning` and `success` messages to `Field`

## 3.7.2

### Patch Changes

- 73a2cf5: updated dependencies to their latest compatible versions
- 9be32ef: Keep the search input of `Menu` inside its popover when an option label is wider than the popover max width.

## 3.7.1

### Patch Changes

- 6796da1: updated dependencies to their latest compatible versions
- f667bba: named the `Pagination` `onPageChange` argument `page`

## 3.7.0

### Minor Changes

- 246fc29: added `presence` prop to `Avatar` for a status dot
- 707c241: added `CardRadio` for single-select card pickers inside `RadioGroup`

### Patch Changes

- 944aba9: ignore clicks on `Button` while `loading`
- c2ae779: fix `CardPreview` corners showing a sliver of card background
- c5380b9: fixed `CardPreview` bottom-only addons and addon `Cover` spanning the card
- 7c13a2c: updated dependencies to their latest compatible versions
- da1f971: updated dependencies to their latest compatible versions

## 3.6.4

### Patch Changes

- 9f3ec50: switched DataTable sort icons to thin chevrons

## 3.6.3

### Patch Changes

- b838384: updated dependencies to their latest compatible versions
- 00b8e66: selected `Tree` item renders its `icon` filled

## 3.6.2

### Patch Changes

- 267b601: load component styles after the styles of their parts

## 3.6.1

### Patch Changes

- f30b690: updated dependencies to their latest compatible versions
- d213a94: updated dependencies to their latest compatible versions
- 0a01bcf: updated dependencies to their latest compatible versions
- d4311fd: documented that `Heading` takes its size and weight from `level`
- 6764fe4: documented `inputMode` on `Input`, `SearchInput` and `Textarea`
- 6ad78c1: active `NavItem` renders its `icon` filled
- 129406f: changed Pill text to regular small body typography
- 43aa16a: fixed Breadcrumb hiding items without `href` or `execute`
- 9e1b6ae: documented that `SearchInput` needs a `Field` label or `aria-label`
- 0b141ff: added `TooltipAnchor` to place tooltips against another element
- e92f0f0: added `pattern` property to `Input` and `SearchInput`
- c7770e1: fixed `Input` and `SearchInput` ignoring their input `type`

## 3.6.0

### Minor Changes

- 26f39c5: added `rowHighlightingFeature` to highlight and scroll to a `DataTable` row
- ddcdd12: added `rowIntentFeature` to give `DataTable` rows the selected color
- d2eca69: added `selectionBehavior` to `DataTable` for row clicks that run actions
- 882b1b2: added TanStack Table v9 support to `DataTable`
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
- 1a3d9b3: added `collisionBoundary` prop to `PopoverContent`
- c1bff78: fixed option misuse errors missing from published builds
- 3483346: fixed `SortableItem` showing the grab cursor despite having a `SortableHandle`
- c9a7629: made labelled `Table` and `DataTableBody` a named region

## 3.5.1

### Patch Changes

- f26a4ce: documented that `Kbd` `mod` shows ⌘ on macOS, Ctrl elsewhere
- e6359c7: documented `Link asChild` with a `<button>` for non-navigating actions
- 85378f5: documented closing a controlled `Menu` from `execute` with `dismiss`
- 7a69e32: fixed Ctrl+click opening `Menu` links in a new tab
- f618400: documented how `Menu` links behave when `execute` is set
- 3a96676: documented keeping server-ranked `Menu` results in order
- a9830fc: documented passing `icon` to `MenuTrigger` for icon-only triggers
- 496529a: fixed `Spotlight` calling `onOpenChange` once per trigger on Cmd/Ctrl+K
- a7d37b6: added `disableHotkey` prop to `Spotlight`
- 6358d9e: fixed `SpotlightTrigger` without children rendering an empty label
- b809072: fixed `SpotlightTrigger` ignoring `asChild` and `icon`

## 3.5.0

### Minor Changes

- 1c7f76c: added `empty` prop to `DataTableBody` for empty states
- d6996ee: added `showCount` to `Field` for a character count
- 277bb9e: added `Locale` dictionaries to `AxiomProvider` `locale` for built-in labels
- 733d03c: added `minH` prop for `0` and `auto` min-height

### Patch Changes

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
- e7f0334: restored focus when a conditionally rendered Dialog or AlertDialog closes
- 683f82b: removed hidden empty title and description from `Dialog` and `Menu`
- 23a5c05: closed dismissed dialogs on a custom `dialog.kit`
- 237eede: renamed `Field` `info` button to "More information"
- 52f1c31: fit popover, menu and select content to narrow viewports
- 3e6da8e: lowered focused control z-index so it stays below app UI
- 21a0f29: threw a descriptive error for an unknown `Alert`, `Banner` or `Toast` `intent`
- a79be3c: fixed `Select` value changes throwing in jsdom tests
- 4d1c296: documented that `Menu` and `Select` groups are identified by `label`
- 75fea92: allow keyboard navigation to disabled `Menu` and `Select` items
- d3326be: warned on duplicate `Menu` option keys and stopped hover crash
- 6067c81: keep submenu filter text when options refresh
- a09a8d2: set `aria-current="page"` on active `NavItem`
- 9663963: restored focus to the opener of a dialog opened from another dialog
- da0ff08: fixed `Select`, `SearchInput` and `DateInput` missing react-hook-form defaults
- 550abae: treat `selected` and `checked` set to `undefined` as unset
- e96c406: rendered `Pill` label as a `span` instead of a `p`
- 6967129: removed 120px minimum width from `PopoverContent`
- 1dadf17: pinned Radix dependencies to their latest React 17-compatible release
- 472efe0: stopped components crashing without `scrollIntoView` or `ResizeObserver`
- d7c5091: move focus to `SelectTrigger` on form validation and `ref.focus()`
- 601ec05: fixed `SelectTrigger` ignoring `aria-label` outside `Field`
- 425290b: focus `SelectTrigger asChild` from its `Field` label and on `defaultOpen`
- 45fb58a: forward `ref` on `SelectTrigger` to the trigger button
- 0206f4e: showed Select's required validation message at its trigger
- 9266661: `Sortable` announces items by name and position; items accept `{ id, label }`
- 6c51162: fixed controlled `Tabs` calling `onValueChange` twice per click
- 3308a7b: keep toasts with an action open 1.5× longer
- 8175907: made new toasts clickable in tests without CSS
- 87bfa90: showed toasts created together at once on React 16/17
- 87f6e42: added `disabled`, `maxLength` and other state properties to form elements
- 6e00ea4: let browser tests click `Checkbox`, `Radio` and `Switch` inputs directly
- 48fc607: fix visually hidden content stretching dialogs and scroll containers
- cf4efc4: warn in development when an option sets `disabled`

## 3.4.1

### Patch Changes

- c1f6dfb: showed a focus ring on scrollable `Table`
- 7e8a5e2: made `Table` a Tab stop only when it scrolls

## 3.4.0

### Minor Changes

- 373b5ea: added `minW` prop for `0` and `auto` min-width
- 2d69894: added responsive values to padding and margin props
- cfe8e3e: made `textAlign`, `fontSize` and `rounded` responsive

### Patch Changes

- c371ded: upgraded `react-day-picker` to v10 to stop loading all of `date-fns`
- 88e4cff: stopped loading every icon in components that render one

## 3.3.3

### Patch Changes

- 7a5b5ac: fixed `Menu` crashing on React 17 in dialog layout

## 3.3.2

### Patch Changes

- 79f6f37: expose virtualized DataTable row and column positions to screen readers
- b322d36: fixed virtualized DataTable columns drifting from their headers
- 33873a3: fixed DataTable keyboard focus lost after scrolling virtualized rows
- ae5e895: added pressed state color to `default-opal` button

## 3.3.1

### Patch Changes

- 80c6349: fallback to `1rem` when `--ax-styles-scale` is undefined

## 3.3.0

### Minor Changes

- 4ea92fb: added `sm` size to `Checkbox` via `size` prop

### Patch Changes

- 97fe107: center `Button` label by default when wider than content
- 2dddb22: start-align `DateRangePickerTrigger` content when wider than content

## 3.2.0

### Minor Changes

- d192300: added `--ax-styles-scale` to decouple sizing from root font size

### Patch Changes

- 3253285: fixed button, tabs and pill spacing at non-default root font sizes
- 1a12066: fixed form control sizing at non-default root font sizes
- 3dd6bdc: fixed icon sizes at non-default root font sizes
- be6bc4f: fixed layout sizes at non-default root font sizes
- 85fee59: fixed textarea `maxRows` height with non-default root font size

## 3.1.0

### Minor Changes

- a7e21ff: added open-state highlight to overlay trigger buttons

### Patch Changes

- fabf5f7: scaled input text with root font size
- e17c423: restored boolean, number and style props on custom elements

## 3.0.7

### Patch Changes

- f751816: Fixed Arabic text rendering in the `mono` font stack.

## 3.0.6

### Patch Changes

- c96065a: `Heading` now sets font size and a tighter line height together per level to match the Figma type styles (1: 50px/1.04, 2: 28px/1.04, 3: 20px/1.1, 4: 16px/1.3). To render a level's size under a different tag, use `level` with `asChild` instead of overriding `fontSize`.

## 3.0.5

### Patch Changes

- e8fcf32: Added the `bg.message.neutral` color token (light `#F5F6F7` / dark `#3C3D40`), usable via the `bg` sprinkle prop as `bg="message.neutral"`.

## 3.0.4

### Patch Changes

- 01df15a: Added a `locale` prop to `AxiomProvider` (a BCP-47 language tag, e.g. `"fr-FR"`) to override the locale used by date/time components. Previously `Calendar`, `DateRangePicker`, `Clock`, and `Time` always localized to the browser locale with no way to configure it; now their captions, weekday headers, month/year grids, week start, range text, AM/PM labels, digit numbering system, and timezone label follow the provided locale. When omitted, behavior is unchanged and still follows the browser locale.
- 13068ed: Fixed large primary `Button` reserving extra left padding when it has no leading icon. The tightened left padding now only applies when an icon or addon precedes the label.
- e323505: move `RichTextEditor` to its own entrypoint so importing from the main barrel no longer pulls in `@tiptap/*`. Consumers who don't use the editor no longer need the tiptap peer dependencies (now marked optional). Import the editor via `import { RichTextEditor } from "@optiaxiom/react/editor"`. Also corrected the `@optiaxiom/react/css-runtime` CommonJS export to point at the file that is actually built.

  `ax-rich-text-editor` is removed from `@optiaxiom/web-components` for now while the editor lives behind the dedicated entrypoint.

## 3.0.3

### Patch Changes

- 9e25509: fix stale font name

## 3.0.2

### Patch Changes

- 93803f0: render the inverted icon box for `primary-opal` Button with a start-positioned icon, matching `primary`; end-positioned icons no longer render the inverted box
- 36db22c: fix `Button` loading spinner being invisible on `primary` buttons in dark mode by inheriting the button text color, and add a `current` appearance to `Spinner` that follows `currentColor`

## 3.0.1

### Patch Changes

- 14c481e: add RichTextEditor component (Tiptap-based WYSIWYG editor) to @optiaxiom/react

## 3.0.0

### Major Changes

- ee1ccc2: Update design tokens to v3 for the rebrand — colors, border radius, fonts, and pill tokens.

### Patch Changes

- f597c7d: Replace icon usage with Material/Google icons; support Font Awesome icons in Button.

## 0.12.4

### Patch Changes

- 4de6dc5: update dependencies

## 0.12.3

### Patch Changes

- 815af58: fix menu input focus

## 0.12.2

### Patch Changes

- def4427: revert border radius and spinning gradient for primary opal button

## 0.12.1

### Patch Changes

- 9d17d05: fix double onValueChange trigger in Select

## 0.12.0

### Minor Changes

- 9e29cf8: add Group component and deprecate Flex

### Patch Changes

- ef81815: allow height changes in virtualized datatable row
- 46a92b2: handle cases where field info is present on grey bg
- 9bc57a6: allow fixed column sizes in DataTable
- 59e2832: fix textarea resize in safari
- 50eea00: add shadows to scrollable tables

## 0.11.16

### Patch Changes

- 75b4e29: add metadata to components and improve the docs

## 0.11.15

### Patch Changes

- d953f11: handle scroll locking when menu is used within a modal
- 2fd2dac: allow disableHoverableContent prop on Tooltip

## 0.11.14

### Patch Changes

- f89c0c2: update readonly and disabled input colors to match figma

## 0.11.13

### Patch Changes

- a5ae472: fix overflow scroll issue with visually hidden elements

## 0.11.12

### Patch Changes

- e407698: allow selecting text in menu filter
- b18c6f9: date input improve invalid date handling

## 0.11.11

### Patch Changes

- 520c3a8: optimize table rendering when switching to virtualization
- 83e6cd8: use row and column ID for virtualization item keys

## 0.11.10

### Patch Changes

- fbf8bdc: fix detecting sortable/resizable columns

## 0.11.9

### Patch Changes

- 6c7df42: allow setting placeholder date/time for DateInput

## 0.11.8

### Patch Changes

- ac74aed: animate primary opal button bg

## 0.11.7

### Patch Changes

- 8c676a2: enable asChild by default in TableAction and DataTableAction

## 0.11.6

### Patch Changes

- 74979dd: allow light dismiss of spotlight and menu dialog
- bdb3768: use top row alignment for listbox item

## 0.11.5

### Patch Changes

- 73b542a: update dependencies
- 4ed6b33: fix detail grow/shrink for menu items
- 6eb3aa8: add secondary opal button appearance
- 5f27edb: allow external links in menu items
- f70f6a2: fix gap for tanstack virtual
- 200282d: disable light dismiss of dialogs by default

## 0.11.4

### Patch Changes

- 842dd28: use stable useControllableState setter in date range picker

## 0.11.3

### Patch Changes

- 0f59865: allow easily selecting month/year from calendar picker
- 138dc95: fix handling space to select for links
- 267cb13: add mod modifier to kbd component

## 0.11.2

### Patch Changes

- 1574d8f: handle readOnly state of DateInput
- b321bba: allow react node in menu item detail
- 0d99111: fix pinned cell background of selected rows

## 0.11.1

### Patch Changes

- 8ba9cbe: easily allow selecting single date range
- 88f5a36: restrict badge width to fix shape for narrow content
- 7ed9442: update dependencies

## 0.11.0

### Minor Changes

- c6885f2: release Card to stable
- 29936a1: release Menu component
- 0097e73: truncate button label
- fa02fbf: release Breadcrumb to stable

### Patch Changes

- 5c62008: hard-code dark mode colors for opal gradient
- c629797: always show tooltip trigger
- 9ed0238: remove default alert icon from AlertDialog

## 0.10.14

### Patch Changes

- 248edc5: fix textarea scrollbar for manual resize

## 0.10.13

### Patch Changes

- a0996f4: allow disclosure to always be present in DOM
- 4e6b3e0: directly render PopperAnchor
- a45b96a: shake alert dialog when trying to dismiss with overlay

## 0.10.12

### Patch Changes

- dd91307: fix sidebar non-collapsible group label alignment
- c2df343: keep toasts positioned correctly on scroll lock
- 499c1d1: fix overflow for maxRows and auto sizing textarea
- 43a55fd: fix default spinner vertical alignment

## 0.10.11

### Patch Changes

- 1b15ce5: remove default justify-content from Flex
- 5bdbc83: apply autoprefixer postcss plugin
- fa12c0e: disable selection of text inside badges
- 85d7236: allow switch toggle inside menu items

## 0.10.10

### Patch Changes

- 45a597b: fix switch hover color

## 0.10.9

### Patch Changes

- fd5c164: a11y fixes
- c6f3e31: add opal variants to components
- 7150d90: fix nested TransitionGroup closing
- 511d99c: manually scroll selected item into view after mount

## 0.10.8

### Patch Changes

- 292edd1: simply remove TooltipTrigger when tooltip is disabled or empty
- fa86de1: allow composing tabs trigger using asChild
- eb9f70a: update dependencies

## 0.10.7

### Patch Changes

- ddd25e3: restrict min-height of calendar when inside popover placed on top
- d0004a1: use onPointerMove to disable tooltip trigger
- bfd8dca: fix table action focus on initial render

## 0.10.6

### Patch Changes

- 0c2e4d5: remove minW=trigger from all popovers except Select
- b14e956: freeze children when closing TransitionGroup

## 0.10.5

### Patch Changes

- 95ffd99: add DataTableAction for primary/secondary actions
- 68adb62: rename Link overlay prop to cover
- e1da995: update dependencies
- 48373ac: bump down indicator size for today on calendar
- d9ea02b: forward non style/sprinkle props to inner table instance
- 9cb019b: allow packages to work in legacy CJS environments
- f0eeb7a: add DataTableLabel to label rows for a11y
- d22bb5a: allow whole row to be selectable in DataTable
- 4e1ffa0: handle line-clamp for tooltip clipping detection
- 61af1a9: add onValueChange prop to input
- 0fca0f9: simplify transition types

## 0.10.4

### Patch Changes

- f440bca: fix regression from portal refactor
- f04c828: allow configuring NavGroup to be collapsible
- 29a2bf1: handle SubNav item not having icon

## 0.10.3

### Patch Changes

- 5185772: add aria attributes to support virtualized listbox

## 0.10.2

### Patch Changes

- caa7d34: fix detecting group/separator options in ListboxItemized

## 0.10.1

### Patch Changes

- 1df8b2b: make portal context optional
- 4e64ba7: calculate correct flex ratio of columns
- 1bb3b18: use skeleton loader in menu and select

## 0.10.0

### Minor Changes

- 9b3d39b: move Select to stable
- 5b87c01: move DateInput and DateRangePicker to stable

### Patch Changes

- c2a4488: export Cover component
- b00fa51: gracefully handle rendering inside shadow DOM
- 9d6f0bf: move Table and DataTable out of alpha
- 913b147: fix initial highlight index
- 55ed612: fix downshift web-components exports
- d142cc5: improve detection of addon click in input

## 0.9.7

### Patch Changes

- 39ca264: do not remove UA buttons/icons from inputs by default

## 0.9.6

### Patch Changes

- abaf1fd: update dependencies

## 0.9.5

### Patch Changes

- 42431fa: handle long text inside disclosure trigger

## 0.9.4

### Patch Changes

- 61afcf3: give avatar children priority as fallback over initials

## 0.9.3

### Patch Changes

- be16d0c: collapse portal and toast viewport element
- cd61f1d: fix nested dropdown open state
- 4b488b7: observe value of DateInput and SearchInput

## 0.9.2

### Patch Changes

- dd09828: fix dropdown highlight

## 0.9.1

### Patch Changes

- ebc3141: include more form related native prop types when building components
- eac251d: do not use controlled value for SearchInput
- be5d476: hydrate value while component is being built
- 53c3af1: fix parsing string prop types

## 0.9.0

### Minor Changes

- ecd95b4: remove default font-size from Text component

### Patch Changes

- 3533644: update dependencies

## 0.8.18

### Patch Changes

- 0323fb3: use full component name in context providers and consumers

## 0.8.17

### Patch Changes

- 3c0c3af: fix html attribute prop types for components

## 0.8.16

### Patch Changes

- e48e274: skip waiting for animation in toaster queue

## 0.8.15

### Patch Changes

- f6e25e1: remove invalid align-items values
- 66a3a34: fix sidebar nav group padding
- 47e36be: add flex-start/flex-end to justifyContent
- b03d0bf: remove unused empty sprinkle
- 1961b53: set font-family via css var

## 0.8.14

### Patch Changes

- 4070e40: sync disclosure spec with figma
- c2bf8b6: fix button alignment

## 0.8.13

### Patch Changes

- 219b810: promote secondary nav components to stable

## 0.8.12

### Patch Changes

- 54dae70: fix appending addonBefore in SearchInput

## 0.8.11

### Patch Changes

- 89b65db: remove Drawer component

## 0.8.10

### Patch Changes

- be08e41: fix disclosure trigger size

## 0.8.9

### Patch Changes

- 1e5d206: fix attaching event listener props
- 78cfcbb: fix traversing parent from within shadow dom

## 0.8.8

### Patch Changes

- f195018: fix responsive box prop types

## 0.8.7

### Patch Changes

- 7a67f59: handle non-string properties on custom elements
- 0a33d26: properly add component jsx typings for stencil

## 0.8.6

### Patch Changes

- a2e5ec7: use context to conditionally enable modal layer

## 0.8.5

### Patch Changes

- e1eee45: refactor presence of popovers

## 0.8.4

### Patch Changes

- 4880293: remove duplicate size sprinkle
- 9e76f6f: set default toast position to top right corner
- 5f6d146: use switch instead of checkbox in dropdown checkbox item
- 48405c3: add back lg size avatar

## 0.8.3

### Patch Changes

- 373849f: fix button size in dialog footers
- e937704: split NavGroupContent from NavList
- 9598d35: update dependencies
- c5256f1: add form controls to input web components
- 97885d5: refactor disclosure trigger implementation
- 4cbfdb2: fix alert/banner height
- 1d83eb0: rename NavGroupLabel to NavGroupTrigger
- 277fcdc: allow disclosure content transition to be configurable
- 2b1262d: generate type declarations for web components
- ce6a82d: swap border.tertiary and border.default

## 0.8.2

### Patch Changes

- af9edf7: use proper semantic lists in sidebar nav

## 0.8.1

### Patch Changes

- 2ec3675: rename iconOnly prop to square
- 4487b31: add calendar component
- 4d41aef: add ellipsis menu button
- 3776778: use Transition component for disclosure animation
- 6f597ea: update dependencies

## 0.8.0

### Minor Changes

- 24617af: **Breaking:** rename onClose to onDismiss
- 9f7f9cc: split Sidenav to Sidebar and Nav components

### Patch Changes

- 4e0d75a: global font smoothing for code and related elements
- 833b09e: change default button justify to start
- 75136da: improve downshift portal patch hook

## 0.7.1

### Patch Changes

- c465c02: fix nested dialog backdrop

## 0.7.0

### Minor Changes

- a89a1d0: simplify DialogHeader component

### Patch Changes

- bc60ff6: fix nested dialog scrolling

## 0.6.0

### Minor Changes

- 38d6abe: simplify Alert component by replacing Title and Description components with children prop

## 0.5.0

### Minor Changes

- e999878: rename AlertDialogTitle to AlertDialogHeader
- 1105257: use light-dark() instead of custom dark mode selector

### Patch Changes

- 52bae9a: disable hoverable content for all tooltips
- f14a014: replace framer-motion with native html getAnimations API

## 0.4.1

### Patch Changes

- 4c41023: update dependencies

## 0.4.0

### Minor Changes

- 9422670: remove unused design tokens

## 0.3.1

### Patch Changes

- 6ad0db8: update dependencies

## 0.3.0

### Minor Changes

- d1aa0a5: consistent Header/Body/Footer component part names

## 0.2.1

### Patch Changes

- efbe5c7: support declarative shadow dom

## 0.2.0

### Minor Changes

- 21e0e25: rename SideNav to Sidenav

## 0.1.5

### Patch Changes

- 424600b: added `DropdownMenuGroup` component

## 0.1.4

### Patch Changes

- 5e965c5: fix focus trapping in web-components

## 0.1.3

### Patch Changes

- 0947781: skip rendering empty children in web components
- de8b190: handle case where assigned element is not a shadow host
- ce357c4: add module field to package.json for backwards compatibility

## 0.1.2

### Patch Changes

- 19c9c25: fix dropdown menu focus trap
- e78e16f: fix styling for named slots
- 7a968d2: use events to correctly bridge web-component islands

## 0.1.1

### Patch Changes

- ad507ac: fix dropdown menu keyboard interactions

## 0.1.0

### Patch Changes

- fe9557e: rename decorators to addons
- 1055c78: load tokens and fonts once
- 44d461e: allow custom events on web-components
- d9032a3: add web-components package
- eaea0f9: only inject font-face styles in global
- 218d9cd: add support for rendering portals
- de49878: release all components in react
- 50a4805: rename input decorator prop
- 218d9cd: render web component tree in order

## 0.1.0-next.8

### Patch Changes

- fe9557e: rename decorators to addons

## 0.1.0-next.7

### Patch Changes

- 1055c78: load tokens and fonts once

## 0.1.0-next.6

### Patch Changes

- eaea0f9: only inject font-face styles in global

## 0.1.0-next.5

### Patch Changes

- 44d461e: allow custom events on web-components

## 0.1.0-next.4

### Patch Changes

- 218d9cd: add support for rendering portals
- 218d9cd: render web component tree in order

## 0.1.0-next.3

### Patch Changes

- 50a4805: rename input decorator prop

## 0.1.0-next.2

### Patch Changes

- de49878: release all components in react

## 0.1.0-next.1

### Patch Changes

- d9032a3: add web-components package
