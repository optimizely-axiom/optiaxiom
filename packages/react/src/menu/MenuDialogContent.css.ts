import { theme } from "@optiaxiom/globals";

import { rem } from "../utils";
import { recipe, style } from "../vanilla-extract";

/**
 * How far the dialog recedes behind a row's actions. The actions anchor reads
 * it to place the card where the row ends up.
 */
export const recedeScale = 0.97;

export const content = recipe({
  base: style({
    maxHeight: `min(${rem("448px")}, 75dvh)`,
    transformOrigin: "top",
    transitionDuration: theme.duration.md,
    transitionProperty: "scale",
    transitionTimingFunction: "ease",
    width: rem("640px"),
  }),
  variants: {
    // Uses `scale`, not `transform`: DialogContent owns `transform`.
    receded: {
      false: {},
      true: style({ scale: String(recedeScale) }),
    },
  },
});

/**
 * Greys the dialog behind a row's actions: lighter than a dialog backdrop, and
 * without its blur.
 */
export const scrim = recipe({
  base: [
    {
      bg: "bg.overlay",
      transition: "opacity",
    },
    style({
      borderRadius: "inherit",
      inset: "0",
      pointerEvents: "none",
      position: "absolute",
    }),
  ],
  variants: {
    visible: {
      false: style({ opacity: "0" }),
      true: style({ opacity: "0.3" }),
    },
  },
});
