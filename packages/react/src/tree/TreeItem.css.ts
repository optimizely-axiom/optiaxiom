import { theme } from "@optiaxiom/globals";

import { rem } from "../utils";
import { recipe, style } from "../vanilla-extract";

/**
 * Marks the group, so a group opening inside another can tell.
 */
const groupMarker = style({});

/**
 * Marks a group that animates, so its items can slide with it.
 */
const animatedMarker = style({});

/**
 * A group about to open or starting to close. Not one opening inside another
 * opening group: it shows at full size at once.
 */
const collapsed = `:is([data-starting-style]:not(${groupMarker}[data-starting-style] *), [data-ending-style])`;

/**
 * Marks the item. It takes focus and carries the state attributes, and its
 * row shows them.
 */
const itemMarker = style({});

export const item = recipe({
  base: [
    itemMarker,
    style({
      outline: "none",

      selectors: {
        /**
         * UI SDK sets `--tree-group-height` on the group before it opens or
         * closes. Items start a full group height up, so they slide out from
         * under the parent row as the group grows.
         */
        [`${animatedMarker}${collapsed} > &`]: {
          transform: "translateY(calc(-1 * var(--tree-group-height)))",
        },
        /**
         * Not while the group's starting style is on: items mount with the
         * group, and would ease into the starting offset instead of jumping.
         */
        [`${animatedMarker}:not([data-starting-style]) > &`]: {
          transitionDuration: theme.duration.md,
          transitionProperty: "transform",
          transitionTimingFunction: "ease",
        },
      },
    }),
  ],
});

export const group = recipe({
  base: [
    groupMarker,
    {
      flexDirection: "column",
      gap: "2",
    },
    style({
      // Not the `mt` sprinkle: opening and closing animate it.
      marginTop: rem("2px"),

      selectors: {
        // Not a plain `display`: it would override `hidden` on collapsed groups.
        "&:not([hidden])": {
          display: "flex",
        },
      },
    }),
  ],

  variants: {
    animated: {
      false: {},
      true: [
        animatedMarker,
        style({
          /**
           * UI SDK sets `--tree-group-height` to the group's pixel height
           * while it opens or closes, and to `auto` once it settles. Clipping
           * hides the items while they slide, with room for their 4px focus
           * rings.
           */
          clipPath: `inset(${rem("-4px")})`,
          height: "var(--tree-group-height)",
          transitionDuration: theme.duration.md,
          transitionProperty: "height, margin-top, opacity",
          transitionTimingFunction: "ease",

          selectors: {
            /**
             * Opening a group mounts its expanded subgroups, which UI SDK
             * opens too. They show at full size at once, so the group
             * measures its whole height and opens as one piece.
             */
            [`${groupMarker}[data-starting-style] &`]: {
              transitionProperty: "none",
            },
            [`&${collapsed}`]: {
              height: 0,
              marginTop: 0,
              opacity: 0,
            },
          },
        }),
      ],
    },
  },
});

/**
 * Marks the row, so the actions button can show while it's hovered.
 */
const rowMarker = style({});

export const row = recipe({
  base: [
    rowMarker,
    {
      alignItems: "center",
      display: "flex",
      fontSize: "md",
      gap: "8",
      h: "md",
      rounded: "md",
      transition: "colors",
    },
    style({
      color: theme.colors["fg.default"],
      cursor: "pointer",
      /**
       * UI SDK sets `--tree-level` on each item, 1 at the top level. The
       * start padding equals the space above and below the 24px chevron, so
       * the chevron sits evenly inside the rounded row. Each level indents
       * by the 20px icon and the gap after it, so an item's icon lines up
       * with its parent's label.
       */
      paddingInlineEnd: rem("4px"),
      paddingInlineStart: `calc(${rem("4px")} + (var(--tree-level) - 1) * ${rem("28px")})`,
      userSelect: "none",
      /**
       * A long press opens the item's actions, so iOS shouldn't show its own
       * callout.
       */
      WebkitTouchCallout: "none",

      selectors: {
        [`${itemMarker}:focus-visible > &`]: {
          outline: `2px solid ${theme.colors["border.focus"]}`,
          outlineOffset: "2px",
        },
        [`${itemMarker}[data-disabled] > &`]: {
          color: theme.colors["fg.disabled"],
          cursor: "default",
        },
        [`${itemMarker}[data-selected] > &`]: {
          backgroundColor: theme.colors["bg.default.pressed"],
        },
      },

      "@media": {
        "(hover: hover)": {
          selectors: {
            [`${itemMarker}:not([data-disabled], [data-selected]) > &:hover`]: {
              backgroundColor: theme.colors["bg.default.hovered"],
            },
          },
        },
      },
    }),
  ],
  variants: {
    editing: {
      false: {},
      // While its label is being edited, a subtle ring marks the whole row.
      true: style({
        outline: `1px solid ${theme.colors["border.focus"]}`,
        outlineOffset: "2px",
      }),
    },
  },
});

export const indicator = recipe({
  base: [
    {
      alignItems: "center",
      color: "fg.secondary",
      display: "flex",
      justifyContent: "center",
      rounded: "sm",
      size: "sm",
      transition: "transform",
    },
    style({
      selectors: {
        "&:dir(rtl):not([data-expanded])": {
          transform: "scaleX(-1)",
        },
        "&[data-expanded]": {
          transform: "rotate(90deg)",
        },
      },
    }),
  ],
});

export const icon = recipe({
  base: [
    {
      color: "fg.secondary",
      display: "flex",
      flex: "none",
    },
    style({
      /**
       * The chevron's slot is wider than its glyph, so the icon looks
       * further from the chevron than from the label. Pulling it in evens
       * the two gaps.
       */
      marginInlineStart: rem("-4px"),
    }),
  ],
});

/**
 * The slot after the label, pushed to the end of the row: the option's
 * `addonAfter`, then the actions button.
 */
export const addonAfter = recipe({
  base: [
    {
      alignItems: "center",
      display: "flex",
      flex: "none",
      gap: "8",
    },
    style({
      marginInlineStart: "auto",
    }),
  ],
});

export const actions = recipe({
  base: [
    {
      display: "flex",
      flex: "none",
    },
    style({
      visibility: "hidden",

      selectors: {
        [`${itemMarker}[data-selected] > ${rowMarker} &`]: {
          visibility: "visible",
        },
      },

      "@media": {
        "(hover: hover)": {
          selectors: {
            [`${rowMarker}:hover &`]: {
              visibility: "visible",
            },
          },
        },
      },
    }),
  ],

  variants: {
    open: {
      false: {},
      true: style({
        visibility: "visible",
      }),
    },
  },
});
